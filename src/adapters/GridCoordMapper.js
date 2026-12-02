export class GridCoordMapper {
  constructor(width, height, cellSize = 2) {
    this.width = width;
    this.height = height;
    this.cellSize = cellSize;
  }

  toWorld(x, y) {
    return {
      x: (x - (this.width - 1) / 2) * this.cellSize,
      z: (y - (this.height - 1) / 2) * this.cellSize,
    };
  }

  toGrid(worldX, worldZ) {
    const x = Math.round(worldX / this.cellSize + (this.width - 1) / 2);
    const y = Math.round(worldZ / this.cellSize + (this.height - 1) / 2);

    if (x < 0 || x >= this.width || y < 0 || y >= this.height) {
      return null;
    }

    return { x, y };
  }
}
