class MinHeap {
  constructor() {
    this.nodes = [];
    this.times = [];
  }

  get size() {
    return this.nodes.length;
  }

  push(nodeIdx, time) {
    const idx = this.nodes.length;
    this.nodes.push(nodeIdx);
    this.times.push(time);
    this.#bubbleUp(idx);
  }

  pop() {
    const topNode = this.nodes[0];
    const topTime = this.times[0];
    const lastNode = this.nodes.pop();
    const lastTime = this.times.pop();

    if (this.nodes.length > 0) {
      this.nodes[0] = lastNode;
      this.times[0] = lastTime;
      this.#sinkDown(0);
    }

    return { idx: topNode, time: topTime };
  }

  #bubbleUp(idx) {
    const node = this.nodes[idx];
    const time = this.times[idx];

    while (idx > 0) {
      const parentIdx = (idx - 1) >> 1;
      if (this.times[parentIdx] <= time) break;

      this.nodes[idx] = this.nodes[parentIdx];
      this.times[idx] = this.times[parentIdx];
      idx = parentIdx;
    }

    this.nodes[idx] = node;
    this.times[idx] = time;
  }

  #sinkDown(idx) {
    const len = this.nodes.length;
    const node = this.nodes[idx];
    const time = this.times[idx];

    while (true) {
      const leftIdx = (idx << 1) + 1;
      const rightIdx = leftIdx + 1;
      let smallestIdx = idx;
      let smallestTime = time;

      if (leftIdx < len && this.times[leftIdx] < smallestTime) {
        smallestIdx = leftIdx;
        smallestTime = this.times[leftIdx];
      }
      if (rightIdx < len && this.times[rightIdx] < smallestTime) {
        smallestIdx = rightIdx;
        smallestTime = this.times[rightIdx];
      }
      if (smallestIdx === idx) break;

      this.nodes[idx] = this.nodes[smallestIdx];
      this.times[idx] = smallestTime;
      idx = smallestIdx;
    }

    this.nodes[idx] = node;
    this.times[idx] = time;
  }
}

export class PathfindingService {
  constructor(worldGrid, roadsConfig, baseCartSpeed, minConditionSpeedFactor) {
    this.grid = worldGrid;
    this.roadsConfig = roadsConfig;
    this.baseCartSpeed = baseCartSpeed;
    this.minConditionSpeedFactor = minConditionSpeedFactor;
  }

  /**
   * Строит единое поле расстояний от всех складов сразу за один проход Дейкстры.
   * Возвращает объект с таблицами времени и предков для мгновенного запроса маршрута любого здания.
   */
  buildWarehouseField(warehouses, cartSpeedMultiplier = 1.0) {
    const width = this.grid.width;
    const height = this.grid.height;
    const totalTiles = width * height;

    const bestTime = new Float64Array(totalTiles);
    bestTime.fill(Infinity);
    const prev = new Int32Array(totalTiles);
    prev.fill(-1);
    const warehouseIdx = new Int32Array(totalTiles);
    warehouseIdx.fill(-1);

    if (!warehouses || warehouses.length === 0) {
      return { width, bestTime, prev, warehouseIdx, warehouses: [] };
    }

    const heap = new MinHeap();
    const exitStepTime = 1 / (this.baseCartSpeed * cartSpeedMultiplier);

    for (let wIdx = 0; wIdx < warehouses.length; wIdx++) {
      const w = warehouses[wIdx];
      for (const road of this.grid.getAdjacentRoads(w.x, w.y)) {
        const idx = road.y * width + road.x;
        // Время последнего шага от склада на примыкающую дорожную плитку
        if (exitStepTime < bestTime[idx]) {
          bestTime[idx] = exitStepTime;
          prev[idx] = -1;
          warehouseIdx[idx] = wIdx;
          heap.push(idx, exitStepTime);
        }
      }
    }

    const dirs = [
      [0, -1],
,
 ,
      [-1, 0],
    ];

    while (heap.size > 0) {
      const { idx: currentIdx, time: currentTime } = heap.pop();
      if (currentTime > bestTime[currentIdx]) continue;

      const cx = currentIdx % width;
      const cy = (currentIdx - cx) / width;
      const currentTile = this.grid.tiles[cy][cx];
      // При движении от склада к зданию тележка входит на currentTile со стороны nextTile
      const stepIntoCurrent = this.#getTileTravelTime(
        currentTile,
        cartSpeedMultiplier,
      );
      const nextTime = currentTime + stepIntoCurrent;
      const wIdx = warehouseIdx[currentIdx];

      for (let d = 0; d < 4; d++) {
        const nx = cx + dirs[d][0];
        const ny = cy + dirs[d][1];
        if (nx < 0 || nx >= width || ny < 0 || ny >= height) continue;

        const neighbor = this.grid.tiles[ny][nx];
        if (!neighbor.roadType) continue;

        const nextIdx = ny * width + nx;
        if (nextTime < bestTime[nextIdx]) {
          bestTime[nextIdx] = nextTime;
          prev[nextIdx] = currentIdx;
          warehouseIdx[nextIdx] = wIdx;
          heap.push(nextIdx, nextTime);
        }
      }
    }

    return { width, bestTime, prev, warehouseIdx, warehouses };
  }

  /**
   * Извлекает готовый маршрут от (startX, startY) до ближайшего доступного склада
   * по предвычисленному полю расстояний за O(длина пути).
   */
  resolveRouteFromField(field, startX, startY, allowedWarehousesSet = null) {
    const startRoads = this.grid.getAdjacentRoads(startX, startY);
    if (startRoads.length === 0 || !field || field.warehouses.length === 0) {
      return null;
    }

    let bestStartIdx = -1;
    let minTotalTime = Infinity;

    for (const road of startRoads) {
      const idx = road.y * field.width + road.x;
      const timeFromRoad = field.bestTime[idx];
      if (timeFromRoad === Infinity) continue;

      const wIdx = field.warehouseIdx[idx];
      const warehouse = field.warehouses[wIdx];
      if (!warehouse) continue;
      if (warehouse.x === startX && warehouse.y === startY) continue;
      if (allowedWarehousesSet && !allowedWarehousesSet.has(warehouse)) {
        continue;
      }

      if (timeFromRoad < minTotalTime) {
        minTotalTime = timeFromRoad;
        bestStartIdx = idx;
      }
    }

    if (bestStartIdx === -1) return null;

    const path = [];
    let cursor = bestStartIdx;
    while (cursor !== -1) {
      const px = cursor % field.width;
      const py = (cursor - px) / field.width;
      path.push({ x: px, y: py });
      cursor = field.prev[cursor];
    }

    return {
      time: minTotalTime,
      path,
    };
  }

  findFastestDeliveryRoute(
    startX,
    startY,
    targetBuildings,
    cartSpeedMultiplier = 1.0,
  ) {
    const field = this.buildWarehouseField(
      targetBuildings,
      cartSpeedMultiplier,
    );
    return this.resolveRouteFromField(field, startX, startY);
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

