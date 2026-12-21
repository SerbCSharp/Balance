import { resolveBuildingInputs } from "./buildingKind.js";
import {
  FULL_STOCK_RATIO,
  buildProductionSnapshot,
} from "./productionSnapshotBuilder.js";

export class ProductionChainService {
  static buildSnapshot(gameState) {
    return buildProductionSnapshot(gameState);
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
    const children = Object.keys(activeInputs).map((inRes) =>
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
