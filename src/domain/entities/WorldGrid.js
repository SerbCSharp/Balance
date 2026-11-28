export class WorldGrid {
  constructor(width = 20, height = 20) {
    this.width = width;
    this.height = height;
    this.cells = new Map();
  }

  isInside(x, y) {
    return x >= 0 && x < this.width && y >= 0 && y < this.height;
  }

  getAt(x, y) {
    return this.cells.get(`${x},${y}`) || null;
  }

  setAt(x, y, structure) {
    this.cells.set(`${x},${y}`, structure);
  }

  removeAt(x, y) {
    this.cells.delete(`${x},${y}`);
  }

  getAll() {
    return [...this.cells.values()];
  }
}
