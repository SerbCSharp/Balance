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
