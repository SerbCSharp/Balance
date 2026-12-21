import { isProductionConfig, resolveBuildingInputs } from "./buildingKind.js";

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

  const activeInputs = resolveBuildingInputs(buildingCfg, unlockedTechs);
  const inputIds = Object.keys(activeInputs);
  if (inputIds.length === 0) return null;

  let best = null;
  let bestDist = Infinity;

  for (const other of buildings) {
    if (other.id === excludeId || !other.isProduction || other.isPaused) {
      continue;
    }
    const dist = Math.hypot(other.x - x, other.y - y);
    if (dist > CLUSTER_RADIUS || dist >= bestDist) continue;

    const outputs = other.config.outputs || {};
    if (inputIds.some((res) => (outputs[res] || 0) > 0)) {
      best = other;
      bestDist = dist;
    }
  }

  return best;
}

export function findNearbyFertilizerFactory(
  buildings,
  buildingType,
  x,
  y,
  requireWorking = true,
) {
  let best = null;
  let bestDist = Infinity;

  for (const other of buildings) {
    if (other.isPaused) continue;
    const targets = other.config?.boostsBuildingTypes;
    if (!Array.isArray(targets) || !targets.includes(buildingType)) continue;
    if (requireWorking && other.status !== "WORKING") continue;

    const radius = other.config?.serviceRadius ?? DEFAULT_FERTILIZER_RADIUS;
    const dist = Math.hypot(other.x - x, other.y - y);
    if (dist <= radius && dist < bestDist) {
      best = other;
      bestDist = dist;
    }
  }

  return best;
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
