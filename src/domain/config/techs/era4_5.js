export const ROADMAP_TECHS = {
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
    prerequisites: ["industrial_chemistry", "bessemer_steel"],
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
      {
        type: "FLEET_UPGRADE",
        shipTier: "cargo_ship",
        shipAwayDuration: 12,
        tradeVolumeMultiplier: 8,
      },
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
      {
        type: "FLEET_UPGRADE",
        shipTier: "container_ship",
        shipAwayDuration: 8,
        shipDockDuration: 25,
        tradeVolumeMultiplier: 15,
      },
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
