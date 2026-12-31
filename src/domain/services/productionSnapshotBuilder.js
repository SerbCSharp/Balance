import {
  getBuildingKind,
  isProductionConfig,
  resolveBuildingOutputs,
} from "./buildingKind.js";
import {
  accumulateBuildingMaintenance,
  accumulateRoadMaintenance,
  accumulateProductionBuilding,
  accumulatePierBuilding,
  accumulateResidentialBuilding,
} from "./productionRateAccumulators.js";

export const FULL_STOCK_RATIO = 0.9;

function createEmptyAccumulator() {
  return {
    rates: {},
    producersByRes: {},
    consumersByRes: {},
    producerInstancesByRes: {},
    consumerInstancesByRes: {},
    stalledByRes: {},
  };
}

function createHelpers(acc) {
  const ensureRate = (res) => {
    if (!acc.rates[res]) acc.rates[res] = { produced: 0, consumed: 0, net: 0 };
    return acc.rates[res];
  };

  const addProducerInstance = (res, item) => {
    if (!acc.producerInstancesByRes[res]) {
      acc.producerInstancesByRes[res] = Array.of();
    }
    acc.producerInstancesByRes[res].push(item);
  };

  const addConsumerInstance = (res, item) => {
    if (!acc.consumerInstancesByRes[res]) {
      acc.consumerInstancesByRes[res] = Array.of();
    }
    acc.consumerInstancesByRes[res].push(item);
  };

  const addConsumer = (
    res,
    {
      key,
      kind,
      buildingType = null,
      roadType = null,
      targetRes = null,
      count = 1,
      rate = 0,
      full = false,
    },
  ) => {
    if (!acc.consumersByRes[res]) acc.consumersByRes[res] = new Map();
    const map = acc.consumersByRes[res];
    if (!map.has(key)) {
      map.set(key, {
        key,
        kind,
        buildingType,
        roadType,
        targetRes,
        count: 0,
        rate: 0,
        fullCount: 0,
      });
    }
    const entry = map.get(key);
    entry.count += count;
    entry.rate += rate;
    if (full) entry.fullCount += 1;
  };

  return { ensureRate, addProducerInstance, addConsumerInstance, addConsumer };
}

function buildRecipeIndex(gameState) {
  const recipeByOutput = {};
  for (const [bType, cfg] of Object.entries(
    gameState.balanceConfig.buildings,
  )) {
    if (!isProductionConfig(cfg)) continue;
    const activeOutputs = resolveBuildingOutputs(cfg, gameState.unlockedTechs);
    for (const outRes of Object.keys(activeOutputs || {})) {
      if (!recipeByOutput[outRes]) recipeByOutput[outRes] = Array.of();
      recipeByOutput[outRes].push({ buildingType: bType, cfg });
    }
  }
  return recipeByOutput;
}

export function buildProductionSnapshot(gameState) {
  const acc = createEmptyAccumulator();
  const helpers = createHelpers(acc);
  const maint = gameState.balanceConfig.maintenance || {};
  const shutdownThreshold = maint.shutdownThreshold ?? 25;
  const ctx = {
    fullThreshold:
      gameState.storage.getMaxCapacityPerResource() * FULL_STOCK_RATIO,
    capMult: gameState.cartCapacityMultiplier || 1.0,
    criticalThreshold: maint.criticalThreshold ?? 60,
    criticalPenalty: maint.criticalPenaltyMultiplier ?? 0.5,
    shutdownThreshold,
    repairAmount: maint.repairAmount ?? 10,
  };

  const buildings = gameState.getBuildingsList();
  const activeMarkets = buildings.filter(
    (b) => b.kind === "market" && b.hasRoadAccess,
  );

  for (const b of buildings) {
    accumulateBuildingMaintenance(gameState, b, ctx, helpers);

    const kind = getBuildingKind(b.config);
    if (kind === "production") {
      accumulateProductionBuilding(gameState, b, ctx, acc, helpers);
    } else if (kind === "pier") {
      accumulatePierBuilding(gameState, b, ctx, helpers);
    } else if (kind === "residential") {
      accumulateResidentialBuilding(
        gameState,
        b,
        activeMarkets,
        shutdownThreshold,
        helpers,
      );
    }
  }

  accumulateRoadMaintenance(gameState, ctx, helpers);

  for (const entry of Object.values(acc.rates)) {
    entry.net = entry.produced - entry.consumed;
  }

  const byRateDesc = (a, b) =>
    b.rate - a.rate ||
    (a.buildingId || a.roadType || "").localeCompare(
      b.buildingId || b.roadType || "",
    );
  for (const list of Object.values(acc.producerInstancesByRes)) {
    list.sort(byRateDesc);
  }
  for (const list of Object.values(acc.consumerInstancesByRes)) {
    list.sort(byRateDesc);
  }

  const normalizedConsumers = {};
  for (const [res, map] of Object.entries(acc.consumersByRes)) {
    normalizedConsumers[res] = Array.from(map.values()).sort(
      (a, b) => b.rate - a.rate || b.count - a.count,
    );
  }

  return {
    rates: acc.rates,
    producersByRes: acc.producersByRes,
    consumersByRes: normalizedConsumers,
    producerInstancesByRes: acc.producerInstancesByRes,
    consumerInstancesByRes: acc.consumerInstancesByRes,
    stalledByRes: acc.stalledByRes,
    recipeByOutput: buildRecipeIndex(gameState),
  };
}
