export class PathfindingService {
  constructor(worldGrid, roadsConfig, baseCartSpeed, minConditionSpeedFactor) {
    this.grid = worldGrid;
    this.roadsConfig = roadsConfig;
    this.baseCartSpeed = baseCartSpeed;
    this.minConditionSpeedFactor = minConditionSpeedFactor;
  }

  findFastestDeliveryRoute(
    startX,
    startY,
    targetBuildings,
    cartSpeedMultiplier = 1.0,
  ) {
    const startRoads = this.grid.getAdjacentRoads(startX, startY);
    if (startRoads.length === 0 || targetBuildings.length === 0) {
      return null;
    }

    const targetRoadKeys = new Set();
    for (const target of targetBuildings) {
      if (target.x === startX && target.y === startY) continue;
      for (const roadTile of this.grid.getAdjacentRoads(target.x, target.y)) {
        targetRoadKeys.add(`${roadTile.x},${roadTile.y}`);
      }
    }

    if (targetRoadKeys.size === 0) return null;

    const bestTime = new Map();
    const prev = new Map();
    const coords = new Map();
    const queue = [];

    for (const road of startRoads) {
      const time = this.#getTileTravelTime(road, cartSpeedMultiplier);
      const key = `${road.x},${road.y}`;
      bestTime.set(key, time);
      coords.set(key, { x: road.x, y: road.y });
      queue.push({ x: road.x, y: road.y, time });
    }

    while (queue.length > 0) {
      queue.sort((a, b) => a.time - b.time);
      const current = queue.shift();
      const currentKey = `${current.x},${current.y}`;

      if (targetRoadKeys.has(currentKey)) {
        const path = [];
        let cursor = currentKey;
        while (cursor) {
          path.push(coords.get(cursor));
          cursor = prev.get(cursor);
        }
        path.reverse();

        return {
          time: current.time + 1 / (this.baseCartSpeed * cartSpeedMultiplier),
          path,
        };
      }

      if (current.time > (bestTime.get(currentKey) ?? Infinity)) continue;

      for (const neighbor of this.grid.getNeighbors(current.x, current.y)) {
        if (!neighbor.roadType) continue;
        const stepTime = this.#getTileTravelTime(neighbor, cartSpeedMultiplier);
        const nextTime = current.time + stepTime;
        const nextKey = `${neighbor.x},${neighbor.y}`;

        if (nextTime < (bestTime.get(nextKey) ?? Infinity)) {
          bestTime.set(nextKey, nextTime);
          prev.set(nextKey, currentKey);
          coords.set(nextKey, { x: neighbor.x, y: neighbor.y });
          queue.push({ x: neighbor.x, y: neighbor.y, time: nextTime });
        }
      }
    }

    return null;
  }

  findFastestDeliveryTime(
    startX,
    startY,
    targetBuildings,
    cartSpeedMultiplier = 1.0,
  ) {
    return (
      this.findFastestDeliveryRoute(
        startX,
        startY,
        targetBuildings,
        cartSpeedMultiplier,
      )?.time ?? null
    );
  }

  #getTileTravelTime(roadTile, cartSpeedMultiplier = 1.0) {
    const roadCfg = this.roadsConfig[roadTile.roadType];
    const baseMultiplier = roadCfg ? roadCfg.speedMultiplier : 1.0;
    const minFactor = this.minConditionSpeedFactor;
    const conditionFactor =
      minFactor + (1 - minFactor) * ((roadTile.roadCondition ?? 100) / 100);
    const speed =
      this.baseCartSpeed *
      cartSpeedMultiplier *
      baseMultiplier *
      conditionFactor;
    return 1 / speed;
  }
}
