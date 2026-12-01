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

  static buildRoadNetwork(grid, startBuilding) {
    const starts = this.getAdjacentRoads(grid, startBuilding);
    if (starts.length === 0) return null;

    const queue = [];
    const parent = new Map();
    const distance = new Map();

    for (const s of starts) {
      const key = `${s.x},${s.y}`;
      parent.set(key, null);
      distance.set(key, 1);
      queue.push(s);
    }

    let head = 0;
    while (head < queue.length) {
      const curr = queue[head++];
      const currKey = `${curr.x},${curr.y}`;
      const nextDist = distance.get(currKey) + 1;

      for (const { dx, dy } of DIRS) {
        const nx = curr.x + dx;
        const ny = curr.y + dy;
        if (!grid.isInside(nx, ny)) continue;

        const nextKey = `${nx},${ny}`;
        if (parent.has(nextKey)) continue;

        const cell = grid.getAt(nx, ny);
        if (cell && (cell.type === "ROAD" || cell.type === "MARKET")) {
          parent.set(nextKey, currKey);
          distance.set(nextKey, nextDist);
          queue.push({ x: nx, y: ny });
        }
      }
    }

    const findBestGoalKey = (targetBuilding) => {
      const adj = this.getAdjacentRoads(grid, targetBuilding);
      let bestKey = null;
      let minDist = Infinity;

      for (const p of adj) {
        const key = `${p.x},${p.y}`;
        const d = distance.get(key);
        if (d !== undefined && d < minDist) {
          minDist = d;
          bestKey = key;
        }
      }
      return bestKey ? { key: bestKey, dist: minDist + 1 } : null;
    };

    return {
      getDistanceTo(targetBuilding) {
        const goal = findBestGoalKey(targetBuilding);
        return goal ? goal.dist : Infinity;
      },

      getPathTo(targetBuilding) {
        const goal = findBestGoalKey(targetBuilding);
        if (!goal) return null;

        const roadPath = [];
        let step = goal.key;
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
      },
    };
  }

  static findPath(grid, startBuilding, targetBuilding) {
    const network = this.buildRoadNetwork(grid, startBuilding);
    return network ? network.getPathTo(targetBuilding) : null;
  }
}
