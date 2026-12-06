export class PathfindingService {
  constructor(worldGrid, roadsConfig, baseCartSpeed) {
    this.grid = worldGrid;
    this.roadsConfig = roadsConfig;
    this.baseCartSpeed = baseCartSpeed;
  }

  /**
   * Считает минимальное время доставки (в одну сторону, в секундах)
   * от здания в (startX, startY) до ближайшего здания из списка targetBuildings.
   * Возвращает null, если пути по дорогам нет.
   */
  findFastestDeliveryTime(startX, startY, targetBuildings) {
    const startRoads = this.grid.getAdjacentRoads(startX, startY);
    if (startRoads.length === 0 || targetBuildings.length === 0) {
      return null;
    }

    // Собираем все дорожные тайлы, примыкающие к целевым зданиям (складам)
    const targetRoadKeys = new Set();
    for (const target of targetBuildings) {
      // Исключаем само здание, если оно ищет путь
      if (target.x === startX && target.y === startY) continue;
      for (const roadTile of this.grid.getAdjacentRoads(target.x, target.y)) {
        targetRoadKeys.add(`${roadTile.x},${roadTile.y}`);
      }
    }

    if (targetRoadKeys.size === 0) return null;

    // Алгоритм Дейкстры по графу дорог
    const bestTime = new Map();
    const queue = [];

    for (const road of startRoads) {
      const time = this.#getTileTravelTime(road.roadType);
      const key = `${road.x},${road.y}`;
      bestTime.set(key, time);
      queue.push({ x: road.x, y: road.y, time });
    }

    while (queue.length > 0) {
      // Берем узел с наименьшим временем пути
      queue.sort((a, b) => a.time - b.time);
      const current = queue.shift();
      const currentKey = `${current.x},${current.y}`;

      if (targetRoadKeys.has(currentKey)) {
        // Добавляем 1 шаг на заезд/разгрузку у склада
        return current.time + 1 / this.baseCartSpeed;
      }

      if (current.time > (bestTime.get(currentKey) ?? Infinity)) continue;

      for (const neighbor of this.grid.getNeighbors(current.x, current.y)) {
        if (!neighbor.roadType) continue;
        const stepTime = this.#getTileTravelTime(neighbor.roadType);
        const nextTime = current.time + stepTime;
        const nextKey = `${neighbor.x},${neighbor.y}`;

        if (nextTime < (bestTime.get(nextKey) ?? Infinity)) {
          bestTime.set(nextKey, nextTime);
          queue.push({ x: neighbor.x, y: neighbor.y, time: nextTime });
        }
      }
    }

    return null;
  }

  #getTileTravelTime(roadType) {
    const roadCfg = this.roadsConfig[roadType];
    const multiplier = roadCfg ? roadCfg.speedMultiplier : 1.0;
    const speed = this.baseCartSpeed * multiplier;
    return 1 / speed;
  }
}
