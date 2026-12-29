export function getBuildingKind(cfg) {
  if (!cfg) return "production";
  if (cfg.kind) return cfg.kind;
  return "production";
}

export function isProductionConfig(cfg) {
  return Boolean(cfg) && getBuildingKind(cfg) === "production";
}

export function getModernInputStages(cfg) {
  const raw = cfg?.modernInputs;
  if (!raw) return [];
  return Array.isArray(raw) ? raw : [raw];
}

export function resolveBuildingInputs(cfg, unlockedTechs = null) {
  if (!cfg) return {};
  let resolved = cfg.inputs || {};
  const stages = getModernInputStages(cfg);

  if (stages.length > 0 && unlockedTechs) {
    for (const stage of stages) {
      if (stage?.afterTech && unlockedTechs.has(stage.afterTech)) {
        resolved = stage.inputs || {};
      }
    }
  }

  return resolved;
}

export function resolveBuildingOutputs(cfg, unlockedTechs = null) {
  if (!cfg) return {};
  let resolved = cfg.outputs || {};
  const stages = getModernInputStages(cfg);

  if (stages.length > 0 && unlockedTechs) {
    for (const stage of stages) {
      if (
        stage?.afterTech &&
        unlockedTechs.has(stage.afterTech) &&
        stage.outputs
      ) {
        resolved = stage.outputs;
      }
    }
  }

  return resolved;
}

export function resolveBuildingCycleTime(cfg, unlockedTechs = null) {
  if (!cfg) return 10;
  let resolved = cfg.cycleTime || 10;
  const stages = getModernInputStages(cfg);

  if (stages.length > 0 && unlockedTechs) {
    for (const stage of stages) {
      if (
        stage?.afterTech &&
        unlockedTechs.has(stage.afterTech) &&
        stage.cycleTime
      ) {
        resolved = stage.cycleTime;
      }
    }
  }

  return resolved;
}

export function resolveBuildingPopulationCapacity(cfg, unlockedTechs = null) {
  if (!cfg) return 0;
  let resolved = cfg.populationCapacity || 0;
  const stages = getModernInputStages(cfg);

  if (stages.length > 0 && unlockedTechs) {
    for (const stage of stages) {
      if (
        stage?.afterTech &&
        unlockedTechs.has(stage.afterTech) &&
        stage.populationCapacity !== undefined
      ) {
        resolved = stage.populationCapacity;
      }
    }
  }

  return resolved;
}

export function resolveBuildingLuxuryInputs(cfg, unlockedTechs = null) {
  if (!cfg) return {};
  let resolved = cfg.luxuryInputs || {};
  const stages = getModernInputStages(cfg);

  if (stages.length > 0 && unlockedTechs) {
    for (const stage of stages) {
      if (
        stage?.afterTech &&
        unlockedTechs.has(stage.afterTech) &&
        stage.luxuryInputs
      ) {
        resolved = stage.luxuryInputs;
      }
    }
  }

  return resolved;
}
