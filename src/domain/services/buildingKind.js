export function getBuildingKind(cfg) {
  if (!cfg) return "production";
  if (cfg.kind) return cfg.kind;
  return "production";
}

export function isProductionConfig(cfg) {
  return Boolean(cfg) && getBuildingKind(cfg) === "production";
}
