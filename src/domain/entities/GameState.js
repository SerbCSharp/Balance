export class GameState {
  constructor({ grid, money = 1000 }) {
    this.grid = grid;
    this.money = money;
    this.selectedBuildingType = null;
    this.hoveredCell = null;
    this.nextId = 2;

    this.stock = {
      grain: 0,
      flour: 0,
      bread: 0,
    };

    this.stats = {
      grossIncomePerSec: 0,
      upkeepPerSec: 0,
      netIncomePerSec: 0,
    };
  }

  selectBuildingType(type) {
    this.selectedBuildingType =
      this.selectedBuildingType === type ? null : type;
  }

  setHoveredCell(cell) {
    this.hoveredCell = cell;
  }
}

