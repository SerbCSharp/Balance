export const ROADMAP_TECHS = {
  // =========================================================================
  // ЭПОХА III: ПРОМЫШЛЕННАЯ РЕВОЛЮЦИЯ (Уголь и Пар)
  // =========================================================================
  coal_and_coking: {
    id: "coal_and_coking",
    name: "Каменный уголь и Коксование",
    era: 3,
    prerequisites: ["gunpowder_and_alchemy"],
    requirements: {
      minPopulation: 90,
      producedStats: { pig_iron: 200, gunpowder: 60 },
      researchCost: { cast_iron_goods: 40, blueprints: 35 },
      researchTime: 100,
    },
    effects: [
      { type: "UNLOCK_BUILDING", target: "coal_mine" },
      { type: "UNLOCK_BUILDING", target: "coking_plant" },
    ],
  },
  steam_power: {
    id: "steam_power",
    name: "Паровая машина Уатта",
    era: 3,
    prerequisites: ["coal_and_coking"],
    requirements: {
      minPopulation: 110,
      producedStats: { coke: 150, cast_iron_goods: 150 },
      researchCost: { cast_iron_goods: 60, lenses: 20, blueprints: 50 },
      researchTime: 120,
    },
    effects: [
      { type: "UNLOCK_BUILDING", target: "steam_engine_works" },
      { type: "UNLOCK_BUILDING", target: "steam_sawmill" },
    ],
  },
  bessemer_steel: {
    id: "bessemer_steel",
    name: "Бессемеровская сталь",
    era: 3,
    prerequisites: ["steam_power"],
    requirements: {
      minPopulation: 130,
      producedStats: { steam_engines: 30, pig_iron: 400 },
      researchCost: { steam_engines: 10, bricks: 80, blueprints: 60 },
      researchTime: 130,
    },
    effects: [{ type: "UNLOCK_BUILDING", target: "steelworks" }],
  },
  railways: {
    id: "railways",
    name: "Железные дороги и Паровозы",
    era: 3,
    prerequisites: ["bessemer_steel"],
    requirements: {
      minPopulation: 150,
      producedStats: { steel: 200 },
      researchCost: { steel: 80, steam_engines: 15, blueprints: 75 },
      researchTime: 140,
    },
    effects: [{ type: "UNLOCK_BUILDING", target: "train_depot" }],
  },
  industrial_chemistry: {
    id: "industrial_chemistry",
    name: "Промышленная химия и Удобрения",
    era: 3,
    prerequisites: ["steam_power"],
    requirements: {
      minPopulation: 140,
      producedStats: { sulfur: 100, saltpeter: 150 },
      researchCost: { glass: 50, steel: 40, blueprints: 70 },
      researchTime: 135,
    },
    effects: [
      { type: "UNLOCK_BUILDING", target: "chemical_plant" },
      { type: "UNLOCK_BUILDING", target: "fertilizer_factory" },
    ],
  },

  // =========================================================================
  // ЭПОХА IV: ЭПОХА ЭЛЕКТРИЧЕСТВА И НЕФТИ
  // =========================================================================
  electrification: {
    id: "electrification",
    name: "Электростанции и Электродвигатели",
    era: 4,
    prerequisites: ["bessemer_steel", "glass_and_optics"],
    requirements: {
      minPopulation: 200,
      producedStats: { steel: 500, lenses: 100 },
      researchCost: { steel: 120, lenses: 40, blueprints: 100 },
      researchTime: 160,
    },
    effects: [
      { type: "UNLOCK_BUILDING", target: "coal_power_plant" },
      { type: "UNLOCK_BUILDING", target: "electric_motor_plant" },
    ],
  },
  petrochemistry: {
    id: "petrochemistry",
    name: "Нефтепереработка и Полимеры",
    era: 4,
    prerequisites: ["industrial_chemistry", "railways"],
    requirements: {
      minPopulation: 220,
      producedStats: { chemicals: 300 },
      researchCost: { steel: 150, chemicals: 80, blueprints: 120 },
      researchTime: 170,
    },
    effects: [
      { type: "UNLOCK_BUILDING", target: "oil_well" },
      { type: "UNLOCK_BUILDING", target: "oil_refinery" },
      { type: "UNLOCK_BUILDING", target: "truck_depot" },
    ],
  },
  mass_production: {
    id: "mass_production",
    name: "Конвейерное производство",
    era: 4,
    prerequisites: ["electrification", "petrochemistry"],
    requirements: {
      minPopulation: 260,
      producedStats: { electric_motors: 150, polymers: 200 },
      researchCost: { electric_motors: 50, steel: 200, blueprints: 150 },
      researchTime: 180,
    },
    effects: [{ type: "GLOBAL_PRODUCTION_SPEED", value: 1.25 }],
  },
  electronics: {
    id: "electronics",
    name: "Полупроводники и Микроэлектроника",
    era: 4,
    prerequisites: ["electrification", "petrochemistry"],
    requirements: {
      minPopulation: 300,
      producedStats: { polymers: 300, glass: 400 },
      researchCost: { polymers: 100, lenses: 60, blueprints: 180 },
      researchTime: 200,
    },
    effects: [
      { type: "UNLOCK_BUILDING", target: "silicon_plant" },
      { type: "UNLOCK_BUILDING", target: "microchip_fab" },
    ],
  },

  // =========================================================================
  // ЭПОХА V: СОВРЕМЕННОСТЬ И БЛИЖАЙШЕЕ БУДУЩЕЕ
  // =========================================================================
  computing_and_ai: {
    id: "computing_and_ai",
    name: "Вычислительные центры и АСУ",
    era: 5,
    prerequisites: ["electronics"],
    requirements: {
      minPopulation: 350,
      producedStats: { microchips: 200 },
      researchCost: { microchips: 100, polymers: 150, blueprints: 220 },
      researchTime: 220,
    },
    effects: [{ type: "UNLOCK_BUILDING", target: "data_center" }],
  },
  nuclear_energy: {
    id: "nuclear_energy",
    name: "Атомная энергетика",
    era: 5,
    prerequisites: ["computing_and_ai", "industrial_chemistry"],
    requirements: {
      minPopulation: 400,
      producedStats: { steel: 1500, chemicals: 1000 },
      researchCost: { steel: 400, microchips: 150, blueprints: 260 },
      researchTime: 250,
    },
    effects: [
      { type: "UNLOCK_BUILDING", target: "uranium_mine" },
      { type: "UNLOCK_BUILDING", target: "enrichment_plant" },
      { type: "UNLOCK_BUILDING", target: "nuclear_power_plant" },
    ],
  },
  robotics_and_composites: {
    id: "robotics_and_composites",
    name: "Промышленная робототехника и Композиты",
    era: 5,
    prerequisites: ["computing_and_ai", "mass_production"],
    requirements: {
      minPopulation: 450,
      producedStats: { electric_motors: 600, microchips: 500 },
      researchCost: { microchips: 200, electric_motors: 150, blueprints: 300 },
      researchTime: 280,
    },
    effects: [
      { type: "UNLOCK_BUILDING", target: "robotics_factory" },
      { type: "UNLOCK_BUILDING", target: "composites_plant" },
    ],
  },
  green_energy_and_drones: {
    id: "green_energy_and_drones",
    name: "Возобновляемая энергетика и Автономная логистика",
    era: 5,
    prerequisites: ["robotics_and_composites", "nuclear_energy"],
    requirements: {
      minPopulation: 500,
      producedStats: { robots: 200, composites: 400 },
      researchCost: { robots: 80, composites: 150, blueprints: 350 },
      researchTime: 300,
    },
    effects: [
      { type: "UNLOCK_BUILDING", target: "lithium_mine" },
      { type: "UNLOCK_BUILDING", target: "solar_plant" },
      { type: "UNLOCK_BUILDING", target: "drone_hub" },
    ],
  },
};
