export class EconomyService {
  constructor(consumerGoods = ["bread", "clothes"]) {
    this.consumerGoods = consumerGoods;
  }

  static getTotalPopulation(buildings) {
    return buildings
      .filter((b) => b.kind === "residential")
      .reduce((sum, h) => sum + (h.residents ?? 0), 0);
  }

  distributeWorkers(buildings, totalPopulation) {
    const activeFactories = buildings.filter(
      (b) => b.isProduction && !b.isPaused && b.workersRequired > 0,
    );
    const totalRequired = activeFactories.reduce(
      (sum, b) => sum + b.workersRequired,
      0,
    );

    if (totalRequired === 0) return;

    const staffingRatio = Math.min(1, totalPopulation / totalRequired);

    for (const factory of activeFactories) {
      const assigned = factory.workersRequired * staffingRatio;
      factory.recalculateEfficiency(assigned);
    }
  }

  updateResidential(buildings, dt) {
    const houses = buildings.filter((b) => b.kind === "residential");
    const markets = buildings.filter(
      (b) => b.kind === "market" && b.hasRoadAccess,
    );

    for (const house of houses) {
      if (house.residents === undefined) {
        house.residents = Math.max(
          1,
          Math.floor(house.config.populationCapacity / 2),
        );
        house.consumptionTimer = 0;
      }

      house.consumptionTimer += dt;
      const cycleTime = house.config.cycleTime || 24;

      if (house.consumptionTimer < cycleTime) continue;
      house.consumptionTimer -= cycleTime;

      const market = this.#findNearestMarket(house, markets);
      const fed = market ? this.#tryBuyGoodsFromMarket(house, market) : false;

      if (fed) {
        house.residents = Math.min(
          house.config.populationCapacity,
          house.residents + 1,
        );
        house.status = "WORKING";
      } else {
        house.residents = Math.max(0, house.residents - 1);
        house.status = "NO_INPUTS";
      }
    }
  }

  getTotalPopulation(buildings) {
    return EconomyService.getTotalPopulation(buildings);
  }

  getMarketRestockNeeds(market, inTransitGoods = {}) {
    if (market.kind !== "market") return {};
    const maxCapacity = market.config.storageCapacity;
    const thresholdRatio = market.config.restockThresholdRatio;
    const batchSize = market.config.restockBatchSize;
    const needed = {};

    for (const good of this.consumerGoods) {
      const current =
        (market.marketStalls[good] || 0) + (inTransitGoods[good] || 0);
      if (current < maxCapacity * thresholdRatio) {
        needed[good] = Math.min(batchSize, maxCapacity - current);
      }
    }
    return needed;
  }

  #findNearestMarket(house, markets) {
    let best = null;
    let bestDist = Infinity;

    for (const market of markets) {
      const radius = market.config.serviceRadius ?? 0;
      const dist = Math.hypot(house.x - market.x, house.y - market.y);
      if (dist <= radius && dist < bestDist) {
        best = market;
        bestDist = dist;
      }
    }
    return best;
  }

  #tryBuyGoodsFromMarket(house, market) {
    const inputs = house.config.inputs || {};
    for (const [res, qty] of Object.entries(inputs)) {
      if ((market.marketStalls[res] || 0) < qty) {
        return false;
      }
    }
    for (const [res, qty] of Object.entries(inputs)) {
      market.marketStalls[res] -= qty;
    }
    return true;
  }
}
