export function isMonumentComplete(building) {
  if (!building?.isMonument) return false;
  const stages = building.config.stages || Array.of();
  return (building.stageIndex || 0) >= stages.length;
}

export function getCurrentMonumentStage(building) {
  if (!building?.isMonument) return null;
  const stages = building.config.stages || Array.of();
  return stages[building.stageIndex || 0] || null;
}

export function getMonumentPopulationCapacity(building) {
  if (!building?.isMonument || !isMonumentComplete(building)) return 0;
  return building.config.populationCapacity || 0;
}

export function isMonumentStageMaterialsReady(building) {
  const stage = getCurrentMonumentStage(building);
  if (!stage) return false;
  return Object.entries(stage.cost || {}).every(
    ([res, reqQty]) => (building.stageDelivered?.[res] || 0) >= reqQty,
  );
}

export function getMonumentNeededInputs(building, inTransitInputs = {}) {
  const stage = getCurrentMonumentStage(building);
  if (!stage) return {};
  const needed = {};
  for (const [res, reqQty] of Object.entries(stage.cost || {})) {
    const delivered =
      (building.stageDelivered?.[res] || 0) + (inTransitInputs[res] || 0);
    if (delivered < reqQty) {
      needed[res] = reqQty - delivered;
    }
  }
  return needed;
}

export function deliverMonumentResource(building, resourceId, amount) {
  if (!building?.isMonument || amount <= 0) return;
  if (!building.stageDelivered) building.stageDelivered = {};
  building.stageDelivered[resourceId] =
    (building.stageDelivered[resourceId] || 0) + amount;

  const stage = getCurrentMonumentStage(building);
  if (!stage) return;

  if (isMonumentStageMaterialsReady(building) && (stage.buildTime || 0) <= 0) {
    building.stageIndex = (building.stageIndex || 0) + 1;
    building.stageDelivered = {};
    building.stageProgress = 0;
  }
}

export function stepMonumentConstruction(building, dt) {
  if (!building?.isMonument || isMonumentComplete(building)) return false;
  if (building.condition < building.maintenanceConfig.shutdownThreshold) {
    return false;
  }

  const stage = getCurrentMonumentStage(building);
  if (!stage || !isMonumentStageMaterialsReady(building)) return false;

  const targetTime = stage.buildTime || 0;
  if (targetTime <= 0) {
    building.stageIndex = (building.stageIndex || 0) + 1;
    building.stageDelivered = {};
    building.stageProgress = 0;
    return true;
  }

  let condFactor = Math.max(0.25, building.condition / 100);
  if (building.condition < building.maintenanceConfig.criticalThreshold) {
    condFactor *= building.maintenanceConfig.criticalPenaltyMultiplier ?? 0.5;
  }

  building.stageProgress = (building.stageProgress || 0) + dt * condFactor;
  if (building.stageProgress >= targetTime) {
    building.stageIndex = (building.stageIndex || 0) + 1;
    building.stageDelivered = {};
    building.stageProgress = 0;
    return true;
  }
  return false;
}
