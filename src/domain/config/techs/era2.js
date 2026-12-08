export const ERA2_TECHS = {
  blast_furnace_cast_iron: {
    id: "blast_furnace_cast_iron",
    name: "Доменный процесс и Литье чугуна",
    era: 2,
    prerequisites: ["bloomery_and_guilds", "monastic_scriptoria"],
    requirements: {
      minPopulation: 32,
      producedStats: {
        iron: 40,
        charcoal: 100,
      },
      researchCost: {
        bricks: 40,
        iron: 15,
        manuscripts: 20,
      },
      researchTime: 60,
    },
    effects: [
      { type: "UNLOCK_BUILDING", target: "blast_furnace" },
      { type: "UNLOCK_BUILDING", target: "finery_forge" },
      { type: "UNLOCK_BUILDING", target: "foundry" },
    ],
  },
  textile_manufactories: {
    id: "textile_manufactories",
    name: "Суконные и Хлопковые мануфактуры",
    era: 2,
    prerequisites: ["monastic_scriptoria"],
    requirements: {
      minPopulation: 28,
      producedStats: {
        wool: 60,
        bricks: 120,
      },
      researchCost: {
        planks: 30,
        bricks: 30,
        manuscripts: 15,
      },
      researchTime: 55,
    },
    effects: [
      { type: "UNLOCK_BUILDING", target: "fulling_mill" },
      { type: "UNLOCK_BUILDING", target: "weaver_manufactory" },
      { type: "UNLOCK_BUILDING", target: "cotton_mill" },
      { type: "UNLOCK_BUILDING", target: "burgher_house" },
    ],
  },
  agronomy_and_windmills: {
    id: "agronomy_and_windmills",
    name: "Агрономия и Ветряные мельницы",
    era: 2,
    prerequisites: ["three_field_system", "textile_manufactories"],
    requirements: {
      minPopulation: 36,
      producedStats: {
        grain: 160,
        bread: 140,
      },
      researchCost: {
        planks: 35,
        stone: 25,
        iron_tools: 6,
      },
      researchTime: 55,
    },
    effects: [
      {
        type: "BUILDING_SPEED_MULTIPLIER",
        targets: ["grain_farm", "water_mill", "bakery"],
        value: 1.25,
      },
    ],
  },
  improved_kilns_and_guilds: {
    id: "improved_kilns_and_guilds",
    name: "Усовершенствованный обжиг и Строительные гильдии",
    era: 2,
    prerequisites: ["brickmaking", "blast_furnace_cast_iron"],
    requirements: {
      minPopulation: 40,
      producedStats: {
        bricks: 180,
        stone: 160,
      },
      researchCost: {
        bricks: 45,
        stone: 35,
        iron_tools: 8,
      },
      researchTime: 60,
    },
    effects: [
      {
        type: "BUILDING_SPEED_MULTIPLIER",
        targets: ["brick_kiln", "quarry"],
        value: 1.3,
      },
    ],
  },
  post_stations_and_roads: {
    id: "post_stations_and_roads",
    name: "Почтовые станции и Гужевые тракты",
    era: 2,
    prerequisites: ["stone_roads", "textile_manufactories"],
    requirements: {
      minPopulation: 44,
      producedStats: {
        planks: 160,
        iron_tools: 30,
      },
      researchCost: {
        stone: 45,
        planks: 35,
        iron_tools: 8,
      },
      researchTime: 60,
    },
    effects: [{ type: "CART_SPEED_MULTIPLIER", value: 1.25 }],
  },
  papermaking_and_printing: {
    id: "papermaking_and_printing",
    name: "Бумажные мельницы и Книгопечатание",
    era: 2,
    prerequisites: ["textile_manufactories", "blast_furnace_cast_iron"],
    requirements: {
      minPopulation: 50,
      producedStats: {
        manuscripts: 50,
        cast_iron_goods: 30,
      },
      researchCost: {
        cast_iron_goods: 20,
        planks: 40,
        manuscripts: 30,
      },
      researchTime: 75,
    },
    effects: [
      { type: "UNLOCK_BUILDING", target: "paper_mill" },
      { type: "UNLOCK_BUILDING", target: "printing_press" },
      { type: "UNLOCK_BUILDING", target: "university" },
    ],
  },
  glass_and_optics: {
    id: "glass_and_optics",
    name: "Венецианское стекло и Оптика",
    era: 2,
    prerequisites: ["blast_furnace_cast_iron", "papermaking_and_printing"],
    requirements: {
      minPopulation: 60,
      producedStats: {
        pig_iron: 80,
        books: 40,
      },
      researchCost: {
        bricks: 40,
        cast_iron_goods: 15,
        blueprints: 15,
      },
      researchTime: 80,
    },
    effects: [
      { type: "UNLOCK_BUILDING", target: "sand_quarry" },
      { type: "UNLOCK_BUILDING", target: "glassworks" },
      { type: "UNLOCK_BUILDING", target: "optician" },
    ],
  },
  ocean_navigation_carracks: {
    id: "ocean_navigation_carracks",
    name: "Океанская навигация и Каракки",
    era: 2,
    prerequisites: ["shipbuilding_and_trade", "glass_and_optics"],
    requirements: {
      minPopulation: 64,
      producedStats: {
        planks: 240,
        glass: 40,
      },
      researchCost: {
        planks: 50,
        cast_iron_goods: 20,
        blueprints: 15,
      },
      researchTime: 80,
    },
    effects: [
      {
        type: "FLEET_UPGRADE",
        shipAwayDuration: 35,
        tradeVolumeMultiplier: 2,
      },
    ],
  },
  gunpowder_and_alchemy: {
    id: "gunpowder_and_alchemy",
    name: "Пороховые мельницы и Алхимия",
    era: 2,
    prerequisites: ["glass_and_optics"],
    requirements: {
      minPopulation: 70,
      producedStats: {
        glass: 50,
        charcoal: 250,
      },
      researchCost: {
        glass: 20,
        cast_iron_goods: 25,
        blueprints: 25,
      },
      researchTime: 90,
    },
    effects: [
      { type: "UNLOCK_BUILDING", target: "saltpeter_works" },
      { type: "UNLOCK_BUILDING", target: "sulfur_mine" },
      { type: "UNLOCK_BUILDING", target: "powder_mill" },
    ],
  },
};
