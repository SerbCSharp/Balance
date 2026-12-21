function findNearestMarket(house, markets, radiusBonuses = {}) {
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

function tryBuyGoodsFromMarket(house, market) {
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
  } else if (!hasPower) {
    house.status = "NO_POWER";
  } else {
    house.status = "WORKING";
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

function stepMarketHouse(house, dt, effectiveCap, isShutdown, markets, radiusBonuses) {
  if (isShutdown) {
    house.status = "SHUTDOWN";
  }

  house.consumptionTimer += dt;
  const cycleTime = house.config.cycleTime || 24;
  if (house.consumptionTimer < cycleTime) return;
  house.consumptionTimer -= cycleTime;

  if (isShutdown) {
    house.residents = Math.max(0, house.residents - 1);
    house.status = "SHUTDOWN";
    return;
  }

  const market = findNearestMarket(house, markets, radiusBonuses);
  const fed = market ? tryBuyGoodsFromMarket(house, market) : false;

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

export function stepResidentialBuildings(buildings, dt, radiusBonuses = {}) {
  const houses = buildings.filter((b) => b.kind === "residential");
  const monuments = buildings.filter((b) => b.kind === "monument");
  const markets = buildings.filter((b) => b.kind === "market" && b.hasRoadAccess);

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

    const effectiveCap = house.effectivePopulationCapacity;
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
      );
    }
  }
}

export function computeMarketRestockNeeds(
  market,
  consumerGoods,
  inTransitGoods = {},
  marketCapacityMultiplier = 1.0,
) {
  if (market.kind !== "market") return {};
  const mult = marketCapacityMultiplier || 1.0;
  const maxCapacity = Math.round(market.config.storageCapacity * mult);
  const thresholdRatio = market.config.restockThresholdRatio;
  const batchSize = Math.round(market.config.restockBatchSize * mult);
  const needed = {};

  for (const good of consumerGoods) {
    const current =
      (market.marketStalls[good] || 0) + (inTransitGoods[good] || 0);
    if (current < maxCapacity * thresholdRatio) {
      needed[good] = Math.min(batchSize, maxCapacity - current);
    }
  }
  return needed;
}
