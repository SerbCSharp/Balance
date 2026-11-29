import { RoadPathfinder } from "./RoadPathfinder.js";

const MIN_BATCH = 1.0;
const BASE_MAX_BATCH = 6.0;
const UPGRADED_MARKET_MAX_BATCH = 12.0;
const BAKERY_LOCAL_RESERVE = 2.0;

export class DispatchRules {
  static planDispatch(grid, homeBuilding, allBuildings) {
    const reserve = homeBuilding.type === "BAKERY" ? BAKERY_LOCAL_RESERVE : 0;
    const maxBatch =
      homeBuilding.type === "MARKET" && homeBuilding.tier >= 2
        ? UPGRADED_MARKET_MAX_BATCH
        : BASE_MAX_BATCH;

    const entries = Object.entries(homeBuilding.outputBuffer)
      .map(([res, amount]) => [res, +(amount - reserve).toFixed(2)])
      .filter(([, sendable]) => sendable >= MIN_BATCH);

    if (entries.length === 0) return null;

    // 1. Прямые производственные потребители
    const directPlan = this._findPlan(
      grid,
      homeBuilding,
      entries,
      allBuildings.filter(
        (b) => b.id !== homeBuilding.id && b.type !== "MARKET",
      ),
      maxBatch,
    );
    if (directPlan) return directPlan;

    // 2. Излишки на Рынок/Склад
    if (homeBuilding.type !== "MARKET") {
      return this._findPlan(
        grid,
        homeBuilding,
        entries,
        allBuildings.filter((b) => b.type === "MARKET"),
        maxBatch,
      );
    }

    return null;
  }

  static _findPlan(grid, origin, entries, targets, maxBatch) {
    for (const [resource, sendable] of entries) {
      const validTargets = targets.filter(
        (b) => b.getFreeInputSpace(resource) >= MIN_BATCH,
      );

      let best = null;
      for (const target of validTargets) {
        const path = RoadPathfinder.findPath(grid, origin, target);
        if (path && (!best || path.length < best.path.length)) {
          best = { target, path };
        }
      }

      if (best) {
        const freeSpace = best.target.getFreeInputSpace(resource);
        const amount = +Math.min(sendable, freeSpace, maxBatch).toFixed(2);
        return { target: best.target, resource, amount, path: best.path };
      }
    }
    return null;
  }
}
