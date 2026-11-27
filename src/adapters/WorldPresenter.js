import {
  BUILDING_CATALOG,
  getBuildingSpec,
} from "../domain/config/BuildingCatalog.js";
import { PlacementRules } from "../domain/rules/PlacementRules.js";
import { LogisticsRules } from "../domain/rules/LogisticsRules.js";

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
    const { grid, selectedBuildingType, hoveredCell, stock, stats } = gameState;
    const roadDistances = LogisticsRules.computeRoadNetwork(grid);

    let ghost = null;
    if (selectedBuildingType && hoveredCell) {
      const pos = this.toWorld(
        hoveredCell.x,
        hoveredCell.y,
        grid.width,
        grid.height,
      );
      const logi = LogisticsRules.evaluateCellLogistics(
        grid,
        roadDistances,
        selectedBuildingType,
        hoveredCell.x,
        hoveredCell.y,
      );
      ghost = {
        type: selectedBuildingType,
        canBuild: PlacementRules.canBuild(
          gameState,
          selectedBuildingType,
          hoveredCell.x,
          hoveredCell.y,
        ),
        connected: logi.connected,
        upkeep: logi.upkeep.toFixed(1),
        worldPos: { x: pos.x, y: 0, z: pos.z },
      };
    }

    return {
      money: Math.floor(gameState.money),
      stats: {
        gross: stats.grossIncomePerSec.toFixed(1),
        upkeep: stats.upkeepPerSec.toFixed(1),
        net: stats.netIncomePerSec.toFixed(1),
        isPositive: stats.netIncomePerSec >= 0,
      },
      stock: {
        grain: Math.floor(stock.grain),
        flour: Math.floor(stock.flour),
        bread: Math.floor(stock.bread),
      },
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
        const logi = LogisticsRules.evaluateCellLogistics(
          grid,
          roadDistances,
          b.type,
          b.x,
          b.y,
        );
        return {
          id: b.id,
          type: b.type,
          color: spec ? spec.color : 0xffffff,
          connected: logi.connected,
          worldPos: { x: pos.x, y: 0, z: pos.z },
        };
      }),
    };
  }
}

