import { DeliveryRouteResolver } from "./DeliveryRouteResolver.js";

export class LogisticsService {
  constructor(pathfinder, economyService) {
    this.pathfinder = pathfinder;
    this.economy = economyService;
  }

  rebuildRoadNetworkCache(gameState, buildings, warehouses) {
    DeliveryRouteResolver.rebuildCache(
      gameState,
      this.pathfinder,
      buildings,
      warehouses,
    );
  }

  updateDeliveries(gameState, dt) {
    const remaining = [];

    for (const delivery of gameState.deliveries) {
      delivery.remainingTime -= dt;

      if (delivery.remainingTime > 0) {
        remaining.push(delivery);
        continue;
      }

      this.#completeDelivery(gameState, delivery);
    }

    gameState.deliveries = remaining;
  }

  #completeDelivery(gameState, delivery) {
    if (delivery.direction === "TO_STORAGE") {
      const added = gameState.storage.add(delivery.resourceId, delivery.amount);
      const leftover = delivery.amount - added;
      if (leftover > 0) {
        const factory = gameState.buildings.get(delivery.targetBuildingId);
        if (factory) {
          factory.outputBuffer[delivery.resourceId] =
            (factory.outputBuffer[delivery.resourceId] || 0) + leftover;
        }
      }
      return;
    }

    const target = gameState.buildings.get(delivery.targetBuildingId);
    if (!target) return;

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

  dispatchLogistics(gameState, buildings) {
    const inTransitTo = this.#collectInTransitInputs(gameState.deliveries);

    for (const b of buildings) {
      if (
        !b.hasRoadAccess ||
        b.kind === "storage" ||
        b.kind === "residential" ||
        b.cachedDeliveryTime === null
      ) {
        continue;
      }

      if (b.isProduction) {
        this.#dispatchFactory(gameState, b, inTransitTo.get(b.id));
      } else if (b.kind === "pier") {
        this.#dispatchPier(gameState, b);
      } else if (b.kind === "market") {
        this.#dispatchMarket(gameState, b, inTransitTo.get(b.id), buildings);
      } else if (b.kind === "monument") {
        this.#dispatchMonument(gameState, b, inTransitTo.get(b.id));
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

  #sendFromStorage(gameState, target, resourceId, amount) {
    if (amount <= 0) return;
    gameState.storage.consume({ [resourceId]: amount });
    gameState.enqueueDelivery({
      direction: "FROM_STORAGE",
      targetBuildingId: target.id,
      resourceId,
      amount,
      duration: target.cachedDeliveryTime,
      path: target.cachedDeliveryPath,
      isDrone: target.isDroneDelivery,
    });
  }

  #sendToStorage(gameState, source, resourceId, amount) {
    if (amount <= 0) return;
    source.outputBuffer[resourceId] -= amount;
    gameState.enqueueDelivery({
      direction: "TO_STORAGE",
      targetBuildingId: source.id,
      resourceId,
      amount,
      duration: source.cachedDeliveryTime,
      path: source.cachedDeliveryPath,
      isDrone: source.isDroneDelivery,
    });
  }

  #dispatchMonument(gameState, monument, inTransit) {
    if (monument.isMonumentComplete) return;
    const maxBatch = Math.round(20 * (gameState.cartCapacityMultiplier || 1.0));
    const needed = monument.getMonumentNeededInputs(inTransit);

    for (const [res, neededQty] of Object.entries(needed)) {
      const batch = Math.min(
        maxBatch,
        neededQty,
        gameState.storage.getAmount(res),
      );
      this.#sendFromStorage(gameState, monument, res, batch);
    }
  }

  #dispatchFactory(gameState, building, inTransit) {
    const capMult = gameState.cartCapacityMultiplier || 1.0;
    const activeOutputs = building.getActiveOutputs(gameState.unlockedTechs);

    for (const [res, amount] of Object.entries(building.getReadyOutputs())) {
      const freeSpace = gameState.storage.getFreeSpace(res);
      const perCycle = activeOutputs?.[res] || 1;
      const minBatch = Math.max(
        perCycle * 2,
        Math.round(perCycle * 2 * capMult),
      );
      if (amount < minBatch && freeSpace >= minBatch) continue;

      this.#sendToStorage(
        gameState,
        building,
        res,
        Math.min(amount, freeSpace),
      );
    }

    const neededInputs = building.getNeededInputs(
      inTransit,
      gameState.unlockedTechs,
      capMult,
    );
    for (const [res, neededQty] of Object.entries(neededInputs)) {
      const toTake = Math.min(neededQty, gameState.storage.getAmount(res));
      this.#sendFromStorage(gameState, building, res, toTake);
    }
  }

  #dispatchPier(gameState, pier) {
    for (const [res, amount] of Object.entries(pier.outputBuffer || {})) {
      if (amount <= 0) continue;
      const toSend = Math.min(amount, gameState.storage.getFreeSpace(res));
      this.#sendToStorage(gameState, pier, res, toSend);
    }
  }

  #dispatchMarket(gameState, market, inTransit, buildings) {
    const capMult = gameState.cartCapacityMultiplier || 1.0;
    const marketMult = gameState.marketCapacityMultiplier || 1.0;
    const maxLoad = Math.round(
      (market.config.restockBatchSize || 20) * marketMult * capMult,
    );
    const restockNeeds = this.economy.getMarketRestockNeeds(
      market,
      inTransit,
      marketMult,
      buildings,
      gameState.unlockedTechs,
      gameState.buildingRadiusBonuses,
    );

    for (const [good, neededQty] of Object.entries(restockNeeds)) {
      const toTake = Math.min(
        neededQty,
        gameState.storage.getAmount(good),
        maxLoad,
      );
      this.#sendFromStorage(gameState, market, good, toTake);
    }
  }
}
