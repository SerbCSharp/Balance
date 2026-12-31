import {
  stepResidentialBuildings,
  getMarketDemandedGoods,
  computeMarketRestockNeeds,
} from "./residentialRules.js";

const HOUSE_ERA_RANK = {
  peasant_house: 1,
  burgher_house: 2,
  tenement_house: 3,
  eco_arcology: 5,
  bio_residence: 6,
};

export class EconomyService {
  constructor(consumerGoods = ["bread", "clothes"], luxuryGoods = null) {
    this.consumerGoods = consumerGoods;
    this.luxuryGoods = luxuryGoods;
  }

  static getTotalPopulation(buildings) {
    return buildings
      .filter((b) => b.kind === "residential" || b.kind === "monument")
      .reduce((sum, h) => sum + (h.residents ?? 0), 0);
  }

  static getPopulationAtLeastEra(buildings, minEra = 1) {
    if (!minEra || minEra <= 1) {
      return this.getTotalPopulation(buildings);
    }
    return buildings
      .filter(
        (b) =>
          (b.kind === "residential" || b.kind === "monument") &&
          (HOUSE_ERA_RANK[b.type] || 1) >= minEra,
      )
      .reduce((sum, h) => sum + (h.residents ?? 0), 0);
  }

  static getProsperityBonuses(buildings, prosperityConfig = null) {
    const maxResearchBonus = prosperityConfig?.maxResearchBonus ?? 0.25;
    const maxProductionBonus = prosperityConfig?.maxProductionBonus ?? 0.15;

    let totalResidents = 0;
    let weightedComfort = 0;

    for (const b of buildings) {
      if (b.kind !== "residential" && b.kind !== "monument") continue;
      const residents = b.residents ?? 0;
      if (residents <= 0) continue;

      totalResidents += residents;
      const comfort = b.kind === "monument" ? 1.0 : (b.comfortRatio ?? 0);
      weightedComfort += residents * comfort;
    }

    const ratio = totalResidents > 0 ? weightedComfort / totalResidents : 0;
    return {
      ratio,
      percent: Math.round(ratio * 100),
      researchMultiplier: 1 + maxResearchBonus * ratio,
      productionMultiplier: 1 + maxProductionBonus * ratio,
    };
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

  updateResidential(buildings, dt, radiusBonuses = {}, unlockedTechs = null) {
    stepResidentialBuildings(
      buildings,
      dt,
      radiusBonuses,
      this.luxuryGoods,
      unlockedTechs,
    );
  }

  getMarketRestockNeeds(
    market,
    inTransitGoods = {},
    marketCapacityMultiplier = 1.0,
    buildings = null,
    unlockedTechs = null,
    radiusBonuses = {},
  ) {
    const goodsList = getMarketDemandedGoods(
      market,
      buildings,
      this.consumerGoods,
      this.luxuryGoods,
      unlockedTechs,
      radiusBonuses,
    );
    return computeMarketRestockNeeds(
      market,
      goodsList,
      inTransitGoods,
      marketCapacityMultiplier,
    );
  }
}
