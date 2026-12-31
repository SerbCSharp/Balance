import { findNearestWithinRadius } from "./spatialQuery.js";
import {
  resolveBuildingInputs,
  resolveBuildingCycleTime,
  resolveBuildingLuxuryInputs,
} from "./buildingKind.js";

const TOTAL_GOOD_SLOTS = 5;

export function getActiveLuxuryInputs(
  houseCfg,
  luxuryGoodsConfig,
  unlockedTechs,
) {
  const raw = resolveBuildingLuxuryInputs(houseCfg, unlockedTechs);
  if (!raw || !luxuryGoodsConfig || !unlockedTechs) return {};

  const active = {};
  for (const [res, qty] of Object.entries(raw)) {
    const rule = luxuryGoodsConfig[res];
    if (!rule) continue;
    if (!rule.afterTech || unlockedTechs.has(rule.afterTech)) {
      active[res] = qty;
    }
  }
  return active;
}

export function findNearestMarket(house, markets, radiusBonuses = {}) {
  const hit = findNearestWithinRadius(
    markets,
    house.x,
    house.y,
    (market) =>
      (market.config.serviceRadius ?? 0) + (radiusBonuses[market.type] || 0),
  );
  return hit ? hit.item : null;
}

function tryBuyGoodsFromMarket(house, market, unlockedTechs = null) {
  const inputs = resolveBuildingInputs(house.config, unlockedTechs);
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

function buyLuxuryGoodsFromMarket(
  house,
  market,
  luxuryGoodsConfig,
  unlockedTechs,
) {
  const baseCount = Object.keys(
    resolveBuildingInputs(house.config, unlockedTechs),
  ).length;
  const luxuryInputs = getActiveLuxuryInputs(
    house.config,
    luxuryGoodsConfig,
    unlockedTechs,
  );
  const entries = Object.entries(luxuryInputs);

  let satisfiedLuxury = 0;
  for (const [res, qty] of entries) {
    if ((market.marketStalls[res] || 0) >= qty) {
      market.marketStalls[res] -= qty;
      satisfiedLuxury++;
    }
  }

  return Math.min(1.0, (baseCount + satisfiedLuxury) / TOTAL_GOOD_SLOTS);
}

function stepMonumentPopulation(monument, dt) {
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
  if (monument.consumptionTimer < cycleTime) return;
  monument.consumptionTimer -= cycleTime;

  if (isShutdown) {
    monument.residents = Math.max(0, (monument.residents ?? 0) - 2);
    return;
  }

  const cur = monument.residents ?? 0;
  if (cur < effectiveCap) {
    monument.residents = Math.min(effectiveCap, cur + 5);
  } else if (cur > effectiveCap) {
    monument.residents = Math.max(effectiveCap, cur - 5);
  }
}

function stepSelfSustainingHouse(house, dt, effectiveCap, isShutdown) {
  const hasPower = !house.powerRequired || (house.powerSupplyRatio ?? 1) > 0;
  if (isShutdown) {
    house.status = "SHUTDOWN";
    house.comfortRatio = 0;
  } else if (!hasPower) {
    house.status = "NO_POWER";
    house.comfortRatio = 0;
  } else {
    house.status = "WORKING";
    house.comfortRatio = 1.0;
  }

  house.consumptionTimer += dt;
  const cycleTime = house.config.cycleTime || 18;
  if (house.consumptionTimer < cycleTime) return;
  house.consumptionTimer -= cycleTime;

  if (isShutdown || !hasPower) {
    house.residents = Math.max(0, house.residents - 2);
    return;
  }

  if (house.residents < effectiveCap) {
    house.residents = Math.min(effectiveCap, house.residents + 3);
  } else if (house.residents > effectiveCap) {
    house.residents = Math.max(effectiveCap, house.residents - 3);
  }
}

function stepMarketHouse(
  house,
  dt,
  effectiveCap,
  isShutdown,
  markets,
  radiusBonuses,
  luxuryGoodsConfig,
  unlockedTechs,
) {
  if (isShutdown) {
    house.status = "SHUTDOWN";
    house.comfortRatio = 0;
  }

  house.consumptionTimer += dt;
  const cycleTime = resolveBuildingCycleTime(house.config, unlockedTechs);
  if (house.consumptionTimer < cycleTime) return;
  house.consumptionTimer -= cycleTime;

  if (isShutdown) {
    house.residents = Math.max(0, house.residents - 1);
    house.status = "SHUTDOWN";
    house.comfortRatio = 0;
    return;
  }

  const market = findNearestMarket(house, markets, radiusBonuses);
  const fed = market
    ? tryBuyGoodsFromMarket(house, market, unlockedTechs)
    : false;

  if (fed) {
    if (house.residents < effectiveCap) {
      house.residents = Math.min(effectiveCap, house.residents + 1);
    } else if (house.residents > effectiveCap) {
      house.residents = Math.max(effectiveCap, house.residents - 1);
    }
    house.status = "WORKING";
    house.comfortRatio = buyLuxuryGoodsFromMarket(
      house,
      market,
      luxuryGoodsConfig,
      unlockedTechs,
    );
  } else {
    house.residents = Math.max(0, house.residents - 1);
    house.status = "NO_INPUTS";
    house.comfortRatio = 0;
  }
}

export function stepResidentialBuildings(
  buildings,
  dt,
  radiusBonuses = {},
  luxuryGoodsConfig = null,
  unlockedTechs = null,
) {
  const houses = buildings.filter((b) => b.kind === "residential");
  const monuments = buildings.filter((b) => b.kind === "monument");
  const markets = buildings.filter(
    (b) => b.kind === "market" && b.hasRoadAccess,
  );

  for (const monument of monuments) {
    stepMonumentPopulation(monument, dt);
  }

  for (const house of houses) {
    if (house.residents === undefined) {
      house.residents = Math.max(
        1,
        Math.floor(house.config.populationCapacity / 2),
      );
      house.consumptionTimer = 0;
    }

    const effectiveCap = house.getEffectivePopulationCapacity(unlockedTechs);
    const isShutdown =
      house.condition < house.maintenanceConfig.shutdownThreshold;

    if (house.config.selfSustaining) {
      stepSelfSustainingHouse(house, dt, effectiveCap, isShutdown);
    } else {
      stepMarketHouse(
        house,
        dt,
        effectiveCap,
        isShutdown,
        markets,
        radiusBonuses,
        luxuryGoodsConfig,
        unlockedTechs,
      );
    }
  }
}

export function getMarketDemandedGoods(
  market,
  buildings,
  consumerGoods,
  luxuryGoodsConfig,
  unlockedTechs,
  radiusBonuses = {},
) {
  const demanded = new Set(consumerGoods);
  if (!luxuryGoodsConfig || !unlockedTechs || !buildings) {
    return Array.from(demanded);
  }

  const radius =
    (market.config.serviceRadius ?? 0) + (radiusBonuses[market.type] || 0);

  for (const b of buildings) {
    if (b.kind !== "residential" || b.config.selfSustaining) continue;
    if (Math.hypot(b.x - market.x, b.y - market.y) > radius) continue;

    const lux = getActiveLuxuryInputs(
      b.config,
      luxuryGoodsConfig,
      unlockedTechs,
    );
    for (const res of Object.keys(lux)) {
      demanded.add(res);
    }
  }

  return Array.from(demanded);
}

export function computeMarketRestockNeeds(
  market,
  goodsList,
  inTransitGoods = {},
  marketCapacityMultiplier = 1.0,
) {
  if (market.kind !== "market") return {};
  const mult = marketCapacityMultiplier || 1.0;
  const maxCapacity = Math.round(market.config.storageCapacity * mult);
  const thresholdRatio = market.config.restockThresholdRatio;
  const batchSize = Math.round(market.config.restockBatchSize * mult);
  const needed = {};

  for (const good of goodsList) {
    const current =
      (market.marketStalls[good] || 0) + (inTransitGoods[good] || 0);
    if (current < maxCapacity * thresholdRatio) {
      needed[good] = Math.min(batchSize, maxCapacity - current);
    }
  }
  return needed;
}
