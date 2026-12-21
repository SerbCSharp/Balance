export function getMaxInputBuffer(
  building,
  res,
  unlockedTechs = null,
  capacityMult = 1.0,
) {
  const perCycle = building.getActiveInputs(unlockedTechs)[res] || 0;
  if (perCycle <= 0) return 0;
  const cycles = Math.max(
    building.logisticsConfig.bufferCycles,
    Math.round(building.logisticsConfig.bufferCycles * (capacityMult || 1.0)),
  );
  return perCycle * cycles;
}

export function getMaxOutputBuffer(
  building,
  res,
  capacityMult = 1.0,
  unlockedTechs = null,
) {
  const perCycle = building.getActiveOutputs(unlockedTechs)?.[res] || 0;
  if (perCycle <= 0) return 0;
  const cycles = Math.max(
    building.logisticsConfig.bufferCycles,
    Math.round(building.logisticsConfig.bufferCycles * (capacityMult || 1.0)),
  );
  return perCycle * cycles;
}

export function isOutputBufferFull(
  building,
  capacityMult = 1.0,
  unlockedTechs = null,
) {
  const outputs = Object.keys(building.getActiveOutputs(unlockedTechs) || {});
  if (outputs.length === 0) return false;
  return outputs.every(
    (res) =>
      (building.outputBuffer[res] || 0) >=
      getMaxOutputBuffer(building, res, capacityMult, unlockedTechs),
  );
}

export function hasEnoughInputs(building, inputs) {
  return Object.entries(inputs).every(
    ([res, qty]) => (building.inputBuffer[res] || 0) >= qty,
  );
}

export function getNeededInputs(
  building,
  inTransit = {},
  unlockedTechs = null,
  capacityMult = 1.0,
) {
  if (!building.isProduction || building.isPaused) return {};
  const inputs = building.getActiveInputs(unlockedTechs);
  const needed = {};
  const restockCycles = Math.max(
    building.logisticsConfig.restockThresholdCycles,
    Math.round(
      building.logisticsConfig.restockThresholdCycles * (capacityMult || 1.0),
    ),
  );
  for (const [res, perCycle] of Object.entries(inputs)) {
    const cur = (building.inputBuffer[res] || 0) + (inTransit[res] || 0);
    if (cur < perCycle * restockCycles) {
      needed[res] =
        getMaxInputBuffer(building, res, unlockedTechs, capacityMult) - cur;
    }
  }
  return needed;
}

export function getReadyOutputs(building) {
  if (!building.isProduction) return {};
  const ready = {};
  for (const [res, amt] of Object.entries(building.outputBuffer)) {
    if (amt > 0) ready[res] = amt;
  }
  return ready;
}

export function stepProductionCycle(
  building,
  dt,
  unlockedTechs = null,
  capacityMult = 1.0,
) {
  if (!building.isProduction) return null;
  if (building.isPaused) {
    building.status = "PAUSED";
    return null;
  }
  if (building.condition < building.maintenanceConfig.shutdownThreshold) {
    building.status = "SHUTDOWN";
    return null;
  }
  if (!building.hasRoadAccess) {
    building.status = "NO_ROAD";
    return null;
  }
  if (isOutputBufferFull(building, capacityMult, unlockedTechs)) {
    building.status = "OUTPUT_FULL";
    return null;
  }
  const inputs = building.getActiveInputs(unlockedTechs);
  if (!hasEnoughInputs(building, inputs)) {
    building.status = "NO_INPUTS";
    return null;
  }
  if (building.powerRequired > 0 && building.powerSupplyRatio <= 0) {
    building.status = "NO_POWER";
    return null;
  }
  if (building.efficiency <= 0) {
    building.status = "NO_WORKERS";
    return null;
  }

  building.status = "WORKING";
  building.cycleProgress += dt * building.efficiency;
  const cycleTime = building.getActiveCycleTime(unlockedTechs);
  if (building.cycleProgress < cycleTime) return null;

  building.cycleProgress -= cycleTime;
  for (const [res, qty] of Object.entries(inputs)) {
    building.inputBuffer[res] = Math.max(
      0,
      (building.inputBuffer[res] || 0) - qty,
    );
  }

  const activeOutputs = building.getActiveOutputs(unlockedTechs);
  const produced = {};
  for (const [res, qty] of Object.entries(activeOutputs || {})) {
    const maxBuf = getMaxOutputBuffer(
      building,
      res,
      capacityMult,
      unlockedTechs,
    );
    const curBuf = building.outputBuffer[res] || 0;
    const added = Math.max(0, Math.min(qty, maxBuf - curBuf));
    if (added > 0) {
      building.outputBuffer[res] = curBuf + added;
      produced[res] = added;
    }
  }
  return produced;
}
