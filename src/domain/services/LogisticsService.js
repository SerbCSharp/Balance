export class LogisticsService {
  constructor(pathfinder, economyService) {
    this.pathfinder = pathfinder;
    this.economy = economyService;
  }

  rebuildRoadNetworkCache(gameState, buildings, warehouses) {
    const shutdownThreshold =
      gameState.balanceConfig.maintenance?.shutdownThreshold ?? 25;
    const droneHubs = warehouses.filter(
      (w) => w.config.isDroneHub && w.condition >= shutdownThreshold,
    );
    const speedMult = gameState.cartSpeedMultiplier || 1.0;
    const droneSpeed =
      (gameState.balanceConfig.baseCartSpeed || 1.4) * 2.1 * speedMult;

    const globalField =
      warehouses.length > 0
        ? this.pathfinder.buildWarehouseField(warehouses)
        : null;

    for (const b of buildings) {
      const footprint = b.config?.footprint || 1;
      const footprintTiles = gameState.grid.getFootprintTiles(
        b.x,
        b.y,
        footprint,
      );

      b.hasRoadAccess = gameState.grid.hasRoadAccess(b.x, b.y, footprint);
      b.isDroneDelivery = false;

      if (
        b.kind === "storage" ||
        b.kind === "residential" ||
        warehouses.length === 0
      ) {
        b.cachedDeliveryTime = null;
        b.cachedDeliveryPath = null;
        continue;
      }

      // 1. Проверяем воздушную доставку от ближайшего хаба дронов (по любому тайлу пятна здания)
      let bestDroneHub = null;
      let bestDroneDist = Infinity;
      let bestAnchor = { x: b.x, y: b.y };

      for (const hub of droneHubs) {
        if (hub.id === b.id) continue;
        const radius = gameState.getBuildingServiceRadius(hub);
        for (const pt of footprintTiles) {
          const dist = Math.hypot(pt.x - hub.x, pt.y - hub.y);
          if (dist <= radius && dist < bestDroneDist) {
            bestDroneHub = hub;
            bestDroneDist = dist;
            bestAnchor = pt;
          }
        }
      }

      // 2. Проверяем наземный маршрут по дорогам до обычных складов в радиусе
      let roadRoute = null;
      if (b.hasRoadAccess) {
        const warehousesInRange = warehouses.filter((w) => {
          const radius = gameState.getBuildingServiceRadius(w);
          return footprintTiles.some(
            (pt) => Math.hypot(pt.x - w.x, pt.y - w.y) <= radius,
          );
        });

        if (warehousesInRange.length > 0) {
          const allowedSet = new Set(warehousesInRange);
          for (const pt of footprintTiles) {
            let candidate = this.pathfinder.resolveRouteFromField(
              globalField,
              pt.x,
              pt.y,
              allowedSet,
            );
            if (!candidate && warehousesInRange.length < warehouses.length) {
              candidate = this.pathfinder.findFastestDeliveryRoute(
                pt.x,
                pt.y,
                warehousesInRange,
              );
            }
            if (candidate && (!roadRoute || candidate.time < roadRoute.time)) {
              roadRoute = candidate;
            }
          }
        }
      }

      const droneTime = bestDroneHub
        ? Math.max(0.4, bestDroneDist / droneSpeed)
        : Infinity;
      const roadTime = roadRoute ? roadRoute.time : Infinity;

      if (droneTime <= roadTime && bestDroneHub) {
        b.hasRoadAccess = true;
        b.isDroneDelivery = true;
        b.cachedDeliveryTime = droneTime;
        b.cachedDeliveryPath = Array.of(
          { x: bestAnchor.x, y: bestAnchor.y },
          { x: bestDroneHub.x, y: bestDroneHub.y },
        );
      } else if (roadRoute) {
        b.isDroneDelivery = false;
        b.cachedDeliveryTime = roadRoute.time;
        b.cachedDeliveryPath = roadRoute.path;
      } else {
        b.cachedDeliveryTime = null;
        b.cachedDeliveryPath = null;
      }
    }
  }

  updateDeliveries(gameState, dt) {
    const remaining = Array.of();

    for (const delivery of gameState.deliveries) {
      delivery.remainingTime -= dt;

      if (delivery.remainingTime > 0) {
        remaining.push(delivery);
        continue;
      }

      if (delivery.direction === "TO_STORAGE") {
        const added = gameState.storage.add(
          delivery.resourceId,
          delivery.amount,
        );
        const leftover = delivery.amount - added;
        if (leftover > 0) {
          const factory = gameState.buildings.get(delivery.targetBuildingId);
          if (factory) {
            factory.outputBuffer[delivery.resourceId] =
              (factory.outputBuffer[delivery.resourceId] || 0) + leftover;
          }
        }
      } else if (delivery.direction === "FROM_STORAGE") {
        const target = gameState.buildings.get(delivery.targetBuildingId);
        if (!target) continue;

        if (target.kind === "market") {
          target.marketStalls[delivery.resourceId] =
            (target.marketStalls[delivery.resourceId] || 0) + delivery.amount;
        } else if (target.kind === "monument") {
          target.deliverMonumentResource(delivery.resourceId, delivery.amount);
        } else {
          target.inputBuffer[delivery.resourceId] =
            (target.inputBuffer[delivery.resourceId] || 0) + delivery.amount;
        }
      }
    }

    gameState.deliveries = remaining;
  }

  dispatchLogistics(gameState, buildings) {
    const inTransitTo = this.#collectInTransitInputs(gameState.deliveries);

    for (const b of buildings) {
      if (
        !b.hasRoadAccess ||
        b.kind === "storage" ||
        b.kind === "residential"
      ) {
        continue;
      }

      const travelTime = b.cachedDeliveryTime;
      if (travelTime === null) continue;

      if (b.isProduction) {
        this.#dispatchFactoryLogistics(
          gameState,
          b,
          travelTime,
          inTransitTo.get(b.id),
        );
      } else if (b.kind === "pier") {
        this.#dispatchPierLogistics(gameState, b, travelTime);
      } else if (b.kind === "market") {
        this.#dispatchMarketLogistics(
          gameState,
          b,
          travelTime,
          inTransitTo.get(b.id),
        );
      } else if (b.kind === "monument") {
        this.#dispatchMonumentLogistics(
          gameState,
          b,
          travelTime,
          inTransitTo.get(b.id),
        );
      }
    }
  }

  #collectInTransitInputs(deliveries) {
    const inTransitTo = new Map();
    for (const d of deliveries) {
      if (d.direction !== "FROM_STORAGE") continue;
      if (!inTransitTo.has(d.targetBuildingId)) {
        inTransitTo.set(d.targetBuildingId, {});
      }
      const map = inTransitTo.get(d.targetBuildingId);
      map[d.resourceId] = (map[d.resourceId] || 0) + d.amount;
    }
    return inTransitTo;
  }

  #dispatchMonumentLogistics(gameState, monument, travelTime, inTransit) {
    if (monument.isMonumentComplete) return;
    const capMult = gameState.cartCapacityMultiplier || 1.0;
    const maxBatch = Math.round(20 * capMult);
    const needed = monument.getMonumentNeededInputs(inTransit);
    for (const [res, neededQty] of Object.entries(needed)) {
      const available = gameState.storage.getAmount(res);
      const batch = Math.min(maxBatch, neededQty, available);
      if (batch > 0) {
        gameState.storage.consume({ [res]: batch });
        gameState.enqueueDelivery({
          direction: "FROM_STORAGE",
          targetBuildingId: monument.id,
          resourceId: res,
          amount: batch,
          duration: travelTime,
          path: monument.cachedDeliveryPath,
          isDrone: monument.isDroneDelivery,
        });
      }
    }
  }

  #dispatchFactoryLogistics(gameState, building, travelTime, inTransit) {
    const capMult = gameState.cartCapacityMultiplier || 1.0;
    const readyOutputs = building.getReadyOutputs();
    for (const [res, amount] of Object.entries(readyOutputs)) {
      const freeSpace = gameState.storage.getFreeSpace(res);
      const perCycle = building.config.outputs?.[res] || 1;
      const minBatch = Math.max(
        perCycle * 2,
        Math.round(perCycle * 2 * capMult),
      );
      if (amount < minBatch && freeSpace >= minBatch) continue;

      const toSend = Math.min(amount, freeSpace);
      if (toSend > 0) {
        building.outputBuffer[res] -= toSend;
        gameState.enqueueDelivery({
          direction: "TO_STORAGE",
          targetBuildingId: building.id,
          resourceId: res,
          amount: toSend,
          duration: travelTime,
          path: building.cachedDeliveryPath,
          isDrone: building.isDroneDelivery,
        });
      }
    }

    const neededInputs = building.getNeededInputs(
      inTransit,
      gameState.unlockedTechs,
      capMult,
    );
    for (const [res, neededQty] of Object.entries(neededInputs)) {
      const available = gameState.storage.getAmount(res);
      const toTake = Math.min(neededQty, available);
      if (toTake > 0) {
        gameState.storage.consume({ [res]: toTake });
        gameState.enqueueDelivery({
          direction: "FROM_STORAGE",
          targetBuildingId: building.id,
          resourceId: res,
          amount: toTake,
          duration: travelTime,
          path: building.cachedDeliveryPath,
          isDrone: building.isDroneDelivery,
        });
      }
    }
  }

  #dispatchPierLogistics(gameState, pier, travelTime) {
    for (const [res, amount] of Object.entries(pier.outputBuffer || {})) {
      if (amount <= 0) continue;
      const freeSpace = gameState.storage.getFreeSpace(res);
      const toSend = Math.min(amount, freeSpace);
      if (toSend > 0) {
        pier.outputBuffer[res] -= toSend;
        gameState.enqueueDelivery({
          direction: "TO_STORAGE",
          targetBuildingId: pier.id,
          resourceId: res,
          amount: toSend,
          duration: travelTime,
          path: pier.cachedDeliveryPath,
          isDrone: pier.isDroneDelivery,
        });
      }
    }
  }

  #dispatchMarketLogistics(gameState, market, travelTime, inTransit) {
    const capMult = gameState.cartCapacityMultiplier || 1.0;
    const restockNeeds = this.economy.getMarketRestockNeeds(
      market,
      inTransit,
      gameState.marketCapacityMultiplier,
    );
    for (const [good, neededQty] of Object.entries(restockNeeds)) {
      const available = gameState.storage.getAmount(good);
      const maxLoad = Math.round(
        (market.config.restockBatchSize || 20) *
          (gameState.marketCapacityMultiplier || 1.0) *
          capMult,
      );
      const toTake = Math.min(neededQty, available, maxLoad);
      if (toTake > 0) {
        gameState.storage.consume({ [good]: toTake });
        gameState.enqueueDelivery({
          direction: "FROM_STORAGE",
          targetBuildingId: market.id,
          resourceId: good,
          amount: toTake,
          duration: travelTime,
          path: market.cachedDeliveryPath,
          isDrone: market.isDroneDelivery,
        });
      }
    }
  }
}
