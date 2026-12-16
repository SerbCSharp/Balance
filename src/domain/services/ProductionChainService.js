import {
  getBuildingKind,
  isProductionConfig,
  resolveBuildingInputs,
} from "./buildingKind.js";
import { getAvailableTradeOffers } from "./tradeOfferRules.js";

const FULL_STOCK_RATIO = 0.9;

export class ProductionChainService {
  static buildSnapshot(gameState) {
    const buildings = gameState.getBuildingsList();
    const rates = {};
    const producersByRes = {};
    const stalledByRes = {};
    const maxCap = gameState.storage.getMaxCapacityPerResource();
    const fullThreshold = maxCap * FULL_STOCK_RATIO;
    const capMult = gameState.cartCapacityMultiplier || 1.0;

    const ensureRate = (res) => {
      if (!rates[res]) rates[res] = { produced: 0, consumed: 0, net: 0 };
      return rates[res];
    };

    const shutdownThreshold =
      gameState.balanceConfig.maintenance?.shutdownThreshold ?? 25;

    for (const b of buildings) {
      const kind = getBuildingKind(b.config);

      if (kind === "production") {
        if (b.isPaused) continue;

        const mult =
          gameState.getBuildingProductionMultiplier(b.type) *
          gameState.getLocalProductionMultiplier(b);
        const outputs = Object.entries(b.config.outputs || {});
        const isAllOutputsFullStock =
          b.status === "OUTPUT_FULL" &&
          outputs.length > 0 &&
          outputs.every(([res]) => gameState.storage.getAmount(res) >= fullThreshold);

        let factor = Math.max(0, b.efficiency ?? 0);
        if (isAllOutputsFullStock) {
          factor = b.condition / 100;
          if (b.condition < (gameState.balanceConfig.maintenance?.criticalThreshold ?? 60)) {
            factor *= gameState.balanceConfig.maintenance?.criticalPenaltyMultiplier ?? 0.5;
          }
        }

        const cyclesPerMin = (60 / (b.config.cycleTime || 10)) * factor * mult;

        for (const [res, qty] of outputs) {
          const isByproductFull =
            b.status === "WORKING" &&
            outputs.length > 1 &&
            (b.outputBuffer[res] || 0) >= b.getMaxOutputBuffer(res, capMult) &&
            gameState.storage.getAmount(res) >= fullThreshold;

          if (!isByproductFull) {
            ensureRate(res).produced += qty * cyclesPerMin;
          }
          if (!producersByRes[res]) producersByRes[res] = new Set();
          producersByRes[res].add(b.type);
          if (b.status !== "WORKING" && b.status !== "OUTPUT_FULL") {
            stalledByRes[res] = (stalledByRes[res] || 0) + 1;
          }
        }

        if (!isAllOutputsFullStock) {
          const inputs = b.getActiveInputs(gameState.unlockedTechs);
          for (const [res, qty] of Object.entries(inputs)) {
            ensureRate(res).consumed += qty * cyclesPerMin;
          }
        }
      } else if (kind === "pier") {
        if (
          !b.autoTradeOffers?.size ||
          !b.hasRoadAccess ||
          b.cachedDeliveryTime === null ||
          b.condition < shutdownThreshold
        ) {
          continue;
        }

        const dockDuration =
          gameState.shipDockDurationOverride ??
          b.config.shipDockDuration ??
          60;
        const awayDuration =
          gameState.shipAwayDurationOverride ??
          b.config.shipAwayDuration ??
          75;
        const visitsPerMin = 60 / (dockDuration + awayDuration);

        const offers = getAvailableTradeOffers(
          b,
          gameState.unlockedTechs,
          gameState.tradeVolumeMultiplier,
        );
        for (const offer of offers) {
          if (!b.autoTradeOffers.has(offer.id)) continue;

          for (const [res, qty] of Object.entries(offer.give || {})) {
            ensureRate(res).consumed += qty * visitsPerMin;
          }
          for (const [res, qty] of Object.entries(offer.receive || {})) {
            ensureRate(res).produced += qty * visitsPerMin;
          }
        }
      } else if (kind === "residential") {
        if ((b.residents ?? 0) <= 0) continue;
        const cyclesPerMin = 60 / (b.config.cycleTime || 24);
        for (const [res, qty] of Object.entries(b.config.inputs || {})) {
          ensureRate(res).consumed += qty * cyclesPerMin;
        }
      }
    }

    for (const entry of Object.values(rates)) {
      entry.net = entry.produced - entry.consumed;
    }

    const recipeByOutput = {};
    for (const [bType, cfg] of Object.entries(
      gameState.balanceConfig.buildings,
    )) {
      if (!isProductionConfig(cfg)) continue;
      for (const outRes of Object.keys(cfg.outputs || {})) {
        if (!recipeByOutput[outRes]) recipeByOutput[outRes] = [];
        recipeByOutput[outRes].push({ buildingType: bType, cfg });
      }
    }

    return { rates, producersByRes, stalledByRes, recipeByOutput };
  }

  static pickProducerRecipe(gameState, snapshot, resourceId) {
    const candidates = snapshot.recipeByOutput[resourceId] || [];
    if (candidates.length === 0) return null;

    const builtTypes = snapshot.producersByRes[resourceId];
    if (builtTypes) {
      const builtMatch = candidates.find((c) => builtTypes.has(c.buildingType));
      if (builtMatch) return builtMatch;
    }

    const unlocked = candidates.find(
      (c) =>
        gameState.unlockedBuildings.has(c.buildingType) &&
        !(
          c.cfg.obsoleteAfterTech &&
          gameState.unlockedTechs.has(c.cfg.obsoleteAfterTech)
        ),
    );
    return unlocked || candidates[0];
  }

  static buildTree(gameState, snapshot, resourceId, visited = new Set()) {
    const rate = snapshot.rates[resourceId] || {
      produced: 0,
      consumed: 0,
      net: 0,
    };
    const stock = gameState.storage.getAmount(resourceId);
    const stalled = snapshot.stalledByRes[resourceId] || 0;

    if (visited.has(resourceId)) {
      return { resourceId, stock, rate, stalled, recipe: null, children: [] };
    }

    const nextVisited = new Set(visited);
    nextVisited.add(resourceId);

    const recipe = this.pickProducerRecipe(gameState, snapshot, resourceId);
    const activeInputs = recipe
      ? resolveBuildingInputs(recipe.cfg, gameState.unlockedTechs)
      : {};
    const inputIds = Object.keys(activeInputs);
    const children = inputIds.map((inRes) =>
      this.buildTree(gameState, snapshot, inRes, nextVisited),
    );

    return { resourceId, stock, rate, stalled, recipe, children };
  }

  static findBottlenecks(snapshot, gameState = null) {
    const maxCap = gameState
      ? gameState.storage.getMaxCapacityPerResource()
      : Infinity;
    const fullThreshold = maxCap * FULL_STOCK_RATIO;

    return Object.entries(snapshot.rates)
      .filter(([resourceId, r]) => {
        if (r.net >= -0.05) return false;
        if (gameState && gameState.storage.getAmount(resourceId) >= fullThreshold) {
          return false;
        }
        return true;
      })
      .sort((a, b) => a[1].net - b[1].net)
      .map(([resourceId, rate]) => ({ resourceId, rate }));
  }
}
