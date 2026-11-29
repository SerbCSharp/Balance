import { getBuildingSpec } from "../config/BuildingCatalog.js";

export class PlacementRules {
  static canBuild(gameState, type, x, y) {
    if (!type) return false;
    const spec = getBuildingSpec(type);
    if (!spec) return false;

    if (!gameState.grid.isInside(x, y)) return false;
    if (gameState.grid.getAt(x, y) !== null) return false;
    if (gameState.cityBudget < (spec.cost || 0)) return false;

    const deposit = gameState.grid.getDepositAt(x, y);
    if (spec.requiresDeposit) {
      if (deposit !== spec.requiresDeposit) return false;
    } else if (deposit !== null) {
      return false;
    }

    return true;
  }
}
