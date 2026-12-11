export class LogisticsService {
  constructor(pathfinder, economyService) {
    this.pathfinder = pathfinder;
    this.economy = economyService;
  }

  rebuildRoadNetworkCache(gameState, buildings, warehouses) {
    const globalField =
      warehouses.length > 0
        ? this.pathfinder.buildWarehouseField(
            warehouses,
            gameState.cartSpeedMultiplier,
          )
        : null;

    for (const b of buildings) {
      b.hasRoadAccess = gameState.grid.hasRoadAccess(b.x, b.y);

      if (
        !b.hasRoadAccess ||
        b.kind === "storage" ||
        b.kind === "residential" ||
        warehouses.length === 0
      ) {
        b.cachedDeliveryTime = null;
        b.cachedDeliveryPath = null;
        continue;
      }

      const warehousesInRange = warehouses.filter((w) => {
        const radius = w.config.serviceRadius ?? 0;
        return Math.hypot(b.x - w.x, b.y - w.y) <= radius;
      });

      if (warehousesInRange.length === 0) {
        b.cachedDeliveryTime = null;
        b.cachedDeliveryPath = null;
        continue;
      }

      let route = this.pathfinder.resolveRouteFromField(
        globalField,
        b.x,
        b.y,
        new Set(warehousesInRange),
      );

      if (!route && warehousesInRange.length < warehouses.length) {
        route = this.pathfinder.findFastestDeliveryRoute(
          b.x,
          b.y,
          warehousesInRange,
          gameState.cartSpeedMultiplier,
        );
      }

      b.cachedDeliveryTime = route ? route.time : null;
      b.cachedDeliveryPath = route ? route.path : null;
    }
  }

  updateDeliveries(gameState, dt) {
    const remaining = [];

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

  #dispatchFactoryLogistics(gameState, building, travelTime, inTransit) {
    const readyOutputs = building.getReadyOutputs();
    for (const [res, amount] of Object.entries(readyOutputs)) {
      const freeSpace = gameState.storage.getFreeSpace(res);
      const perCycle = building.config.outputs?.[res] || 1;
      const minBatch = perCycle * 2;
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
        });
      }
    }

    const neededInputs = building.getNeededInputs(
      inTransit,
      gameState.unlockedTechs,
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
        });
      }
    }
  }

  #dispatchMarketLogistics(gameState, market, travelTime, inTransit) {
    const restockNeeds = this.economy.getMarketRestockNeeds(market, inTransit);
    for (const [good, neededQty] of Object.entries(restockNeeds)) {
      const available = gameState.storage.getAmount(good);
      const toTake = Math.min(neededQty, available);
      if (toTake > 0) {
        gameState.storage.consume({ [good]: toTake });
        gameState.enqueueDelivery({
          direction: "FROM_STORAGE",
          targetBuildingId: market.id,
          resourceId: good,
          amount: toTake,
          duration: travelTime,
          path: market.cachedDeliveryPath,
        });
      }
    }
  }
}
