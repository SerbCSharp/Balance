export const ERA3_TECHS = {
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
      { type: "UNLOCK_BUILDING", target: "coke_blast_furnace" },
      {
        type: "BUILDING_SPEED_MULTIPLIER",
        targets: ["quarry", "iron_mine"],
        value: 1.25,
      },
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
      {
        type: "BUILDING_SPEED_MULTIPLIER",
        targets: ["lumberjack", "iron_mine", "blacksmith", "sheep_farm"],
        value: 1.25,
      },
      { type: "WAREHOUSE_CAPACITY_MULTIPLIER", value: 1.5 },
      {
        type: "TRANSPORT_UPGRADE",
        tier: "steam_truck",
        speedMultiplier: 1.25,
        capacityMultiplier: 2.5,
      },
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
    effects: [
      { type: "UNLOCK_BUILDING", target: "steelworks" },
      { type: "UNLOCK_BUILDING", target: "tenement_house" },
      { type: "MARKET_CAPACITY_MULTIPLIER", value: 2.5 },
      {
        type: "FLEET_UPGRADE",
        shipTier: "steamer",
        shipAwayDuration: 18,
        tradeVolumeMultiplier: 4,
      },
    ],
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
      {
        type: "BUILDING_SPEED_MULTIPLIER",
        targets: ["saltpeter_works", "quarry", "iron_mine", "coal_mine"],
        value: 1.25,
      },
      {
        type: "BUILDING_SPEED_MULTIPLIER",
        targets: ["sulfur_mine"],
        value: 1.5,
      },
    ],
  },
};
