import { t } from "../../infrastructure/i18n.js";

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
    return { ok: false, error: t("errRoadLocked") };
  }
  const roadCfg = roadsConfig[roadType];
  if (!roadCfg) {
    return { ok: false, error: t("errUnknownRoad") };
  }

  const tile = grid.getTile(x, y);
  if (!tile || !tile.isLand || tile.buildingId !== null) {
    return { ok: false, error: t("errTileOccupied") };
  }

  const currentRank = tile.roadType ? ROAD_TIERS.indexOf(tile.roadType) : -1;
  const targetRank = ROAD_TIERS.indexOf(roadType);
  const isUpgrade = tile.roadType !== null && targetRank > currentRank;

  if (tile.roadType !== null && !isUpgrade) {
    return {
      ok: false,
      error:
        tile.roadType === roadType ? t("errRoadExists") : t("errTileOccupied"),
    };
  }

  return { ok: true, isUpgrade, roadCfg };
}
