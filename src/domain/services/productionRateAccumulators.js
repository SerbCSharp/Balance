import { getAvailableTradeOffers } from "./tradeOfferRules.js";
import {
  getActiveLuxuryInputs,
  findNearestMarket,
} from "./residentialRules.js";

export function accumulateBuildingMaintenance(gameState, b, ctx, helpers) {
  const { repairAmount } = ctx;
  const wearRate = b.config?.wearRate || 0;
  const repairRes = b.config?.repairResource;
  if (wearRate <= 0 || !repairRes || repairAmount <= 0) return;

  const { ensureRate, addConsumerInstance, addConsumer } = helpers;
  const repairRate = (wearRate * 60) / repairAmount;
  if (repairRate <= 0) return;

  ensureRate(repairRes).consumed += repairRate;
  addConsumer(repairRes, {
    key: `repair:${b.type}`,
    kind: "repair",
    buildingType: b.type,
    rate: repairRate,
  });
  addConsumerInstance(repairRes, {
    buildingId: b.id,
    buildingType: b.type,
    x: b.x,
    y: b.y,
    rate: repairRate,
    status: b.isPaused ? "PAUSED" : b.status,
    isPaused: Boolean(b.isPaused),
    isRepair: true,
  });
}

export function accumulateRoadMaintenance(gameState, ctx, helpers) {
  const { repairAmount } = ctx;
  if (repairAmount <= 0) return;

  const { roads } = gameState.balanceConfig;
  const grid = gameState.grid;
  if (grid.roadTiles.size === 0 && grid.roadVersion > 0) {
    grid.rebuildRoadIndex();
  }

  const countsByType = new Map();
  for (const tile of grid.roadTiles) {
    if (!tile.roadType) continue;
    countsByType.set(tile.roadType, (countsByType.get(tile.roadType) || 0) + 1);
  }

  if (countsByType.size === 0) return;

  const { ensureRate, addConsumerInstance, addConsumer } = helpers;
  for (const [roadType, tileCount] of countsByType.entries()) {
    const roadCfg = roads?.[roadType];
    const wearRate = roadCfg?.wearRate || 0;
    const repairRes = roadCfg?.repairResource;
    if (wearRate <= 0 || !repairRes) continue;

    const repairRate = (tileCount * wearRate * 60) / repairAmount;
    if (repairRate <= 0) continue;

    ensureRate(repairRes).consumed += repairRate;
    addConsumer(repairRes, {
      key: `road:${roadType}`,
      kind: "road",
      roadType,
      count: tileCount,
      rate: repairRate,
    });
    addConsumerInstance(repairRes, {
      buildingId: null,
      roadType,
      tileCount,
      rate: repairRate,
      isRoad: true,
    });
  }
}

export function accumulateProductionBuilding(gameState, b, ctx, acc, helpers) {
  const { fullThreshold, capMult } = ctx;
  const { ensureRate, addProducerInstance, addConsumerInstance, addConsumer } =
    helpers;

  const mult =
    gameState.getBuildingProductionMultiplier(b.type) *
    gameState.getLocalProductionMultiplier(b);
  const outputs = Object.entries(
    b.getActiveOutputs(gameState.unlockedTechs) || {},
  );
  const cycleTime = b.getActiveCycleTime(gameState.unlockedTechs);

  const isAllOutputsFullStock =
    !b.isPaused &&
    b.status === "OUTPUT_FULL" &&
    outputs.length > 0 &&
    outputs.every(([res]) => gameState.storage.getAmount(res) >= fullThreshold);

  const actualFactor = b.isPaused ? 0 : Math.max(0, b.efficiency ?? 0);
  const actualCyclesPerMin = (60 / cycleTime) * actualFactor * mult;

  for (const [res, qty] of outputs) {
    const isByproductFull =
      !b.isPaused &&
      b.status === "WORKING" &&
      outputs.length > 1 &&
      (b.outputBuffer[res] || 0) >=
        b.getMaxOutputBuffer(res, capMult, gameState.unlockedTechs) &&
      gameState.storage.getAmount(res) >= fullThreshold;

    const prodRate =
      b.isPaused || isByproductFull ? 0 : qty * actualCyclesPerMin;
    if (prodRate > 0) {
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
  const isDemandActive = !b.isPaused && !isAllOutputsFullStock;
  const nominalCyclesPerMin = isDemandActive ? (60 / cycleTime) * mult : 0;

  for (const [res, qty] of Object.entries(inputs)) {
    const demandRate = isDemandActive ? qty * nominalCyclesPerMin : 0;
    if (!b.isPaused) {
      if (demandRate > 0) {
        ensureRate(res).consumed += demandRate;
      }
      addConsumer(res, {
        key: `bld:${b.type}`,
        kind: "building",
        buildingType: b.type,
        targetRes: primaryOutput,
        rate: demandRate,
        full: isAllOutputsFullStock,
      });
    }

    addConsumerInstance(res, {
      buildingId: b.id,
      buildingType: b.type,
      x: b.x,
      y: b.y,
      rate: demandRate,
      status: b.isPaused ? "PAUSED" : b.status,
      isPaused: Boolean(b.isPaused),
      full: isAllOutputsFullStock,
    });
  }
}

export function accumulatePierBuilding(gameState, b, ctx, helpers) {
  if (!b.autoTradeOffers?.size) return;

  const { fullThreshold, shutdownThreshold } = ctx;
  const { ensureRate, addProducerInstance, addConsumerInstance, addConsumer } =
    helpers;
  const dockDuration =
    gameState.shipDockDurationOverride ?? b.config.shipDockDuration ?? 60;
  const awayDuration =
    gameState.shipAwayDurationOverride ?? b.config.shipAwayDuration ?? 75;
  const visitsPerMin = 60 / (dockDuration + awayDuration);

  const isPierOperational =
    b.hasRoadAccess &&
    b.cachedDeliveryTime !== null &&
    b.condition >= shutdownThreshold;

  const offers = getAvailableTradeOffers(
    b,
    gameState.unlockedTechs,
    gameState.tradeVolumeMultiplier,
  );
  for (const offer of offers) {
    if (!b.autoTradeOffers.has(offer.id)) continue;

    const receiveEntries = Object.entries(offer.receive || {});
    const receiveRes = receiveEntries[0]?.[0] || null;
    const isReceiveFull =
      receiveEntries.length > 0 &&
      receiveEntries.every(
        ([res]) => gameState.storage.getAmount(res) >= fullThreshold,
      );

    const hasExportStock = gameState.storage.has(offer.give || {});
    const canFulfillTrade =
      isPierOperational && !isReceiveFull && hasExportStock;

    const offerStatus = !isPierOperational
      ? b.effectiveStatus
      : isReceiveFull
        ? "OUTPUT_FULL"
        : !hasExportStock
          ? "NO_INPUTS"
          : b.status;

    for (const [res, qty] of Object.entries(offer.give || {})) {
      const demandRate = isReceiveFull ? 0 : qty * visitsPerMin;
      if (demandRate > 0) {
        ensureRate(res).consumed += demandRate;
      }
      addConsumer(res, {
        key: "pier:auto",
        kind: "pier",
        buildingType: b.type,
        targetRes: receiveRes,
        rate: demandRate,
        full: isReceiveFull,
      });
      addConsumerInstance(res, {
        buildingId: b.id,
        buildingType: b.type,
        x: b.x,
        y: b.y,
        rate: demandRate,
        status: offerStatus,
        full: isReceiveFull,
        isPier: true,
      });
    }

    for (const [res, qty] of receiveEntries) {
      const prodRate = canFulfillTrade ? qty * visitsPerMin : 0;
      if (prodRate > 0) {
        ensureRate(res).produced += prodRate;
      }
      addProducerInstance(res, {
        buildingId: b.id,
        buildingType: b.type,
        x: b.x,
        y: b.y,
        rate: prodRate,
        status: offerStatus,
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
    const demandRate = isHouseActive ? qty * cyclesPerMin : 0;
    if (demandRate > 0) {
      ensureRate(res).consumed += demandRate;
      addConsumer(res, {
        key: "res:population",
        kind: "residential",
        rate: demandRate,
      });
    }
    addConsumerInstance(res, {
      buildingId: b.id,
      buildingType: b.type,
      x: b.x,
      y: b.y,
      rate: demandRate,
      status: b.status,
      isResidential: true,
    });
  }

  for (const [res, qty] of Object.entries(luxuryInputs)) {
    const hasStockOnMarket =
      nearestMarket && (nearestMarket.marketStalls[res] || 0) >= qty;
    const demandRate = isHouseActive ? qty * cyclesPerMin : 0;
    if (demandRate > 0) {
      ensureRate(res).consumed += demandRate;
      addConsumer(res, {
        key: "res:population",
        kind: "residential",
        rate: demandRate,
      });
    }
    addConsumerInstance(res, {
      buildingId: b.id,
      buildingType: b.type,
      x: b.x,
      y: b.y,
      rate: demandRate,
      status: !isHouseActive
        ? b.status
        : hasStockOnMarket
          ? "WORKING"
          : "NO_INPUTS",
      isResidential: true,
    });
  }
}
