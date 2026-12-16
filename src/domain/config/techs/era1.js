export const ERA1_TECHS = {
  forestry_and_masonry: {
    id: "forestry_and_masonry",
    name: "Плотницкое дело и Каменная кладка",
    era: 1,
    prerequisites: [],
    requirements: {
      minPopulation: 0,
      producedStats: {},
      researchCost: {},
      researchTime: 0,
    },
    effects: [
      { type: "UNLOCK_ROAD", target: "dirt_road" },
      { type: "UNLOCK_BUILDING", target: "lumberjack" },
      { type: "UNLOCK_BUILDING", target: "saw_pit" },
      { type: "UNLOCK_BUILDING", target: "quarry" },
      { type: "UNLOCK_BUILDING", target: "peasant_house" },
      { type: "UNLOCK_BUILDING", target: "warehouse" },
      { type: "UNLOCK_BUILDING", target: "market" },
    ],
  },
  three_field_system: {
    id: "three_field_system",
    name: "Трехполье и Мельницы",
    era: 1,
    prerequisites: ["forestry_and_masonry"],
    requirements: {
      minPopulation: 8,
      producedStats: {
        wood: 40,
        planks: 20,
      },
      researchCost: {
        planks: 15,
        stone: 10,
      },
      researchTime: 20,
    },
    effects: [
      { type: "UNLOCK_BUILDING", target: "grain_farm" },
      { type: "UNLOCK_BUILDING", target: "water_mill" },
      { type: "UNLOCK_BUILDING", target: "bakery" },
    ],
  },
  brickmaking: {
    id: "brickmaking",
    name: "Кирпичный обжиг",
    era: 1,
    prerequisites: ["forestry_and_masonry"],
    requirements: {
      minPopulation: 12,
      producedStats: {
        stone: 30,
        wood: 60,
      },
      researchCost: {
        stone: 15,
        wood: 20,
      },
      researchTime: 25,
    },
    effects: [
      { type: "UNLOCK_BUILDING", target: "clay_pit" },
      { type: "UNLOCK_BUILDING", target: "brick_kiln" },
    ],
  },
  bloomery_and_guilds: {
    id: "bloomery_and_guilds",
    name: "Сыродутная металлургия и Кузнечные цеха",
    era: 1,
    prerequisites: ["brickmaking"],
    requirements: {
      minPopulation: 16,
      producedStats: {
        bricks: 50,
        stone: 60,
      },
      researchCost: {
        bricks: 20,
        wood: 25,
        iron_tools: 2,
      },
      researchTime: 40,
    },
    effects: [
      { type: "UNLOCK_BUILDING", target: "charcoal_burners" },
      { type: "UNLOCK_BUILDING", target: "iron_mine" },
      { type: "UNLOCK_BUILDING", target: "bloomery" },
      { type: "UNLOCK_BUILDING", target: "blacksmith" },
    ],
  },
  monastic_scriptoria: {
    id: "monastic_scriptoria",
    name: "Животноводство и Монастырские скриптории",
    era: 1,
    prerequisites: ["three_field_system", "brickmaking"],
    requirements: {
      minPopulation: 20,
      producedStats: {
        grain: 80,
        bread: 60,
      },
      researchCost: {
        planks: 20,
        bricks: 15,
        bread: 20,
      },
      researchTime: 35,
    },
    effects: [
      { type: "UNLOCK_BUILDING", target: "sheep_farm" },
      { type: "UNLOCK_BUILDING", target: "parchment_maker" },
      { type: "UNLOCK_BUILDING", target: "monastery_scriptorium" },
    ],
  },
  stone_roads: {
    id: "stone_roads",
    name: "Мощеные торговые тракты",
    era: 1,
    prerequisites: ["bloomery_and_guilds", "monastic_scriptoria"],
    requirements: {
      minPopulation: 24,
      producedStats: {
        stone: 120,
        iron_tools: 15,
      },
      researchCost: {
        stone: 30,
        iron_tools: 4,
        manuscripts: 10,
      },
      researchTime: 45,
    },
    effects: [
      { type: "UNLOCK_ROAD", target: "cobblestone_road" },
      {
        type: "TRANSPORT_UPGRADE",
        tier: "wagon",
        speedMultiplier: 1.15,
        capacityMultiplier: 1.5,
      },
    ],
  },
  shipbuilding_and_trade: {
    id: "shipbuilding_and_trade",
    name: "Судостроение и Морская торговля",
    era: 1,
    prerequisites: [
      "forestry_and_masonry",
      "three_field_system",
      "monastic_scriptoria",
    ],
    requirements: {
      minPopulation: 20,
      producedStats: {
        planks: 80,
        wool: 20,
        manuscripts: 12,
      },
      researchCost: {
        planks: 35,
        iron_tools: 6,
        manuscripts: 8,
      },
      researchTime: 50,
    },
    effects: [{ type: "UNLOCK_BUILDING", target: "trading_pier" }],
  },
};
