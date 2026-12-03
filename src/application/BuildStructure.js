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
    if (spec?.buildCost) {
      this.gameState.consumeResources(spec.buildCost);
    }

    this.gameState.placeBuilding(type, x, y);
    return true;
  }
}
