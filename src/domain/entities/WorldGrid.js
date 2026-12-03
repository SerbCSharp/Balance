export class WorldGrid {
  constructor(width = 30, height = 30) {
    this.width = width;
    this.height = height;
    this.cells = new Map();
    this.deposits = new Map(); // "x,y" -> "CLAY" | "IRON" | "COAL"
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
      // 3 жилы глины
      {
        type: "CLAY",
        cells: [
          { x: 4, y: 5 },
          { x: 5, y: 5 },
          { x: 4, y: 6 },
          { x: 5, y: 6 },
        ],
      },
      {
        type: "CLAY",
        cells: [
          { x: 23, y: 6 },
          { x: 24, y: 6 },
          { x: 24, y: 7 },
        ],
      },
      {
        type: "CLAY",
        cells: [
          { x: 6, y: 24 },
          { x: 7, y: 24 },
          { x: 7, y: 25 },
        ],
      },
      // 3 жилы железной руды
      {
        type: "IRON",
        cells: [
          { x: 24, y: 23 },
          { x: 25, y: 23 },
          { x: 24, y: 24 },
          { x: 25, y: 24 },
        ],
      },
      {
        type: "IRON",
        cells: [
          { x: 5, y: 14 },
          { x: 5, y: 15 },
          { x: 6, y: 15 },
        ],
      },
      {
        type: "IRON",
        cells: [
          { x: 15, y: 4 },
          { x: 16, y: 4 },
          { x: 16, y: 5 },
        ],
      },
      // 3 пласта каменного угля
      {
        type: "COAL",
        cells: [
          { x: 24, y: 14 },
          { x: 25, y: 14 },
          { x: 25, y: 15 },
        ],
      },
      {
        type: "COAL",
        cells: [
          { x: 14, y: 24 },
          { x: 15, y: 24 },
          { x: 15, y: 25 },
        ],
      },
      {
        type: "COAL",
        cells: [
          { x: 9, y: 6 },
          { x: 10, y: 6 },
          { x: 9, y: 7 },
        ],
      },
    ];

    for (const patch of patches) {
      for (const { x, y } of patch.cells) {
        if (this.isInside(x, y)) {
          this.setDepositAt(x, y, patch.type);
        }
      }
    }
  }
}
