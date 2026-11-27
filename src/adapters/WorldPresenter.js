import {
  BUILDING_CATALOG,
  getBuildingSpec,
} from "../domain/config/BuildingCatalog.js";
import { PlacementRules } from "../domain/rules/PlacementRules.js";

export class WorldPresenter {
  constructor(cellSize = 2) {
    this.cellSize = cellSize;
  }

  toWorld(x, y, width, height) {
    return {
      x: (x - (width - 1) / 2) * this.cellSize,
      z: (y - (height - 1) / 2) * this.cellSize,
    };
  }

  present(gameState) {
    const { grid, selectedBuildingType, hoveredCell } = gameState;

    let ghost = null;
    if (selectedBuildingType && hoveredCell) {
      const pos = this.toWorld(
        hoveredCell.x,
        hoveredCell.y,
        grid.width,
        grid.height,
      );
      ghost = {
        type: selectedBuildingType,
        canBuild: PlacementRules.canBuild(
          gameState,
          selectedBuildingType,
          hoveredCell.x,
          hoveredCell.y,
        ),
        worldPos: { x: pos.x, y: 0, z: pos.z },
      };
    }

    return {
      money: Math.floor(gameState.money),
      selectedBuildingType,
      ghost,
      catalog: BUILDING_CATALOG.map((item) => ({
        ...item,
        canAfford: gameState.money >= item.cost,
        isSelected: selectedBuildingType === item.type,
      })),
      grid: {
        width: grid.width,
        height: grid.height,
        cellSize: this.cellSize,
      },
      buildings: grid.getAll().map((b) => {
        const spec = getBuildingSpec(b.type);
        const pos = this.toWorld(b.x, b.y, grid.width, grid.height);
        return {
          id: b.id,
          type: b.type,
          color: spec ? spec.color : 0xffffff,
          worldPos: { x: pos.x, y: 0, z: pos.z },
        };
      }),
    };
  }
}
