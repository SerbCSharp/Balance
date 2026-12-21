import {
  getBuildingKind,
  isProductionConfig,
  resolveBuildingOutputs,
} from "./buildingKind.js";
import { getAvailableTradeOffers } from "./tradeOfferRules.js";
import { getActiveLuxuryInputs } from "./residentialRules.js";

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
    if (!acc.producerInstancesByRes[res]) acc.producerInstancesByRes[res] = [];
    acc.producerInstancesByRes[res].push(item);
  };

  const addConsumerInstance = (res, item) => {
    if (!acc.consumerInstancesByRes[res]) acc.consumerInstancesByRes[res] = [];
    acc.consumerInstancesByRes[res].push(item);
  };

  const addConsumer = (
    res,
    {
      key,
      kind,
      buildingType = null,
      targetRes = null,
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
        targetRes,
        count: 0,
        rate: 0,
        fullCount: 0,
      });
    }
    const entry = map.get(key);
    entry.count += 1;
    entry.rate += rate;
    if (full) entry.fullCount += 1;
  };

  return { ensureRate, addProducerInstance, addConsumerInstance, addConsumer };
}

function accumulateProductionBuilding(gameState, b, ctx, acc, helpers) {
  const { fullThreshold, capMult, criticalThreshold, criticalPenalty } = ctx;
  const { ensureRate, addProducerInstance, addConsumerInstance, addConsumer } =
    helpers;

  const mult =
    gameState.getBuildingProductionMultiplier(b.type) *
    gameState.getLocalProductionMultiplier(b);
  const outputs = Object.entries(
    b.getActiveOutputs(gameState.unlockedTechs) || {},
  );
  const isAllOutputsFullStock =
    !b.isPaused &&
    b.status === "OUTPUT_FULL" &&
    outputs.length > 0 &&
    outputs.every(([res]) => gameState.storage.getAmount(res) >= fullThreshold);

  let factor = b.isPaused ? 0 : Math.max(0, b.efficiency ?? 0);
  if (isAllOutputsFullStock) {
    factor = b.condition / 100;
    if (b.condition < criticalThreshold) {
      factor *= criticalPenalty;
    }
  }

  const cycleTime = b.getActiveCycleTime(gameState.unlockedTechs);
  const cyclesPerMin = (60 / cycleTime) * factor * mult;

  for (const [res, qty] of outputs) {
    const isByproductFull =
      !b.isPaused &&
      b.status === "WORKING" &&
      outputs.length > 1 &&
      (b.outputBuffer[res] || 0) >=
        b.getMaxOutputBuffer(res, capMult, gameState.unlockedTechs) &&
      gameState.storage.getAmount(res) >= fullThreshold;

    const prodRate = b.isPaused || isByproductFull ? 0 : qty * cyclesPerMin;
    if (!b.isPaused && !isByproductFull) {
      ensureRate(res).produced += prodRate;
    }
    if (!acc.producersByRes[res]) acc.producersByRes[res] = new Set();
    acc.producersByRes[res].add(b.type);
    if (!b.isPaused && b.status !== "WORKING" && b.status !== "OUTPUT_FULL") {
      acc.stalledByRes[res] = (acc.stalledByRes[res] || 0) + 1;
    }

    addProducerInstance(res, {
      buildingId: b.id,
      buildingType: b.type,
      x: b.x,
      y: b.y,
      rate: prodRate,
      status: b.isPaused ? "PAUSED" : b.status,
      isPaused: Boolean(b.isPaused),
      efficiency: b.efficiency ?? 0,
    });
  }

  const inputs = b.getActiveInputs(gameState.unlockedTechs);
  const primaryOutput = outputs[0]?.[0] || null;
  for (const [res, qty] of Object.entries(inputs)) {
    const consumedRate =
      b.isPaused || isAllOutputsFullStock ? 0 : qty * cyclesPerMin;
    if (!b.isPaused) {
      if (!isAllOutputsFullStock) {
        ensureRate(res).consumed += consumedRate;
      }
      addConsumer(res, {
        key: `bld:${b.type}`,
        kind: "building",
        buildingType: b.type,
        targetRes: primaryOutput,
        rate: consumedRate,
        full: isAllOutputsFullStock,
      });
    }

    addConsumerInstance(res, {
      buildingId: b.id,
      buildingType: b.type,
      x: b.x,
      y: b.y,
      rate: consumedRate,
      status: b.isPaused ? "PAUSED" : b.status,
      isPaused: Boolean(b.isPaused),
      full: isAllOutputsFullStock,
    });
  }
}

function accumulatePierBuilding(gameState, b, shutdownThreshold, helpers) {
  if (
    !b.autoTradeOffers?.size ||
    !b.hasRoadAccess ||
    b.cachedDeliveryTime === null ||
    b.condition < shutdownThreshold
  ) {
    return;
  }

  const { ensureRate, addProducerInstance, addConsumerInstance, addConsumer } =
    helpers;
  const dockDuration =
    gameState.shipDockDurationOverride ?? b.config.shipDockDuration ?? 60;
  const awayDuration =
    gameState.shipAwayDurationOverride ?? b.config.shipAwayDuration ?? 75;
  const visitsPerMin = 60 / (dockDuration + awayDuration);

  const offers = getAvailableTradeOffers(
    b,
    gameState.unlockedTechs,
    gameState.tradeVolumeMultiplier,
  );
  for (const offer of offers) {
    if (!b.autoTradeOffers.has(offer.id)) continue;

    const receiveRes = Object.keys(offer.receive || {})[0] || null;
    for (const [res, qty] of Object.entries(offer.give || {})) {
      const consumedRate = qty * visitsPerMin;
      ensureRate(res).consumed += consumedRate;
      addConsumer(res, {
        key: "pier:auto",
        kind: "pier",
        buildingType: b.type,
        targetRes: receiveRes,
        rate: consumedRate,
      });
      addConsumerInstance(res, {
        buildingId: b.id,
        buildingType: b.type,
        x: b.x,
        y: b.y,
        rate: consumedRate,
        status: b.status,
        isPier: true,
      });
    }
    for (const [res, qty] of Object.entries(offer.receive || {})) {
      const prodRate = qty * visitsPerMin;
      ensureRate(res).produced += prodRate;
      addProducerInstance(res, {
        buildingId: b.id,
        buildingType: b.type,
        x: b.x,
        y: b.y,
        rate: prodRate,
        status: b.status,
        isPier: true,
      });
    }
  }
}

function accumulateResidentialBuilding(gameState, b, helpers) {
  const { ensureRate, addConsumerInstance, addConsumer } = helpers;
  const cyclesPerMin = 60 / (b.config.cycleTime || 24);
  const allInputs = {
    ...(b.config.inputs || {}),
    ...getActiveLuxuryInputs(
      b.config,
      gameState.balanceConfig.luxuryGoods,
      gameState.unlockedTechs,
    ),
  };

  for (const [res, qty] of Object.entries(allInputs)) {
    const consumedRate = (b.residents ?? 0) > 0 ? qty * cyclesPerMin : 0;
    if ((b.residents ?? 0) > 0) {
      ensureRate(res).consumed += consumedRate;
      addConsumer(res, {
        key: "res:population",
        kind: "residential",
        rate: consumedRate,
      });
    }
    addConsumerInstance(res, {
      buildingId: b.id,
      buildingType: b.type,
      x: b.x,
      y: b.y,
      rate: consumedRate,
      status: b.status,
      isResidential: true,
    });
  }
}

function buildRecipeIndex(gameState) {
  const recipeByOutput = {};
  for (const [bType, cfg] of Object.entries(
    gameState.balanceConfig.buildings,
  )) {
    if (!isProductionConfig(cfg)) continue;
    const activeOutputs = resolveBuildingOutputs(cfg, gameState.unlockedTechs);
    for (const outRes of Object.keys(activeOutputs || {})) {
      if (!recipeByOutput[outRes]) recipeByOutput[outRes] = [];
      recipeByOutput[outRes].push({ buildingType: bType, cfg });
    }
  }
  return recipeByOutput;
}

export function buildProductionSnapshot(gameState) {
  const acc = createEmptyAccumulator();
  const helpers = createHelpers(acc);
  const maint = gameState.balanceConfig.maintenance || {};
  const ctx = {
    fullThreshold:
      gameState.storage.getMaxCapacityPerResource() * FULL_STOCK_RATIO,
    capMult: gameState.cartCapacityMultiplier || 1.0,
    criticalThreshold: maint.criticalThreshold ?? 60,
    criticalPenalty: maint.criticalPenaltyMultiplier ?? 0.5,
  };
  const shutdownThreshold = maint.shutdownThreshold ?? 25;

  for (const b of gameState.getBuildingsList()) {
    const kind = getBuildingKind(b.config);
    if (kind === "production") {
      accumulateProductionBuilding(gameState, b, ctx, acc, helpers);
    } else if (kind === "pier") {
      accumulatePierBuilding(gameState, b, shutdownThreshold, helpers);
    } else if (kind === "residential") {
      accumulateResidentialBuilding(gameState, b, helpers);
    }
  }

  for (const entry of Object.values(acc.rates)) {
    entry.net = entry.produced - entry.consumed;
  }

  const byRateDesc = (a, b) =>
    b.rate - a.rate || a.buildingId.localeCompare(b.buildingId);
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
