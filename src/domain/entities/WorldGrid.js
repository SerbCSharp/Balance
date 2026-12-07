export class WorldGrid {
  constructor(width = 32, height = 32) {
    this.width = width;
    this.height = height;

    this.tiles = Array.from({ length: height }, (_, y) =>
      Array.from({ length: width }, (_, x) => {
        const isBeach =
          x === 0 || x === width - 1 || y === 0 || y === height - 1;

        return {
          x,
          y,
          isLand: true,
          isBeach,
          roadType: null,
          roadCondition: 100, // Прочность дорожного полотна (0..100%)
          buildingId: null,
        };
      }),
    );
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
