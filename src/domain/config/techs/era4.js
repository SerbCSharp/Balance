export const ERA4_TECHS = {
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
      {
        type: "BUILDING_SPEED_MULTIPLIER",
        targets: [
          "lumberjack",
          "quarry",
          "iron_mine",
          "blacksmith",
          "bakery",
          "sheep_farm",
        ],
        value: 1.25,
      },
      {
        type: "BUILDING_RADIUS_BONUS",
        targets: ["warehouse", "market"],
        value: 1,
      },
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
      { type: "UNLOCK_ROAD", target: "asphalt_road" },
      { type: "UNLOCK_BUILDING", target: "oil_well" },
      { type: "UNLOCK_BUILDING", target: "oil_refinery" },
      { type: "UNLOCK_BUILDING", target: "truck_depot" },
      {
        type: "BUILDING_SPEED_MULTIPLIER",
        targets: ["grain_farm"],
        value: 1.3,
      },
      {
        type: "TRANSPORT_UPGRADE",
        tier: "diesel_truck",
        speedMultiplier: 1.45,
        capacityMultiplier: 4.0,
      },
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
};
