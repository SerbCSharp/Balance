export function getBuildingKind(cfg) {
  if (!cfg) return "production";
  if (cfg.kind) return cfg.kind;
  return "production";
}

export function isProductionConfig(cfg) {
  return Boolean(cfg) && getBuildingKind(cfg) === "production";
}

export function resolveBuildingInputs(cfg, unlockedTechs = null) {
  if (!cfg) return {};
  if (
    cfg.modernInputs &&
    unlockedTechs &&
    unlockedTechs.has(cfg.modernInputs.afterTech)
  ) {
    return cfg.modernInputs.inputs || {};
  }
  return cfg.inputs || {};
}
