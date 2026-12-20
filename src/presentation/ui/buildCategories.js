import { getCategoryName } from "../../infrastructure/i18n.js";

export const BUILD_CATEGORIES = [
  {
    id: "logistics",
    label: "Логистика",
    roads: ["dirt_road", "cobblestone_road", "asphalt_road"],
    buildings: [
      "warehouse",
      "truck_depot",
      "drone_hub",
      "market",
      "trading_pier",
    ],
  },
  {
    id: "population",
    label: "Население",
    roads: [],
    buildings: [
      "peasant_house",
      "burgher_house",
      "tenement_house",
      "bio_residence",
      "eco_arcology",
      "orbital_elevator",
    ],
  },
  {
    id: "food",
    label: "Еда",
    roads: [],
    buildings: ["grain_farm", "water_mill", "windmill", "bakery"],
  },
  {
    id: "materials",
    label: "Стройматериалы",
    roads: [],
    buildings: [
      "lumberjack",
      "saw_pit",
      "steam_sawmill",
      "quarry",
      "clay_pit",
      "brick_kiln",
    ],
  },
  {
    id: "textiles",
    label: "Ткани",
    roads: [],
    buildings: [
      "sheep_farm",
      "fulling_mill",
      "weaver_manufactory",
      "cotton_mill",
    ],
  },
  {
    id: "metallurgy",
    label: "Металлургия",
    roads: [],
    buildings: [
      "charcoal_burners",
      "coal_mine",
      "coking_plant",
      "iron_mine",
      "bloomery",
      "blast_furnace",
      "coke_blast_furnace",
      "finery_forge",
      "blacksmith",
      "foundry",
      "steelworks",
    ],
  },
  {
    id: "energy",
    label: "Энергетика",
    roads: [],
    buildings: [
      "coal_power_plant",
      "uranium_mine",
      "enrichment_plant",
      "nuclear_power_plant",
      "lithium_mine",
      "solar_plant",
      "fusion_fuel_plant",
      "fusion_reactor",
    ],
  },
  {
    id: "machines",
    label: "Машины",
    roads: [],
    buildings: [
      "steam_engine_works",
      "electric_motor_plant",
      "robotics_factory",
    ],
  },
  {
    id: "glass",
    label: "Стекло и Электроника",
    roads: [],
    buildings: [
      "sand_quarry",
      "glassworks",
      "optician",
      "silicon_plant",
      "microchip_fab",
      "quantum_fab",
    ],
  },
  {
    id: "gunpowder",
    label: "Химия",
    roads: [],
    buildings: [
      "saltpeter_works",
      "sulfur_mine",
      "powder_mill",
      "chemical_plant",
      "fertilizer_factory",
      "electrolyzer_plant",
    ],
  },
  {
    id: "petrochemistry",
    label: "Нефтехимия",
    roads: [],
    buildings: [
      "oil_well",
      "oil_refinery",
      "carbon_capture_plant",
      "composites_plant",
    ],
  },
  {
    id: "science",
    label: "Наука",
    roads: [],
    buildings: [
      "parchment_maker",
      "monastery_scriptorium",
      "paper_mill",
      "printing_press",
      "university",
      "data_center",
    ],
  },
];

export function isBuildingObsolete(gameState, cfg) {
  return Boolean(
    cfg?.obsoleteAfterTech &&
    gameState.unlockedTechs.has(cfg.obsoleteAfterTech),
  );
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

    return {
      cat: { ...cat, label: getCategoryName(cat.id, cat.label) },
      entries,
    };
  }).filter((group) => group.entries.length > 0);

  const listedBuildings = new Set(BUILD_CATEGORIES.flatMap((c) => c.buildings));
  const unlistedBuildings = Array.from(gameState.unlockedBuildings).filter(
    (id) => !listedBuildings.has(id),
  );

  for (const bId of unlistedBuildings) {
    const cfg = gameState.balanceConfig.buildings[bId];
    if (!cfg || isBuildingObsolete(gameState, cfg)) continue;

    let fallbackGroup = groups.find((g) => g.cat.id === "science");
    if (!fallbackGroup) {
      const fallbackCat = BUILD_CATEGORIES.find((c) => c.id === "science");
      fallbackGroup = {
        cat: {
          ...fallbackCat,
          label: getCategoryName(fallbackCat.id, fallbackCat.label),
        },
        entries: [],
      };
      groups.push(fallbackGroup);
    }
    fallbackGroup.entries.push({ mode: "BUILDING", id: bId, cfg });
  }

  return groups;
}
