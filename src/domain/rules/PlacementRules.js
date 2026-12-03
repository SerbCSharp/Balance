import { getBuildingSpec } from "../config/BuildingCatalog.js";

export class PlacementRules {
  static isUnlocked(gameState, type) {
    const spec = getBuildingSpec(type);
    if (!spec) return false;
    if (spec.unlockedByTech && !gameState.unlockedTechs.has(spec.unlockedByTech)) {
      return false;
    }
    return true;
  }

  static canAfford(gameState, type) {
    const spec = getBuildingSpec(type);
    if (!spec?.buildCost) return true;

    const stock = gameState.getAvailableStock();
    for (const [res, amt] of Object.entries(spec.buildCost)) {
      if ((stock[res] || 0) < amt) return false;
    }
    return true;
  }

  static canBuild(gameState, type, x, y) {
    if (!type || !this.isUnlocked(gameState, type)) return false;
    const spec = getBuildingSpec(type);

    if (!gameState.grid.isInside(x, y)) return false;
    if (gameState.grid.getAt(x, y) !== null) return false;

    const deposit = gameState.grid.getDepositAt(x, y);
    if (spec.requiresDeposit) {
      if (deposit !== spec.requiresDeposit) return false;
    } else if (deposit !== null) {
      return false;
    }

    if (!this.canAfford(gameState, type)) return false;

    return true;
  }
}
