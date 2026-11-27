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
    this.gameState.money -= spec.cost;

    const id = `${type.toLowerCase()}_${this.gameState.nextId++}`;
    this.gameState.grid.setAt(x, y, {
      id,
      type,
      x,
      y,
    });

    return true;
  }
}
