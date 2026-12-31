export const ERA6_TECHS = {
  hydrogen_metallurgy: {
    id: "hydrogen_metallurgy",
    name: "Водородное восстановление и Электродуга",
    era: 6,
    prerequisites: ["eco_arcology"],
    requirements: {
      minPopulation: 600,
      minPopulationEra: 3,
      producedStats: { steel: 2500, lithium: 800 },
      researchCost: {
        steel: 450,
        lithium: 220,
        robots: 120,
        blueprints: 520,
      },
      researchTime: 380,
    },
    effects: [
      { type: "UNLOCK_BUILDING", target: "electrolyzer_plant" },
      { type: "WAREHOUSE_CAPACITY_MULTIPLIER", value: 2.5 },
      {
        type: "FLEET_UPGRADE",
        shipTier: "hydro_trimaran",
        shipAwayDuration: 5,
        shipDockDuration: 15,
        tradeVolumeMultiplier: 25,
      },
    ],
  },
  atmospheric_carbon_capture: {
    id: "atmospheric_carbon_capture",
    name: "Атмосферный захват углерода",
    era: 6,
    prerequisites: ["hydrogen_metallurgy"],
    requirements: {
      minPopulation: 640,
      minPopulationEra: 3,
      producedStats: { hydrogen: 400, polymers: 900 },
      researchCost: {
        hydrogen: 220,
        composites: 260,
        robots: 140,
        blueprints: 580,
      },
      researchTime: 400,
    },
    effects: [
      { type: "UNLOCK_BUILDING", target: "carbon_capture_plant" },
      { type: "UNLOCK_BUILDING", target: "bio_residence" },
    ],
  },
  fusion_energy: {
    id: "fusion_energy",
    name: "Управляемый термоядерный синтез",
    era: 6,
    prerequisites: ["hydrogen_metallurgy"],
    requirements: {
      minPopulation: 680,
      minPopulationEra: 6,
      producedStats: { hydrogen: 700, lithium: 1200 },
      researchCost: {
        hydrogen: 300,
        lithium: 300,
        composites: 320,
        blueprints: 640,
      },
      researchTime: 420,
    },
    effects: [
      { type: "UNLOCK_BUILDING", target: "fusion_fuel_plant" },
      { type: "UNLOCK_BUILDING", target: "fusion_reactor" },
    ],
  },
  quantum_and_orbital: {
    id: "quantum_and_orbital",
    name: "Квантовые ядра и Орбитальный лифт",
    era: 6,
    prerequisites: ["atmospheric_carbon_capture", "fusion_energy"],
    requirements: {
      minPopulation: 720,
      minPopulationEra: 6,
      producedStats: { bio_carbon: 500, fusion_cells: 200 },
      researchCost: {
        bio_carbon: 240,
        fusion_cells: 120,
        robots: 180,
        blueprints: 720,
      },
      researchTime: 460,
    },
    effects: [
      { type: "UNLOCK_BUILDING", target: "quantum_fab" },
      { type: "UNLOCK_BUILDING", target: "orbital_elevator" },
    ],
  },
};
