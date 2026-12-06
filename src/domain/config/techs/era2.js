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
      { type: "UNLOCK_BUILDING", target: "foundry" },
    ],
  },
  textile_manufactories: {
    id: "textile_manufactories",
    name: "Суконные мануфактуры и Городские кварталы",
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
      { type: "UNLOCK_BUILDING", target: "burgher_house" },
    ],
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
