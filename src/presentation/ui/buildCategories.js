export const BUILD_CATEGORIES = [
  {
    id: "logistics",
    label: "🛣 Дороги и логистика",
    roads: ["dirt_road", "cobblestone_road"],
    buildings: ["warehouse", "market", "trading_pier"],
  },
  {
    id: "housing",
    label: "🏠 Жильё",
    roads: [],
    buildings: ["peasant_house", "burgher_house"],
  },
  {
    id: "food_textile",
    label: "🌾 Еда и ткани",
    roads: [],
    buildings: [
      "grain_farm",
      "water_mill",
      "bakery",
      "sheep_farm",
      "fulling_mill",
      "weaver_manufactory",
      "cotton_mill",
    ],
  },
  {
    id: "materials",
    label: "⚒ Ресурсы и металл",
    roads: [],
    buildings: [
      "lumberjack",
      "saw_pit",
      "quarry",
      "clay_pit",
      "brick_kiln",
      "charcoal_burners",
      "iron_mine",
      "bloomery",
      "blacksmith",
      "blast_furnace",
      "finery_forge",
      "foundry",
      "sand_quarry",
      "sulfur_mine",
    ],
  },
  {
    id: "science",
    label: "📜 Ремесло и наука",
    roads: [],
    buildings: [
      "parchment_maker",
      "monastery_scriptorium",
      "paper_mill",
      "printing_press",
      "university",
      "glassworks",
      "optician",
      "saltpeter_works",
      "powder_mill",
    ],
  },
];

export function isBuildingObsolete(gameState, cfg) {
  return Boolean(
    cfg?.obsoleteAfterTech &&
      gameState.unlockedTechs.has(cfg.obsoleteAfterTech),
  );
}

export function findCategoryForTool(tool) {
  if (!tool || tool.mode === "NONE" || !tool.id) return null;
  for (const cat of BUILD_CATEGORIES) {
    if (tool.mode === "ROAD" && cat.roads.includes(tool.id)) return cat.id;
    if (tool.mode === "BUILDING" && cat.buildings.includes(tool.id)) {
      return cat.id;
    }
  }
  return null;
}

export function getGroupedBuildEntries(gameState) {
  const groups = BUILD_CATEGORIES.map((cat) => {
    const entries = [];

    for (const roadId of cat.roads) {
      if (!gameState.unlockedRoads.has(roadId)) continue;
      const cfg = gameState.balanceConfig.roads[roadId];
      if (cfg) entries.push({ mode: "ROAD", id: roadId, cfg });
    }

    for (const bId of cat.buildings) {
      if (!gameState.unlockedBuildings.has(bId)) continue;
      const cfg = gameState.balanceConfig.buildings[bId];
      if (cfg && !isBuildingObsolete(gameState, cfg)) {
        entries.push({ mode: "BUILDING", id: bId, cfg });
      }
    }

    return { cat, entries };
  }).filter((group) => group.entries.length > 0);

  const listedBuildings = new Set(BUILD_CATEGORIES.flatMap((c) => c.buildings));
  const unlistedBuildings = Array.from(gameState.unlockedBuildings).filter(
    (id) => !listedBuildings.has(id),
  );

  for (const bId of unlistedBuildings) {
    const cfg = gameState.balanceConfig.buildings[bId];
    if (!cfg || isBuildingObsolete(gameState, cfg)) continue;

    let sciGroup = groups.find((g) => g.cat.id === "science");
    if (!sciGroup) {
      const sciCat = BUILD_CATEGORIES.find((c) => c.id === "science");
      sciGroup = { cat: sciCat, entries: [] };
      groups.push(sciGroup);
    }
    sciGroup.entries.push({ mode: "BUILDING", id: bId, cfg });
  }

  return groups;
}
