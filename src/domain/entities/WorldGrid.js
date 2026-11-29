export class WorldGrid {
  constructor(width = 30, height = 30) {
    this.width = width;
    this.height = height;
    this.cells = new Map();
    this.deposits = new Map(); // "x,y" -> "CLAY" | "IRON"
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

  getDepositAt(x, y) {
    return this.deposits.get(`${x},${y}`) || null;
  }

  setDepositAt(x, y, type) {
    this.deposits.set(`${x},${y}`, type);
  }

  getAllDeposits() {
    const list = [];
    for (const [key, type] of this.deposits.entries()) {
      const [x, y] = key.split(",").map(Number);
      list.push({ x, y, type });
    }
    return list;
  }

  generateDeposits() {
    const patches = [
      // 3 жилы глины (по 3-4 клетки)
      { type: "CLAY", cells: [[4, 5], [5, 5], [4, 6], [5, 6]] },
      { type: "CLAY", cells: [[23, 6], [24, 6], [24, 7]] },
      { type: "CLAY", cells: [[6, 24], [7, 24], [7, 25]] },
      // 3 жилы железной руды
      { type: "IRON", cells: [[24, 23], [25, 23], [24, 24], [25, 24]] },
      { type: "IRON", cells: [[5, 14], [5, 15], [6, 15]] },
      { type: "IRON", cells: [[15, 4], [16, 4], [16, 5]] },
    ];

    for (const patch of patches) {
      for (const [x, y] of patch.cells) {
        if (this.isInside(x, y)) {
          this.setDepositAt(x, y, patch.type);
        }
      }
    }
  }
}
