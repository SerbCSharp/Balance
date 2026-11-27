import { getBuildingSpec } from "../config/BuildingCatalog.js";

const DIRS = [
  { dx: 0, dy: -1 },
  { dx: 1, dy: 0 },
  { dx: 0, dy: 1 },
  { dx: -1, dy: 0 },
];

export class LogisticsRules {
  // Возвращает Map<"x,y", roadDistance> для всех рынков и связанных с ними дорог
  static computeRoadNetwork(grid) {
    const distances = new Map();
    const queue = [];

    for (const b of grid.getAll()) {
      if (b.type === "MARKET") {
        const key = `${b.x},${b.y}`;
        distances.set(key, 0);
        queue.push({ x: b.x, y: b.y, dist: 0 });
      }
    }

    let head = 0;
    while (head < queue.length) {
      const curr = queue[head++];

      for (const { dx, dy } of DIRS) {
        const nx = curr.x + dx;
        const ny = curr.y + dy;
        if (!grid.isInside(nx, ny)) continue;

        const key = `${nx},${ny}`;
        if (distances.has(key)) continue;

        const neighbor = grid.getAt(nx, ny);
        if (neighbor && neighbor.type === "ROAD") {
          const nextDist = curr.dist + 1;
          distances.set(key, nextDist);
          queue.push({ x: nx, y: ny, dist: nextDist });
        }
      }
    }

    return distances;
  }

  // Оценивает подключение и стоимость логистики для клетки (x, y)
  static evaluateCellLogistics(grid, roadDistances, type, x, y) {
    const spec = getBuildingSpec(type);
    if (!spec) return { connected: false, distance: Infinity, upkeep: 0 };

    if (type === "MARKET") {
      return { connected: true, distance: 0, upkeep: spec.baseUpkeep };
    }

    if (type === "ROAD") {
      const dist = roadDistances.get(`${x},${y}`);
      const connected = dist !== undefined;
      const effDist = connected ? dist : 0;
      const upkeep = spec.baseUpkeep * (1 + effDist * 0.12);
      return { connected, distance: effDist, upkeep };
    }

    // Обычное здание: ищем минимальное расстояние среди соседних рынков/дорог
    let minNeighborDist = Infinity;
    for (const { dx, dy } of DIRS) {
      const nx = x + dx;
      const ny = y + dy;
      const d = roadDistances.get(`${nx},${ny}`);
      if (d !== undefined && d < minNeighborDist) {
        minNeighborDist = d;
      }
    }

    if (minNeighborDist === Infinity) {
      return { connected: false, distance: Infinity, upkeep: spec.baseUpkeep };
    }

    const upkeep = spec.baseUpkeep * (1 + minNeighborDist * 0.12);
    return { connected: true, distance: minNeighborDist, upkeep };
  }
}
