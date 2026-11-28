const DIRS = [
  { dx: 0, dy: -1 },
  { dx: 1, dy: 0 },
  { dx: 0, dy: 1 },
  { dx: -1, dy: 0 },
];

export class RoadPathfinder {
  static getAdjacentRoads(grid, building) {
    const roads = [];
    for (const { dx, dy } of DIRS) {
      const nx = building.x + dx;
      const ny = building.y + dy;
      if (!grid.isInside(nx, ny)) continue;
      const cell = grid.getAt(nx, ny);
      if (cell && (cell.type === "ROAD" || cell.type === "MARKET")) {
        roads.push({ x: nx, y: ny });
      }
    }
    return roads;
  }

  static findPath(grid, startBuilding, targetBuilding) {
    const starts = this.getAdjacentRoads(grid, startBuilding);
    const goals = new Set(
      this.getAdjacentRoads(grid, targetBuilding).map((p) => `${p.x},${p.y}`),
    );
    if (starts.length === 0 || goals.size === 0) return null;

    const queue = [];
    const parent = new Map();

    for (const s of starts) {
      const key = `${s.x},${s.y}`;
      parent.set(key, null);
      queue.push(s);
    }

    let head = 0;
    let foundKey = null;

    while (head < queue.length) {
      const curr = queue[head++];
      const currKey = `${curr.x},${curr.y}`;

      if (goals.has(currKey)) {
        foundKey = currKey;
        break;
      }

      for (const { dx, dy } of DIRS) {
        const nx = curr.x + dx;
        const ny = curr.y + dy;
        if (!grid.isInside(nx, ny)) continue;

        const nextKey = `${nx},${ny}`;
        if (parent.has(nextKey)) continue;

        const cell = grid.getAt(nx, ny);
        if (cell && (cell.type === "ROAD" || cell.type === "MARKET")) {
          parent.set(nextKey, currKey);
          queue.push({ x: nx, y: ny });
        }
      }
    }

    if (!foundKey) return null;

    const roadPath = [];
    let step = foundKey;
    while (step) {
      const [px, py] = step.split(",").map(Number);
      roadPath.push({ x: px, y: py });
      step = parent.get(step);
    }
    roadPath.reverse();

    return [
      { x: startBuilding.x, y: startBuilding.y },
      ...roadPath,
      { x: targetBuilding.x, y: targetBuilding.y },
    ];
  }
}
