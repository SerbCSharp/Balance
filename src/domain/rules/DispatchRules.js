import { RoadPathfinder } from "./RoadPathfinder.js";

const MIN_BATCH = 1.0;
const BASE_MAX_BATCH = 12.0;
const MARKET_TARGET_STOCK = 20.0;
const WAREHOUSE_TRANSFER_MIN_SOURCE = 10.0;
const WAREHOUSE_TRANSFER_MAX_TARGET = 8.0;

export class DispatchRules {
  static planDispatch(grid, homeBuilding, allBuildings) {
    if (homeBuilding.type === "MARKET") return null;
    if (
      homeBuilding.type === "WAREHOUSE" &&
      homeBuilding.assignedWorkers <= 0
    ) {
      return null;
    }

    const entries = Object.entries(homeBuilding.outputBuffer).filter(
      ([, amount]) => amount >= MIN_BATCH,
    );
    if (entries.length === 0) return null;

    const network = RoadPathfinder.buildRoadNetwork(grid, homeBuilding);
    if (!network) return null;

    const warehouses = allBuildings.filter((b) => b.type === "WAREHOUSE");

    // 1. Любое предприятие везёт готовую продукцию ТОЛЬКО на ближайший Склад
    if (homeBuilding.type !== "WAREHOUSE") {
      for (const [resource, available] of entries) {
        const plan = this._pickNearestTarget(
          network,
          warehouses,
          resource,
          available,
          BASE_MAX_BATCH,
        );
        if (plan) return plan;
      }
      return null;
    }

    const maxBatch = homeBuilding.getMaxBatch(BASE_MAX_BATCH);

    // 2. Склад снабжает Рынки потребительскими товарами (хлеб, кирпич, железо)
    const markets = allBuildings.filter((b) => b.type === "MARKET");
    const marketPlan = this._planMarketSupply(
      network,
      entries,
      markets,
      maxBatch,
    );
    if (marketPlan) return marketPlan;

    // 3. Склад равномерно снабжает сырьём и инструментами перерабатывающие предприятия
    const factories = allBuildings.filter(
      (b) => b.type !== "WAREHOUSE" && b.type !== "MARKET",
    );
    const factoryPlan = this._planFactorySupply(
      network,
      entries,
      factories,
      maxBatch,
    );
    if (factoryPlan) return factoryPlan;

    // 4. Балансировка товаров между Складами при дефиците на одном из них
    const otherWarehouses = warehouses.filter((b) => b.id !== homeBuilding.id);
    return this._planWarehouseRebalance(
      network,
      entries,
      otherWarehouses,
      maxBatch,
    );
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

  static _planFactorySupply(network, entries, factories, maxBatch) {
    if (factories.length === 0) return null;

    let bestCandidate = null;

    for (const [resource, available] of entries) {
      for (const factory of factories) {
        const freeSpace = factory.getFreeInputSpace(resource);
        if (freeSpace < MIN_BATCH) continue;

        const dist = network.getDistanceTo(factory);
        if (dist === Infinity) continue;

        const capacity = factory.getInputCapacityFor(resource) || 12;
        const effectiveStock = +(
          (factory.inputBuffer[resource] || 0) +
          (factory.reservedInput[resource] || 0)
        ).toFixed(2);
        const fillRatio = effectiveStock / capacity;

        const amount = +Math.min(available, freeSpace, maxBatch).toFixed(2);
        if (amount < MIN_BATCH) continue;

        if (
          !bestCandidate ||
          fillRatio < bestCandidate.fillRatio - 0.001 ||
          (Math.abs(fillRatio - bestCandidate.fillRatio) <= 0.001 &&
            dist < bestCandidate.dist)
        ) {
          bestCandidate = {
            target: factory,
            resource,
            amount,
            fillRatio,
            dist,
          };
        }
      }
    }

    if (!bestCandidate) return null;

    const path = network.getPathTo(bestCandidate.target);
    if (!path) return null;

    return {
      target: bestCandidate.target,
      resource: bestCandidate.resource,
      amount: bestCandidate.amount,
      path,
    };
  }

  static _planMarketSupply(network, entries, markets, maxBatch) {
    if (markets.length === 0) return null;

    for (const [resource, available] of entries) {
      let best = null;

      for (const market of markets) {
        if (market.getFreeInputSpace(resource) < MIN_BATCH) continue;

        const currentStock = +(
          (market.outputBuffer[resource] || 0) +
          (market.reservedInput[resource] || 0)
        ).toFixed(2);

        if (currentStock >= MARKET_TARGET_STOCK) continue;

        const needed = +(MARKET_TARGET_STOCK - currentStock).toFixed(2);
        const freeSpace = market.getFreeInputSpace(resource);
        const amount = +Math.min(
          available,
          needed,
          freeSpace,
          maxBatch,
        ).toFixed(2);
        if (amount < MIN_BATCH) continue;

        const dist = network.getDistanceTo(market);
        if (dist === Infinity) continue;

        if (
          !best ||
          currentStock < best.currentStock ||
          (currentStock === best.currentStock && dist < best.dist)
        ) {
          best = { target: market, amount, dist, currentStock };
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

  static _planWarehouseRebalance(network, entries, otherWarehouses, maxBatch) {
    if (otherWarehouses.length === 0) return null;

    for (const [resource, sourceAmount] of entries) {
      const surplus = +(sourceAmount - WAREHOUSE_TRANSFER_MIN_SOURCE).toFixed(
        2,
      );
      if (surplus < MIN_BATCH) continue;

      let best = null;

      for (const target of otherWarehouses) {
        const targetEffective = +(
          (target.outputBuffer[resource] || 0) +
          (target.reservedInput[resource] || 0)
        ).toFixed(2);

        if (targetEffective >= WAREHOUSE_TRANSFER_MAX_TARGET) continue;

        const needed = +(
          WAREHOUSE_TRANSFER_MAX_TARGET - targetEffective
        ).toFixed(2);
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
