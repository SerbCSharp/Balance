export class WorldGrid {
  constructor(width = 32, height = 32, mapSeed = 1) {
    this.width = width;
    this.height = height;
    this.mapSeed = mapSeed;

    this.tiles = Array.from({ length: height }, (_, y) =>
      Array.from({ length: width }, (_, x) => ({
        x,
        y,
        isLand: true,
        isBeach: false,
        deposit: null,
        isForest: false,
        roadType: null,
        roadCondition: 100,
        buildingId: null,
      })),
    );

    this.generateNaturalZones(mapSeed);
  }

  #rand(seed) {
    const v = Math.sin(seed * 127.1 + 311.7) * 43758.5453123;
    return v - Math.floor(v);
  }

  #getMaxRadius() {
    return Math.min(this.width, this.height) * 0.415;
  }

  #generateIslandShape(mapSeed) {
    const cx = (this.width - 1) / 2;
    const cy = (this.height - 1) / 2;
    const maxR = this.#getMaxRadius();

    const p1 = this.#rand(mapSeed * 13 + 3) * Math.PI * 2;
    const p2 = this.#rand(mapSeed * 29 + 7) * Math.PI * 2;
    const p3 = this.#rand(mapSeed * 47 + 11) * Math.PI * 2;

    const coves = [0, 1].map((idx) => {
      const a =
        this.#rand(mapSeed * 67 + idx * 19) * Math.PI * 2 + idx * Math.PI * 0.85;
      const dist = maxR * (0.88 + this.#rand(mapSeed * 73 + idx * 23) * 0.14);
      return {
        x: cx + Math.cos(a) * dist,
        y: cy + Math.sin(a) * dist,
        r: 3.4 + this.#rand(mapSeed * 89 + idx * 31) * 1.4,
      };
    });

    for (let y = 0; y < this.height; y++) {
      for (let x = 0; x < this.width; x++) {
        const tile = this.tiles[y][x];
        if (
          x === 0 ||
          x === this.width - 1 ||
          y === 0 ||
          y === this.height - 1
        ) {
          tile.isLand = false;
          continue;
        }

        const dx = x - cx;
        const dy = y - cy;
        const dist = Math.hypot(dx, dy);
        const angle = Math.atan2(dy, dx);

        const coastRadius =
          maxR *
          (0.92 +
            0.1 * Math.sin(angle * 2 + p1) +
            0.075 * Math.cos(angle * 3 + p2) +
            0.045 * Math.sin(angle * 5 + p3));

        let isLand = dist <= coastRadius;
        for (const cove of coves) {
          if (Math.hypot(x - cove.x, y - cove.y) <= cove.r) {
            isLand = false;
          }
        }

        if (dist <= 6.5) isLand = true;
        tile.isLand = isLand;
      }
    }

    // Оставляем только связный массив суши от центра
    const startX = Math.floor(cx);
    const startY = Math.floor(cy);
    const visited = new Set([`${startX},${startY}`]);
    const queue = [{ x: startX, y: startY }];

    while (queue.length > 0) {
      const cur = queue.shift();
      for (const n of this.getNeighbors(cur.x, cur.y)) {
        const key = `${n.x},${n.y}`;
        if (!n.isLand || visited.has(key)) continue;
        visited.add(key);
        queue.push({ x: n.x, y: n.y });
      }
    }

    for (let y = 0; y < this.height; y++) {
      for (let x = 0; x < this.width; x++) {
        const tile = this.tiles[y][x];
        if (tile.isLand && !visited.has(`${x},${y}`)) {
          tile.isLand = false;
        }
      }
    }

    for (let y = 0; y < this.height; y++) {
      for (let x = 0; x < this.width; x++) {
        const tile = this.tiles[y][x];
        if (!tile.isLand) {
          tile.isBeach = false;
          continue;
        }
        tile.isBeach = this.getNeighbors(x, y).some((n) => !n.isLand);
      }
    }
  }

  generateNaturalZones(mapSeed = 1) {
    this.mapSeed = mapSeed;
    this.#generateIslandShape(mapSeed);

    const cx = this.width / 2;
    const cy = this.height / 2;
    const maxR = this.#getMaxRadius();

    for (let y = 0; y < this.height; y++) {
      for (let x = 0; x < this.width; x++) {
        const t = this.tiles[y][x];
        t.deposit = null;
        const groveWave =
          Math.sin(x * 0.35 + mapSeed * 0.7) *
            Math.cos(y * 0.35 - mapSeed * 0.4) +
          Math.sin((x + y) * 0.22 + mapSeed) * 0.6;
        t.isForest = t.isLand && !t.isBeach && groveWave > 0.25;
      }
    }

    const paintBlob = (deposit, centerX, centerY, radius) => {
      for (let y = 1; y < this.height - 1; y++) {
        for (let x = 1; x < this.width - 1; x++) {
          const t = this.tiles[y][x];
          if (!t.isLand || t.isBeach || t.deposit) continue;
          const jitter =
            (this.#rand(x * 41 + y * 83 + mapSeed * 19) - 0.5) * 0.9;
          if (Math.hypot(x - centerX, y - centerY) + jitter <= radius) {
            t.deposit = deposit;
            if (deposit !== "fertile") t.isForest = false;
          }
        }
      }
    };

    const pickInlandSpot = (idx, minDist, maxDist) => {
      let best = { x: Math.floor(cx), y: Math.floor(cy) };
      let bestScore = Infinity;

      for (let attempt = 0; attempt < 16; attempt++) {
        const angle =
          this.#rand(mapSeed * 31 + idx * 17 + attempt * 13) * Math.PI * 2 +
          idx * 1.3;
        const dist =
          minDist +
          this.#rand(mapSeed * 59 + idx * 23 + attempt * 7) *
            (maxDist - minDist);
        const x = Math.max(
          2,
          Math.min(this.width - 3, Math.round(cx + Math.cos(angle) * dist)),
        );
        const y = Math.max(
          2,
          Math.min(this.height - 3, Math.round(cy + Math.sin(angle) * dist)),
        );
        const tile = this.getTile(x, y);
        if (tile && tile.isLand && !tile.isBeach) {
          return { x, y };
        }
        if (tile && tile.isLand && dist < bestScore) {
          best = { x, y };
          bestScore = dist;
        }
      }
      return best;
    };

    for (let i = 0; i < 3; i++) {
      const p = pickInlandSpot(i + 1, maxR * 0.28, maxR * 0.68);
      paintBlob("fertile", p.x, p.y, 2.3);
    }
    for (let i = 0; i < 3; i++) {
      const p = pickInlandSpot(
        i + 10,
        maxR * 0.42,
        i === 0 ? maxR * 0.52 : maxR * 0.78,
      );
      paintBlob("iron", p.x, p.y, 1.55);
    }
    for (let i = 0; i < 2; i++) {
      const p = pickInlandSpot(i + 20, maxR * 0.54, maxR * 0.8);
      paintBlob("sulfur", p.x, p.y, 1.35);
    }
    for (let i = 0; i < 3; i++) {
      const p = pickInlandSpot(i + 30, maxR * 0.46, maxR * 0.82);
      paintBlob("coal", p.x, p.y, 1.5);
    }
  }

  getSiteMultiplier(buildingCfg, x, y) {
    const tile = this.getTile(x, y);
    if (!tile || !buildingCfg) return 1.0;

    if (buildingCfg.preferDeposit) {
      return tile.deposit === buildingCfg.preferDeposit
        ? (buildingCfg.depositBonus ?? 1.35)
        : (buildingCfg.offDepositFactor ?? 0.7);
    }
    if (buildingCfg.preferForest) {
      return tile.isForest
        ? (buildingCfg.forestBonus ?? 1.3)
        : (buildingCfg.offForestFactor ?? 0.65);
    }
    return 1.0;
  }

  isInside(x, y) {
    return x >= 0 && x < this.width && y >= 0 && y < this.height;
  }

  getTile(x, y) {
    return this.isInside(x, y) ? this.tiles[y][x] : null;
  }

  isTileEmpty(x, y) {
    const tile = this.getTile(x, y);
    return (
      tile !== null &&
      tile.isLand &&
      tile.roadType === null &&
      tile.buildingId === null
    );
  }

  placeRoad(x, y, roadType) {
    if (!this.isTileEmpty(x, y)) return false;
    this.tiles[y][x].roadType = roadType;
    this.tiles[y][x].roadCondition = 100;
    return true;
  }

  removeRoad(x, y) {
    const tile = this.getTile(x, y);
    if (!tile || !tile.roadType) return null;
    const removed = tile.roadType;
    tile.roadType = null;
    tile.roadCondition = 100;
    return removed;
  }

  placeBuilding(x, y, buildingId) {
    if (!this.isTileEmpty(x, y)) return false;
    this.tiles[y][x].buildingId = buildingId;
    return true;
  }

  removeBuilding(x, y) {
    const tile = this.getTile(x, y);
    if (!tile || !tile.buildingId) return null;
    const removed = tile.buildingId;
    tile.buildingId = null;
    return removed;
  }

  getNeighbors(x, y) {
    const dirs = [
      { dx: 0, dy: -1 },
      { dx: 1, dy: 0 },
      { dx: 0, dy: 1 },
      { dx: -1, dy: 0 },
    ];
    const result = [];
    for (const { dx, dy } of dirs) {
      const tile = this.getTile(x + dx, y + dy);
      if (tile) result.push(tile);
    }
    return result;
  }

  getAdjacentRoads(x, y) {
    return this.getNeighbors(x, y).filter((tile) => tile.roadType !== null);
  }

  hasRoadAccess(x, y) {
    return this.getAdjacentRoads(x, y).length > 0;
  }
}
