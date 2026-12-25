import { isProductionConfig, resolveBuildingInputs } from "./buildingKind.js";
import { findNearestWithinRadius } from "./spatialQuery.js";

export const CLUSTER_RADIUS = 2;
export const CLUSTER_BONUS = 1.2;

const DEFAULT_FERTILIZER_RADIUS = 4;
export const FERTILIZER_BONUS = 1.5;

export function findNearbySupplier(
  buildings,
  buildingCfg,
  x,
  y,
  excludeId = null,
  unlockedTechs = null,
) {
  if (!isProductionConfig(buildingCfg)) return null;

  const inputIds = Object.keys(
    resolveBuildingInputs(buildingCfg, unlockedTechs),
  );
  if (inputIds.length === 0) return null;

  const hit = findNearestWithinRadius(
    buildings,
    x,
    y,
    CLUSTER_RADIUS,
    (other) =>
      other.id !== excludeId &&
      other.isProduction &&
      !other.isPaused &&
      inputIds.some((res) => (other.config.outputs?.[res] || 0) > 0),
  );

  return hit ? hit.item : null;
}

export function findNearbyFertilizerFactory(
  buildings,
  buildingType,
  x,
  y,
  requireWorking = true,
) {
  const hit = findNearestWithinRadius(
    buildings,
    x,
    y,
    (other) => other.config?.serviceRadius ?? DEFAULT_FERTILIZER_RADIUS,
    (other) =>
      !other.isPaused &&
      Array.isArray(other.config?.boostsBuildingTypes) &&
      other.config.boostsBuildingTypes.includes(buildingType) &&
      (!requireWorking ||
        other.status === "WORKING" ||
        other.status === "OUTPUT_FULL"),
  );

  return hit ? hit.item : null;
}

export function getClusterMultiplier(buildings, building, unlockedTechs = null) {
  if (!building?.isProduction) return 1.0;
  return findNearbySupplier(
    buildings,
    building.config,
    building.x,
    building.y,
    building.id,
    unlockedTechs,
  )
    ? CLUSTER_BONUS
    : 1.0;
}

export function getFertilizerMultiplier(buildings, building) {
  if (!building?.isProduction) return 1.0;
  const booster = findNearbyFertilizerFactory(
    buildings,
    building.type,
    building.x,
    building.y,
    true,
  );
  return booster ? (booster.config?.boostMultiplier ?? FERTILIZER_BONUS) : 1.0;
}
