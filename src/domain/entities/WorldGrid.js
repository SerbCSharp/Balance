export class WorldGrid {
  constructor(width = 32, height = 32, mapSeed = 1) {
    this.width = width;
    this.height = height;
    this.mapSeed = mapSeed;

    this.tiles = Array.from({ length: height }, (_, y) =>
      Array.from({ length: width }, (_, x) => {
        const isBeach =
          x === 0 || x === width - 1 || y === 0 || y === height - 1;

        return {
          x,
          y,
          isLand: true,
          isBeach,
          deposit: null,
          isForest: false,
          roadType: null,
          roadCondition: 100,
          buildingId: null,
        };
      }),
    );

    this.generateNaturalZones(mapSeed);
  }

  #rand(seed) {
    const v = Math.sin(seed * 127.1 + 311.7) * 43758.5453123;
    return v - Math.floor(v);
  }

  generateNaturalZones(mapSeed = 1) {
    this.mapSeed = mapSeed;
    const cx = this.width / 2;
    const cy = this.height / 2;

    for (let y = 0; y < this.height; y++) {
      for (let x = 0; x < this.width; x++) {
        const t = this.tiles[y][x];
        t.deposit = null;
        const groveWave =
          Math.sin(x * 0.35 + mapSeed * 0.7) *
            Math.cos(y * 0.35 - mapSeed * 0.4) +
          Math.sin((x + y) * 0.22 + mapSeed) * 0.6;
        t.isForest = !t.isBeach && groveWave > 0.25;
      }
    }

    const paintBlob = (deposit, centerX, centerY, radius) => {
      for (let y = 1; y < this.height - 1; y++) {
        for (let x = 1; x < this.width - 1; x++) {
          const t = this.tiles[y][x];
          if (t.isBeach || t.deposit) continue;
          const jitter =
            (this.#rand(x * 41 + y * 83 + mapSeed * 19) - 0.5) * 0.9;
          if (Math.hypot(x - centerX, y - centerY) + jitter <= radius) {
            t.deposit = deposit;
            if (deposit !== "fertile") t.isForest = false;
          }
        }
      }
    };

    const pickSpot = (idx, minDist, maxDist) => {
      const angle =
        this.#rand(mapSeed * 31 + idx * 17) * Math.PI * 2 + idx * 1.3;
      const dist =
        minDist + this.#rand(mapSeed * 59 + idx * 23) * (maxDist - minDist);
      return {
        x: Math.max(
          2,
          Math.min(this.width - 3, Math.round(cx + Math.cos(angle) * dist)),
        ),
        y: Math.max(
          2,
          Math.min(this.height - 3, Math.round(cy + Math.sin(angle) * dist)),
        ),
      };
    };

    for (let i = 0; i < 3; i++) {
      const p = pickSpot(i + 1, 4.5, 9.5);
      paintBlob("fertile", p.x, p.y, 2.3);
    }
    for (let i = 0; i < 3; i++) {
      const p = pickSpot(i + 10, 7.5, i === 0 ? 9.0 : 12.5);
      paintBlob("iron", p.x, p.y, 1.55);
    }
    for (let i = 0; i < 2; i++) {
      const p = pickSpot(i + 20, 9.0, 13.0);
      paintBlob("sulfur", p.x, p.y, 1.35);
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
