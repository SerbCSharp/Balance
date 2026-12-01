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

    const network = RoadPathfinder.buildRoadNetwork(grid, homeBuilding);
    if (!network) return null;

    // 1. Прямые производственные потребители (Ферма -> Мельница, Рынок -> Кузница и т.д.)
    const directPlan = this._findPlan(
      network,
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
        network,
        entries,
        allBuildings.filter((b) => b.type === "MARKET"),
        maxBatch,
      );
    }

    // 3. Балансировка товаров между Рынками при дефиците на одном из них
    return this._findMarketRebalancePlan(
      network,
      homeBuilding,
      allBuildings.filter(
        (b) => b.type === "MARKET" && b.id !== homeBuilding.id,
      ),
      maxBatch,
    );
  }

  static _findPlan(network, entries, targets, maxBatch) {
    for (const [resource, sendable] of entries) {
      const validTargets = targets.filter(
        (b) => b.getFreeInputSpace(resource) >= MIN_BATCH,
      );

      let bestTarget = null;
      let bestDist = Infinity;

      for (const target of validTargets) {
        const dist = network.getDistanceTo(target);
        if (dist < bestDist) {
          bestDist = dist;
          bestTarget = target;
        }
      }

      if (bestTarget) {
        const path = network.getPathTo(bestTarget);
        if (!path) continue;

        const freeSpace = bestTarget.getFreeInputSpace(resource);
        const amount = +Math.min(sendable, freeSpace, maxBatch).toFixed(2);
        return { target: bestTarget, resource, amount, path };
      }
    }
    return null;
  }

  static _findMarketRebalancePlan(
    network,
    originMarket,
    otherMarkets,
    maxBatch,
  ) {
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

        const dist = network.getDistanceTo(target);
        if (dist === Infinity) continue;

        // Приоритет отдаём рынку с наименьшим текущим запасом ресурса, затем — ближайшему
        const isBetter =
          !best ||
          targetEffective < best.targetEffective ||
          (targetEffective === best.targetEffective && dist < best.dist);

        if (isBetter) {
          best = { target, amount, dist, targetEffective };
        }
      }

      if (best) {
        const path = network.getPathTo(best.target);
        if (!path) continue;

        return {
          target: best.target,
          resource,
          amount: best.amount,
          path,
        };
      }
    }

    return null;
  }
}
