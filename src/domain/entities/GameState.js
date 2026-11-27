export class GameState {
  constructor({ grid, money = 1000 }) {
    this.grid = grid;
    this.money = money;
    this.selectedBuildingType = null;
    this.hoveredCell = null;
    this.nextId = 2;
  }

  selectBuildingType(type) {
    this.selectedBuildingType =
      this.selectedBuildingType === type ? null : type;
  }

  setHoveredCell(cell) {
    this.hoveredCell = cell;
  }
}
