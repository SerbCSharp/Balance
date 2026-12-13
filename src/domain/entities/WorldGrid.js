import { generateIslandZones } from "../services/islandGenerator.js";

export class WorldGrid {
  constructor(width = 32, height = 32, mapSeed = 1) {
    this.width = width;
    this.height = height;
    this.mapSeed = mapSeed;
    this.roadVersion = 0;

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
    generateIslandZones(this, mapSeed);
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
    this.roadVersion++;
    return true;
  }

  upgradeRoad(x, y, roadType) {
    const tile = this.getTile(x, y);
    if (!tile || !tile.roadType || tile.buildingId !== null) return false;
    tile.roadType = roadType;
    tile.roadCondition = 100;
    this.roadVersion++;
    return true;
  }

  removeRoad(x, y) {
    const tile = this.getTile(x, y);
    if (!tile || !tile.roadType) return null;
    const removed = tile.roadType;
    tile.roadType = null;
    tile.roadCondition = 100;
    this.roadVersion++;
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
