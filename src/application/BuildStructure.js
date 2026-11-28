import { getBuildingSpec } from "../domain/config/BuildingCatalog.js";
import { PlacementRules } from "../domain/rules/PlacementRules.js";

export class BuildStructure {
  constructor(gameState) {
    this.gameState = gameState;
  }

  execute(x, y) {
    const type = this.gameState.selectedBuildingType;
    if (!PlacementRules.canBuild(this.gameState, type, x, y)) {
      return false;
    }

    const spec = getBuildingSpec(type);
    this.gameState.cityBudget = +(
      this.gameState.cityBudget - (spec.cost || 0)
    ).toFixed(2);
    this.gameState.placeBuilding(type, x, y);
    return true;
  }
}
