import { getCategoryName } from "../../infrastructure/i18n.js";

export const BUILD_CATEGORIES = [
  {
    id: "logistics",
    label: "Логистика",
    roads: ["dirt_road", "cobblestone_road", "asphalt_road"],
  },
  { id: "population", label: "Население", roads: [] },
  { id: "food", label: "Еда", roads: [] },
  { id: "materials", label: "Стройматериалы", roads: [] },
  { id: "textiles", label: "Ткани", roads: [] },
  { id: "metallurgy", label: "Металлургия", roads: [] },
  { id: "energy", label: "Энергетика", roads: [] },
  { id: "machines", label: "Машины", roads: [] },
  { id: "glass", label: "Стекло и Электроника", roads: [] },
  { id: "gunpowder", label: "Химия", roads: [] },
  { id: "petrochemistry", label: "Нефтехимия", roads: [] },
  { id: "science", label: "Наука", roads: [] },
];

export function isBuildingObsolete(gameState, cfg) {
  return Boolean(
    cfg?.obsoleteAfterTech &&
    gameState.unlockedTechs.has(cfg.obsoleteAfterTech),
  );
}

export function getGroupedBuildEntries(gameState) {
  const entriesByCategory = new Map();

  for (const cat of BUILD_CATEGORIES) {
    const entries = [];
    for (const roadId of cat.roads) {
      if (!gameState.unlockedRoads.has(roadId)) continue;
      const cfg = gameState.balanceConfig.roads[roadId];
      if (cfg) entries.push({ mode: "ROAD", id: roadId, cfg });
    }
    entriesByCategory.set(cat.id, entries);
  }

  for (const [bId, cfg] of Object.entries(gameState.balanceConfig.buildings)) {
    if (!gameState.unlockedBuildings.has(bId)) continue;
    if (!cfg || isBuildingObsolete(gameState, cfg)) continue;

    const targetCatId = entriesByCategory.has(cfg.category)
      ? cfg.category
      : "science";
    entriesByCategory.get(targetCatId).push({
      mode: "BUILDING",
      id: bId,
      cfg,
    });
  }

  return BUILD_CATEGORIES.map((cat) => ({
    cat: { ...cat, label: getCategoryName(cat.id, cat.label) },
    entries: entriesByCategory.get(cat.id) || [],
  })).filter((group) => group.entries.length > 0);
}
