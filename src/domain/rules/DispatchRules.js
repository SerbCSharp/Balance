import { RoadPathfinder } from "./RoadPathfinder.js";

const MIN_BATCH = 1.0;
const BASE_MAX_BATCH = 6.0;
const UPGRADED_MARKET_MAX_BATCH = 12.0;
const BAKERY_LOCAL_RESERVE = 2.0;

// Пороги для балансировки между Рынками (защита от перекидывания товаров туда-сюда)
const MARKET_TRANSFER_MIN_SOURCE = 10.0; // Отдаём только если у самих больше 10 т
const MARKET_TRANSFER_MAX_TARGET = 8.0; // Везём только если на другом рынке меньше 8 т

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

    // 1. Прямые производственные потребители (Ферма -> Мельница, Рынок -> Кузница и т.д.)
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

    // 2. Излишки с предприятий на ближайший Рынок/Склад
    if (homeBuilding.type !== "MARKET") {
      return this._findPlan(
        grid,
        homeBuilding,
        entries,
        allBuildings.filter((b) => b.type === "MARKET"),
        maxBatch,
      );
    }

    // 3. Балансировка товаров между Рынками при дефиците на одном из них
    return this._findMarketRebalancePlan(
      grid,
      homeBuilding,
      allBuildings.filter(
        (b) => b.type === "MARKET" && b.id !== homeBuilding.id,
      ),
      maxBatch,
    );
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

  static _findMarketRebalancePlan(grid, originMarket, otherMarkets, maxBatch) {
    if (otherMarkets.length === 0) return null;

    for (const [resource, sourceAmount] of Object.entries(
      originMarket.outputBuffer,
    )) {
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

        const path = RoadPathfinder.findPath(grid, originMarket, target);
        if (!path) continue;

        // Приоритет отдаём рынку с наименьшим текущим запасом ресурса, затем — ближайшему
        const isBetter =
          !best ||
          targetEffective < best.targetEffective ||
          (targetEffective === best.targetEffective &&
            path.length < best.path.length);

        if (isBetter) {
          best = { target, amount, path, targetEffective };
        }
      }

      if (best) {
        return {
          target: best.target,
          resource,
          amount: best.amount,
          path: best.path,
        };
      }
    }

    return null;
  }
}
