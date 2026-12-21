export function stepMaintenance(
  condition,
  { wearRate = 0, repairResource = null } = {},
  maintenanceCfg,
  dt,
  storagePool,
) {
  let next = Math.max(0, condition - wearRate * dt);
  if (
    next <= maintenanceCfg.routineThreshold &&
    repairResource &&
    storagePool.consume({ [repairResource]: 1 })
  ) {
    next = Math.min(100, next + maintenanceCfg.repairAmount);
  }
  return next;
}

export function getConditionFactor(
  condition,
  maintenanceCfg,
  minFactor = 0,
) {
  if (condition < maintenanceCfg.shutdownThreshold) return 0;
  let factor = Math.max(minFactor, condition / 100);
  if (condition < maintenanceCfg.criticalThreshold) {
    factor *= maintenanceCfg.criticalPenaltyMultiplier ?? 0.5;
  }
  return factor;
}
