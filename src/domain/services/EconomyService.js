export class EconomyService {
  constructor(consumerGoods = ["bread", "clothes"]) {
    this.consumerGoods = consumerGoods;
  }

  static getTotalPopulation(buildings) {
    return buildings
      .filter((b) => b.kind === "residential" || b.kind === "monument")
      .reduce((sum, h) => sum + (h.residents ?? 0), 0);
  }

  static getPowerStats(buildings, unlockedTechs = null, capacityMult = 1.0) {
    let produced = 0;
    let required = 0;

    for (const b of buildings) {
      if (b.isPaused) continue;

      if (b.kind === "residential" && b.config?.selfSustaining) {
        const shutdown = b.maintenanceConfig?.shutdownThreshold ?? 25;
        if (b.powerRequired > 0 && b.condition >= shutdown) {
          required += b.powerRequired;
        }
        continue;
      }

      if (!b.isProduction) continue;

      if (b.powerOutput > 0 && b.canOperate(unlockedTechs, capacityMult)) {
        produced += b.powerOutput * Math.max(0, b.efficiency ?? 1);
      }

      if (b.powerRequired > 0 && b.canOperate(unlockedTechs, capacityMult)) {
        required += b.powerRequired;
      }
    }

    const ratio = required > 0 ? Math.min(1, produced / required) : 1.0;
    return {
      produced: Math.round(produced),
      required: Math.round(required),
      ratio,
    };
  }

  static getDataCenterBonuses(buildings, unlockedTechs = null) {
    const activeCenters = buildings
      .filter(
        (b) =>
          b.isProduction &&
          b.canOperate(unlockedTechs) &&
          (b.config.researchSpeedBonus || b.config.productionSpeedBonus) &&
          b.efficiency > 0,
      )
      .sort((a, b) => b.efficiency - a.efficiency);

    let researchBonus = 0;
    let productionBonus = 0;

    activeCenters.forEach((dc, idx) => {
      const weight = Math.pow(0.5, idx) * dc.efficiency;
      researchBonus += (dc.config.researchSpeedBonus || 0) * weight;
      productionBonus += (dc.config.productionSpeedBonus || 0) * weight;
    });

    return {
      activeCount: activeCenters.length,
      researchMultiplier: 1 + researchBonus,
      productionMultiplier: 1 + productionBonus,
    };
  }

  distributeWorkers(
    buildings,
    totalPopulation,
    unlockedTechs = null,
    capacityMult = 1.0,
  ) {
    const operableFactories = [];

    for (const b of buildings) {
      if (!b.isProduction) continue;
      if (
        !b.canOperate(unlockedTechs, capacityMult) ||
        b.workersRequired <= 0
      ) {
        b.recalculateEfficiency(0, 1.0);
        continue;
      }
      operableFactories.push(b);
    }

    const totalRequired = operableFactories.reduce(
      (sum, b) => sum + b.workersRequired,
      0,
    );

    const staffingRatio =
      totalRequired > 0 ? Math.min(1, totalPopulation / totalRequired) : 1.0;

    for (const factory of operableFactories) {
      if (factory.powerOutput > 0) {
        const assigned = factory.workersRequired * staffingRatio;
        factory.recalculateEfficiency(assigned, 1.0);
      }
    }

    const powerStats = EconomyService.getPowerStats(
      buildings,
      unlockedTechs,
      capacityMult,
    );
    for (const factory of operableFactories) {
      if (factory.powerOutput > 0) continue;
      const assigned = factory.workersRequired * staffingRatio;
      factory.recalculateEfficiency(assigned, powerStats.ratio);
    }
    for (const b of buildings) {
      if (b.kind === "residential" && b.config?.selfSustaining) {
        b.powerSupplyRatio = powerStats.ratio;
      }
    }
  }

  updateResidential(buildings, dt, radiusBonuses = {}) {
    const houses = buildings.filter((b) => b.kind === "residential");
    const monuments = buildings.filter((b) => b.kind === "monument");
    const markets = buildings.filter(
      (b) => b.kind === "market" && b.hasRoadAccess,
    );

    for (const monument of monuments) {
      const effectiveCap = monument.effectivePopulationCapacity;
      const isShutdown =
        monument.condition < monument.maintenanceConfig.shutdownThreshold;

      if (isShutdown) {
        monument.status = "SHUTDOWN";
      } else if (!monument.isMonumentComplete && !monument.hasRoadAccess) {
        monument.status = "NO_ROAD";
      } else {
        monument.status = "WORKING";
      }

      monument.consumptionTimer = (monument.consumptionTimer || 0) + dt;
      const cycleTime = monument.config.cycleTime || 18;
      if (monument.consumptionTimer < cycleTime) continue;
      monument.consumptionTimer -= cycleTime;

      if (isShutdown) {
        monument.residents = Math.max(0, (monument.residents ?? 0) - 2);
        continue;
      }

      const cur = monument.residents ?? 0;
      if (cur < effectiveCap) {
        monument.residents = Math.min(effectiveCap, cur + 5);
      } else if (cur > effectiveCap) {
        monument.residents = Math.max(effectiveCap, cur - 5);
      }
    }

    for (const house of houses) {
      if (house.residents === undefined) {
        house.residents = Math.max(
          1,
          Math.floor(house.config.populationCapacity / 2),
        );
        house.consumptionTimer = 0;
      }

      const effectiveCap = house.effectivePopulationCapacity;
      const isShutdown =
        house.condition < house.maintenanceConfig.shutdownThreshold;

      if (house.config.selfSustaining) {
        const hasPower =
          !house.powerRequired || (house.powerSupplyRatio ?? 1) > 0;
        if (isShutdown) {
          house.status = "SHUTDOWN";
        } else if (!hasPower) {
          house.status = "NO_POWER";
        } else {
          house.status = "WORKING";
        }

        house.consumptionTimer += dt;
        const cycleTime = house.config.cycleTime || 18;
        if (house.consumptionTimer < cycleTime) continue;
        house.consumptionTimer -= cycleTime;

        if (isShutdown || !hasPower) {
          house.residents = Math.max(0, house.residents - 2);
          continue;
        }

        if (house.residents < effectiveCap) {
          house.residents = Math.min(effectiveCap, house.residents + 3);
        } else if (house.residents > effectiveCap) {
          house.residents = Math.max(effectiveCap, house.residents - 3);
        }
        continue;
      }

      if (isShutdown) {
        house.status = "SHUTDOWN";
      }

      house.consumptionTimer += dt;
      const cycleTime = house.config.cycleTime || 24;

      if (house.consumptionTimer < cycleTime) continue;
      house.consumptionTimer -= cycleTime;

      if (isShutdown) {
        house.residents = Math.max(0, house.residents - 1);
        house.status = "SHUTDOWN";
        continue;
      }

      const market = this.#findNearestMarket(house, markets, radiusBonuses);
      const fed = market ? this.#tryBuyGoodsFromMarket(house, market) : false;

      if (fed) {
        if (house.residents < effectiveCap) {
          house.residents = Math.min(effectiveCap, house.residents + 1);
        } else if (house.residents > effectiveCap) {
          house.residents = Math.max(effectiveCap, house.residents - 1);
        }
        house.status = "WORKING";
      } else {
        house.residents = Math.max(0, house.residents - 1);
        house.status = "NO_INPUTS";
      }
    }
  }

  getMarketRestockNeeds(
    market,
    inTransitGoods = {},
    marketCapacityMultiplier = 1.0,
  ) {
    if (market.kind !== "market") return {};
    const mult = marketCapacityMultiplier || 1.0;
    const maxCapacity = Math.round(market.config.storageCapacity * mult);
    const thresholdRatio = market.config.restockThresholdRatio;
    const batchSize = Math.round(market.config.restockBatchSize * mult);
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

  #findNearestMarket(house, markets, radiusBonuses = {}) {
    let best = null;
    let bestDist = Infinity;

    for (const market of markets) {
      const radius =
        (market.config.serviceRadius ?? 0) + (radiusBonuses[market.type] || 0);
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
