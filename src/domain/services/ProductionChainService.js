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
    const consumersByRes = {};
    const producerInstancesByRes = {};
    const consumerInstancesByRes = {};
    const stalledByRes = {};
    const maxCap = gameState.storage.getMaxCapacityPerResource();
    const fullThreshold = maxCap * FULL_STOCK_RATIO;
    const capMult = gameState.cartCapacityMultiplier || 1.0;

    const ensureRate = (res) => {
      if (!rates[res]) rates[res] = { produced: 0, consumed: 0, net: 0 };
      return rates[res];
    };

    const addProducerInstance = (res, item) => {
      if (!producerInstancesByRes[res]) producerInstancesByRes[res] = [];
      producerInstancesByRes[res].push(item);
    };

    const addConsumerInstance = (res, item) => {
      if (!consumerInstancesByRes[res]) consumerInstancesByRes[res] = [];
      consumerInstancesByRes[res].push(item);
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
      if (!consumersByRes[res]) consumersByRes[res] = new Map();
      const map = consumersByRes[res];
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

    const shutdownThreshold =
      gameState.balanceConfig.maintenance?.shutdownThreshold ?? 25;

    for (const b of buildings) {
      const kind = getBuildingKind(b.config);

      if (kind === "production") {
        const mult =
          gameState.getBuildingProductionMultiplier(b.type) *
          gameState.getLocalProductionMultiplier(b);
        const outputs = Object.entries(b.config.outputs || {});
        const isAllOutputsFullStock =
          !b.isPaused &&
          b.status === "OUTPUT_FULL" &&
          outputs.length > 0 &&
          outputs.every(
            ([res]) => gameState.storage.getAmount(res) >= fullThreshold,
          );

        let factor = b.isPaused ? 0 : Math.max(0, b.efficiency ?? 0);
        if (isAllOutputsFullStock) {
          factor = b.condition / 100;
          if (
            b.condition <
            (gameState.balanceConfig.maintenance?.criticalThreshold ?? 60)
          ) {
            factor *=
              gameState.balanceConfig.maintenance?.criticalPenaltyMultiplier ??
              0.5;
          }
        }

        const cyclesPerMin = (60 / (b.config.cycleTime || 10)) * factor * mult;

        for (const [res, qty] of outputs) {
          const isByproductFull =
            !b.isPaused &&
            b.status === "WORKING" &&
            outputs.length > 1 &&
            (b.outputBuffer[res] || 0) >= b.getMaxOutputBuffer(res, capMult) &&
            gameState.storage.getAmount(res) >= fullThreshold;

          const prodRate =
            b.isPaused || isByproductFull ? 0 : qty * cyclesPerMin;
          if (!b.isPaused && !isByproductFull) {
            ensureRate(res).produced += prodRate;
          }
          if (!producersByRes[res]) producersByRes[res] = new Set();
          producersByRes[res].add(b.type);
          if (
            !b.isPaused &&
            b.status !== "WORKING" &&
            b.status !== "OUTPUT_FULL"
          ) {
            stalledByRes[res] = (stalledByRes[res] || 0) + 1;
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
      } else if (kind === "residential") {
        const cyclesPerMin = 60 / (b.config.cycleTime || 24);
        for (const [res, qty] of Object.entries(b.config.inputs || {})) {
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
    }

    for (const entry of Object.values(rates)) {
      entry.net = entry.produced - entry.consumed;
    }

    for (const list of Object.values(producerInstancesByRes)) {
      list.sort(
        (a, b) => b.rate - a.rate || a.buildingId.localeCompare(b.buildingId),
      );
    }
    for (const list of Object.values(consumerInstancesByRes)) {
      list.sort(
        (a, b) => b.rate - a.rate || a.buildingId.localeCompare(b.buildingId),
      );
    }

    const normalizedConsumers = {};
    for (const [res, map] of Object.entries(consumersByRes)) {
      normalizedConsumers[res] = Array.from(map.values()).sort(
        (a, b) => b.rate - a.rate || b.count - a.count,
      );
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

    return {
      rates,
      producersByRes,
      consumersByRes: normalizedConsumers,
      producerInstancesByRes,
      consumerInstancesByRes,
      stalledByRes,
      recipeByOutput,
    };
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
        if (
          gameState &&
          gameState.storage.getAmount(resourceId) >= fullThreshold
        ) {
          return false;
        }
        return true;
      })
      .sort((a, b) => a[1].net - b[1].net)
      .map(([resourceId, rate]) => ({ resourceId, rate }));
  }
}
