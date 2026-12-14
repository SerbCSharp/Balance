export function isMonumentComplete(building) {
  if (!building?.isMonument) return false;
  const stages = building.config.stages || [];
  return (building.stageIndex || 0) >= stages.length;
}

export function getCurrentMonumentStage(building) {
  if (!building?.isMonument) return null;
  const stages = building.config.stages || [];
  return stages[building.stageIndex || 0] || null;
}

export function getMonumentPopulationCapacity(building) {
  if (!building?.isMonument) return 0;
  const stages = building.config.stages || [];
  const idx = building.stageIndex || 0;
  if (idx <= 0) return 0;
  const completedIdx = Math.min(idx - 1, stages.length - 1);
  return stages[completedIdx]?.populationBonus || 0;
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

  const allReady = Object.entries(stage.cost || {}).every(
    ([res, reqQty]) => (building.stageDelivered[res] || 0) >= reqQty,
  );

  if (allReady) {
    building.stageIndex = (building.stageIndex || 0) + 1;
    building.stageDelivered = {};
  }
}
