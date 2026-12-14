const ROAD_TIERS = ["dirt_road", "cobblestone_road", "asphalt_road"];

export function checkRoadPlacement(
  grid,
  roadsConfig,
  unlockedRoads,
  roadType,
  x,
  y,
) {
  if (!unlockedRoads.has(roadType)) {
    return { ok: false, error: "Этот тип дороги еще не изучен" };
  }
  const roadCfg = roadsConfig[roadType];
  if (!roadCfg) {
    return { ok: false, error: "Неизвестный тип дороги" };
  }

  const tile = grid.getTile(x, y);
  if (!tile || !tile.isLand || tile.buildingId !== null) {
    return { ok: false, error: "Клетка уже занята" };
  }

  const currentRank = tile.roadType ? ROAD_TIERS.indexOf(tile.roadType) : -1;
  const targetRank = ROAD_TIERS.indexOf(roadType);
  const isUpgrade = tile.roadType !== null && targetRank > currentRank;

  if (tile.roadType !== null && !isUpgrade) {
    return {
      ok: false,
      error:
        tile.roadType === roadType
          ? "Здесь уже проложена такая дорога"
          : "Клетка уже занята",
    };
  }

  return { ok: true, isUpgrade, roadCfg };
}
