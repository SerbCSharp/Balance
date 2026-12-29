import { getAvailableTradeOffers } from "./tradeOfferRules.js";
import {
  getActiveLuxuryInputs,
  findNearestMarket,
} from "./residentialRules.js";

export function accumulateProductionBuilding(gameState, b, ctx, acc, helpers) {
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

export function accumulatePierBuilding(
  gameState,
  b,
  shutdownThreshold,
  helpers,
) {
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

export function accumulateResidentialBuilding(
  gameState,
  b,
  markets,
  shutdownThreshold,
  helpers,
) {
  const { ensureRate, addConsumerInstance, addConsumer } = helpers;
  const cyclesPerMin = 60 / b.getActiveCycleTime(gameState.unlockedTechs);
  const baseInputs = b.getActiveInputs(gameState.unlockedTechs);
  const luxuryInputs = getActiveLuxuryInputs(
    b.config,
    gameState.balanceConfig.luxuryGoods,
    gameState.unlockedTechs,
  );

  const hasResidents = (b.residents ?? 0) > 0;
  const isHealthy = b.condition >= shutdownThreshold;
  const nearestMarket =
    hasResidents && isHealthy && !b.config.selfSustaining
      ? findNearestMarket(b, markets, gameState.buildingRadiusBonuses)
      : null;

  const isHouseActive =
    hasResidents &&
    isHealthy &&
    (b.config.selfSustaining || Boolean(nearestMarket));

  for (const [res, qty] of Object.entries(baseInputs)) {
    const consumedRate = isHouseActive ? qty * cyclesPerMin : 0;
    if (consumedRate > 0) {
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

  for (const [res, qty] of Object.entries(luxuryInputs)) {
    const hasStockOnMarket =
      nearestMarket && (nearestMarket.marketStalls[res] || 0) >= qty;
    const consumedRate =
      isHouseActive && hasStockOnMarket ? qty * cyclesPerMin : 0;
    if (consumedRate > 0) {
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
      status: hasStockOnMarket ? b.status : "NO_INPUTS",
      isResidential: true,
    });
  }
}
