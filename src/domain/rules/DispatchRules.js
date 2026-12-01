import { RoadPathfinder } from "./RoadPathfinder.js";

const MIN_BATCH = 1.0;
const BASE_MAX_BATCH = 6.0;
const MARKET_TRANSFER_MIN_SOURCE = 10.0;
const MARKET_TRANSFER_MAX_TARGET = 8.0;

export class DispatchRules {
  static planDispatch(grid, homeBuilding, allBuildings) {
    const entries = Object.entries(homeBuilding.outputBuffer).filter(
      ([, amount]) => amount >= MIN_BATCH,
    );
    if (entries.length === 0) return null;

    const network = RoadPathfinder.buildRoadNetwork(grid, homeBuilding);
    if (!network) return null;

    const markets = allBuildings.filter((b) => b.type === "MARKET");

    // 1. Любое предприятие везёт готовую продукцию ТОЛЬКО на ближайший Рынок
    if (homeBuilding.type !== "MARKET") {
      const [resource, available] = entries[0];
      return this._pickNearestTarget(
        network,
        markets,
        resource,
        available,
        BASE_MAX_BATCH,
      );
    }

    // 2. Рынок снабжает сырьём перерабатывающие предприятия
    const maxBatch = homeBuilding.getMaxBatch(BASE_MAX_BATCH);
    const factories = allBuildings.filter((b) => b.type !== "MARKET");

    for (const [resource, available] of entries) {
      const plan = this._pickNearestTarget(
        network,
        factories,
        resource,
        available,
        maxBatch,
      );
      if (plan) return plan;
    }

    // 3. Балансировка товаров между Рынками при дефиците на одном из них
    const otherMarkets = markets.filter((b) => b.id !== homeBuilding.id);
    return this._planMarketRebalance(network, entries, otherMarkets, maxBatch);
  }

  static _pickNearestTarget(network, targets, resource, available, maxBatch) {
    let bestTarget = null;
    let bestDist = Infinity;

    for (const target of targets) {
      if (target.getFreeInputSpace(resource) < MIN_BATCH) continue;
      const dist = network.getDistanceTo(target);
      if (dist < bestDist) {
        bestDist = dist;
        bestTarget = target;
      }
    }

    if (!bestTarget) return null;

    const path = network.getPathTo(bestTarget);
    if (!path) return null;

    const freeSpace = bestTarget.getFreeInputSpace(resource);
    const amount = +Math.min(available, freeSpace, maxBatch).toFixed(2);
    return { target: bestTarget, resource, amount, path };
  }

  static _planMarketRebalance(network, entries, otherMarkets, maxBatch) {
    if (otherMarkets.length === 0) return null;

    for (const [resource, sourceAmount] of entries) {
      const surplus = +(sourceAmount - MARKET_TRANSFER_MIN_SOURCE).toFixed(2);
      if (surplus < MIN_BATCH) continue;

      let best = null;

      for (const target of otherMarkets) {
        const targetEffective = +(
          (target.outputBuffer[resource] || 0) +
          (target.reservedInput[resource] || 0)
        ).toFixed(2);

        if (targetEffective >= MARKET_TRANSFER_MAX_TARGET) continue;

        const needed = +(MARKET_TRANSFER_MAX_TARGET - targetEffective).toFixed(
          2,
        );
        const freeSpace = target.getFreeInputSpace(resource);
        const amount = +Math.min(surplus, needed, freeSpace, maxBatch).toFixed(
          2,
        );
        if (amount < MIN_BATCH) continue;

        const dist = network.getDistanceTo(target);
        if (dist === Infinity) continue;

        if (
          !best ||
          targetEffective < best.targetEffective ||
          (targetEffective === best.targetEffective && dist < best.dist)
        ) {
          best = { target, amount, dist, targetEffective };
        }
      }

      if (best) {
        const path = network.getPathTo(best.target);
        if (path) {
          return { target: best.target, resource, amount: best.amount, path };
        }
      }
    }

    return null;
  }
}
