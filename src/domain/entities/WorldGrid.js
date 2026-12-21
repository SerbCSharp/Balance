import { generateIslandZones } from "../services/islandGenerator.js";

export class WorldGrid {
  constructor(width = 32, height = 32, mapSeed = 1) {
    this.width = width;
    this.height = height;
    this.mapSeed = mapSeed;
    this.roadVersion = 0;
    this.roadTiles = new Set();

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

  generateNaturalZones(mapSeed = 1) {
    this.mapSeed = mapSeed;
    this.roadTiles.clear();
    generateIslandZones(this, mapSeed);
  }

  rebuildRoadIndex() {
    this.roadTiles.clear();
    for (let y = 0; y < this.height; y++) {
      for (let x = 0; x < this.width; x++) {
        const tile = this.tiles[y][x];
        if (tile.roadType) {
          this.roadTiles.add(tile);
        }
      }
    }
  }

  getFootprintTiles(x, y, footprint = 1) {
    const r = Math.floor(Math.max(1, footprint) / 2);
    const list = Array.of();
    for (let dy = -r; dy <= r; dy++) {
      for (let dx = -r; dx <= r; dx++) {
        list.push({ x: x + dx, y: y + dy });
      }
    }
    return list;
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

  isFootprintEmpty(x, y, footprint = 1) {
    return this.getFootprintTiles(x, y, footprint).every((pt) =>
      this.isTileEmpty(pt.x, pt.y),
    );
  }

  placeRoad(x, y, roadType) {
    if (!this.isTileEmpty(x, y)) return false;
    const tile = this.tiles[y][x];
    tile.roadType = roadType;
    tile.roadCondition = 100;
    this.roadTiles.add(tile);
    this.roadVersion++;
    return true;
  }

  upgradeRoad(x, y, roadType) {
    const tile = this.getTile(x, y);
    if (!tile || !tile.roadType || tile.buildingId !== null) return false;
    tile.roadType = roadType;
    tile.roadCondition = 100;
    this.roadTiles.add(tile);
    this.roadVersion++;
    return true;
  }

  removeRoad(x, y) {
    const tile = this.getTile(x, y);
    if (!tile || !tile.roadType) return null;
    const removed = tile.roadType;
    tile.roadType = null;
    tile.roadCondition = 100;
    this.roadTiles.delete(tile);
    this.roadVersion++;
    return removed;
  }

  placeBuilding(x, y, buildingId, footprint = 1) {
    if (!this.isFootprintEmpty(x, y, footprint)) return false;
    for (const pt of this.getFootprintTiles(x, y, footprint)) {
      this.tiles[pt.y][pt.x].buildingId = buildingId;
    }
    return true;
  }

  removeBuilding(x, y, footprint = 1) {
    const tile = this.getTile(x, y);
    if (!tile || !tile.buildingId) return null;
    const removed = tile.buildingId;
    for (const pt of this.getFootprintTiles(x, y, footprint)) {
      const t = this.getTile(pt.x, pt.y);
      if (t && t.buildingId === removed) {
        t.buildingId = null;
      }
    }
    return removed;
  }

  getNeighbors(x, y) {
    const dirs = Array.of(
      { dx: 0, dy: -1 },
      { dx: 1, dy: 0 },
      { dx: 0, dy: 1 },
      { dx: -1, dy: 0 },
    );
    const result = Array.of();
    for (const { dx, dy } of dirs) {
      const tile = this.getTile(x + dx, y + dy);
      if (tile) result.push(tile);
    }
    return result;
  }

  getAdjacentRoads(x, y, footprint = 1) {
    const seen = new Set();
    const roads = Array.of();
    for (const pt of this.getFootprintTiles(x, y, footprint)) {
      for (const n of this.getNeighbors(pt.x, pt.y)) {
        if (n.roadType !== null) {
          const key = `${n.x},${n.y}`;
          if (!seen.has(key)) {
            seen.add(key);
            roads.push(n);
          }
        }
      }
    }
    return roads;
  }

  hasRoadAccess(x, y, footprint = 1) {
    return this.getAdjacentRoads(x, y, footprint).length > 0;
  }
}
