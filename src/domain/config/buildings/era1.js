export const ERA1_BUILDINGS = {
  // --- 1. ЛЕСОЗАГОТОВКА И КАМЕНЬ ---
  lumberjack: {
    name: "Хижина дровосека",
    buildCost: { wood: 8 },
    inputs: {},
    outputs: { wood: 2 },
    workersRequired: 2,
    cycleTime: 8,
    preferForest: true,
    forestBonus: 1.3,
    offForestFactor: 0.65,
    wearRate: 0.002,
    repairResource: "wood",
    visualStages: [
      { afterTech: "steam_power", model: "industrial" },
      { afterTech: "electrification", model: "modern" },
    ],
    stageNames: [
      { afterTech: "steam_power", nameKey: "lumberjack_industrial" },
      { afterTech: "electrification", nameKey: "lumberjack_modern" },
    ],
  },
  saw_pit: {
    name: "Пильная яма",
    buildCost: { wood: 10, stone: 4 },
    inputs: { wood: 1 },
    outputs: { planks: 1 },
    workersRequired: 2,
    cycleTime: 8,
    wearRate: 0.0025,
    repairResource: "planks",
    obsoleteAfterTech: "steam_power",
  },
  quarry: {
    name: "Каменоломня",
    buildCost: { planks: 12, iron_tools: 2 },
    inputs: {},
    modernInputs: [
      { afterTech: "coal_and_coking", inputs: { gunpowder: 1 } },
      { afterTech: "industrial_chemistry", inputs: { chemicals: 1 } },
    ],
    outputs: { stone: 1 },
    workersRequired: 4,
    cycleTime: 10,
    wearRate: 0.003,
    repairResource: "iron_tools",
    visualStages: [
      { afterTech: "improved_kilns_and_guilds", model: "industrial" },
      { afterTech: "electrification", model: "modern" },
    ],
  },

  // --- 2. ТРЕХПОЛЬЕ И ХЛЕБОПЕЧЕНИЕ ---
  grain_farm: {
    name: "Пахотное поле",
    buildCost: { planks: 10 },
    inputs: {},
    outputs: { grain: 2 },
    workersRequired: 3,
    cycleTime: 20,
    preferDeposit: "fertile",
    depositBonus: 1.35,
    offDepositFactor: 0.7,
    wearRate: 0.0012,
    repairResource: "wood",
    visualStages: [
      { afterTech: "agronomy_and_windmills", model: "industrial" },
      { afterTech: "petrochemistry", model: "modern" },
    ],
    stageNames: [{ afterTech: "petrochemistry", nameKey: "grain_farm_modern" }],
  },
  water_mill: {
    name: "Водяная мельница",
    buildCost: { planks: 16, stone: 12 },
    inputs: { grain: 4 },
    outputs: { flour: 4 },
    workersRequired: 2,
    cycleTime: 10,
    wearRate: 0.002,
    repairResource: "planks",
    obsoleteAfterTech: "agronomy_and_windmills",
  },
  bakery: {
    name: "Пекарня",
    buildCost: { planks: 8, stone: 14 },
    inputs: { flour: 4, wood: 1 },
    outputs: { bread: 5 },
    workersRequired: 2,
    cycleTime: 12,
    wearRate: 0.002,
    repairResource: "stone",
    visualStages: [
      { afterTech: "agronomy_and_windmills", model: "industrial" },
      { afterTech: "electrification", model: "modern" },
    ],
    stageNames: [{ afterTech: "electrification", nameKey: "bakery_modern" }],
  },

  // --- 3. ГОНЧАРНОЕ ДЕЛО И КИРПИЧ ---
  clay_pit: {
    name: "Глиняный карьер",
    buildCost: { planks: 8 },
    inputs: {},
    outputs: { clay: 2 },
    workersRequired: 2,
    cycleTime: 10,
    wearRate: 0.002,
    repairResource: "planks",
    visualStages: [{ afterTech: "electrification", model: "modern" }],
  },
  brick_kiln: {
    name: "Кирпичная печь",
    buildCost: { clay: 12, stone: 10 },
    inputs: { clay: 2, wood: 1 },
    outputs: { bricks: 2 },
    workersRequired: 3,
    cycleTime: 10,
    wearRate: 0.0025,
    repairResource: "bricks",
    visualStages: [
      { afterTech: "improved_kilns_and_guilds", model: "industrial" },
    ],
  },

  // --- 4. СЫРОДУТНАЯ МЕТАЛЛУРГИЯ И КУЗНЕЧНОЕ ДЕЛО ---
  charcoal_burners: {
    name: "Углежоги",
    buildCost: { wood: 10 },
    inputs: { wood: 3 },
    outputs: { charcoal: 1 },
    workersRequired: 2,
    cycleTime: 8,
    wearRate: 0.002,
    repairResource: "wood",
    obsoleteAfterTech: "steam_power",
  },
  iron_mine: {
    name: "Железный рудник",
    buildCost: { planks: 16, wood: 12, iron_tools: 3 },
    inputs: {},
    modernInputs: [
      { afterTech: "coal_and_coking", inputs: { gunpowder: 1 } },
      { afterTech: "industrial_chemistry", inputs: { chemicals: 1 } },
    ],
    outputs: { iron_ore: 1 },
    workersRequired: 4,
    cycleTime: 8,
    requiresDeposit: "iron",
    wearRate: 0.0035,
    repairResource: "planks",
    visualStages: [
      { afterTech: "steam_power", model: "industrial" },
      { afterTech: "electrification", model: "modern" },
    ],
  },
  bloomery: {
    name: "Сыродутная печь (Домница)",
    buildCost: { bricks: 12, stone: 10 },
    inputs: { iron_ore: 2, charcoal: 2 },
    outputs: { iron: 1 },
    workersRequired: 3,
    cycleTime: 16,
    wearRate: 0.003,
    repairResource: "bricks",
    obsoleteAfterTech: "blast_furnace_cast_iron",
  },
  blacksmith: {
    name: "Кузница",
    buildCost: { bricks: 10, stone: 8 },
    inputs: { iron: 1, charcoal: 1 },
    modernInputs: [
      { afterTech: "steam_power", inputs: { iron: 1, coke: 1 } },
      { afterTech: "hydrogen_metallurgy", inputs: { iron: 1, hydrogen: 1 } },
    ],
    outputs: { iron_tools: 2 },
    workersRequired: 2,
    cycleTime: 16,
    wearRate: 0.0025,
    repairResource: "iron",
    visualStages: [
      { afterTech: "steam_power", model: "industrial" },
      { afterTech: "electrification", model: "modern" },
      { afterTech: "hydrogen_metallurgy", model: "futuristic" },
    ],
    stageNames: [
      { afterTech: "steam_power", nameKey: "blacksmith_industrial" },
      { afterTech: "electrification", nameKey: "blacksmith_modern" },
      { afterTech: "hydrogen_metallurgy", nameKey: "blacksmith_futuristic" },
    ],
  },

  // --- 5. МОНАСТЫРСКАЯ ГРАМОТНОСТЬ И СКРИПТОРИИ ---
  sheep_farm: {
    name: "Овчарня",
    buildCost: { planks: 12, wood: 8 },
    inputs: { grain: 1 },
    outputs: { hides: 1, wool: 1 },
    workersRequired: 2,
    cycleTime: 15,
    wearRate: 0.0015,
    repairResource: "planks",
    visualStages: [
      { afterTech: "steam_power", model: "industrial" },
      { afterTech: "electrification", model: "modern" },
    ],
    stageNames: [
      { afterTech: "electrification", nameKey: "sheep_farm_modern" },
    ],
  },
  parchment_maker: {
    name: "Мастерская пергамента",
    buildCost: { planks: 10, stone: 6 },
    inputs: { hides: 1 },
    outputs: { parchment: 2 },
    workersRequired: 1,
    cycleTime: 15,
    wearRate: 0.0015,
    repairResource: "planks",
    obsoleteAfterTech: "papermaking_and_printing",
  },
  monastery_scriptorium: {
    name: "Монастырский скрипторий",
    buildCost: { bricks: 16, stone: 14, planks: 10 },
    inputs: { parchment: 1, bread: 1 },
    outputs: { manuscripts: 1 },
    workersRequired: 2,
    cycleTime: 20,
    wearRate: 0.001,
    repairResource: "bricks",
    obsoleteAfterTech: "papermaking_and_printing",
  },

  // --- 6. МОРСКАЯ ТОРГОВЛЯ ---
  trading_pier: {
    name: "Торговый причал",
    kind: "pier",
    requiresBeach: true,
    buildCost: { planks: 24, stone: 12, iron_tools: 3 },
    shipDockDuration: 60,
    shipAwayDuration: 75,
    visualStages: [
      { afterTech: "bessemer_steel", model: "industrial" },
      { afterTech: "petrochemistry", model: "modern" },
    ],
    stageNames: [
      { afterTech: "bessemer_steel", nameKey: "trading_pier_industrial" },
      { afterTech: "petrochemistry", nameKey: "trading_pier_modern" },
    ],
    tradeOffers: [
      // Ранний средневековый бартер (устаревает с выходом в океан)
      {
        id: "planks_to_bread",
        give: { planks: 15 },
        receive: { bread: 4 },
        obsoleteAfterTech: "ocean_navigation_carracks",
      },
      {
        id: "stone_to_tools",
        give: { stone: 12 },
        receive: { iron_tools: 2 },
        obsoleteAfterTech: "ocean_navigation_carracks",
      },
      {
        id: "bricks_to_iron",
        give: { bricks: 10 },
        receive: { iron: 2 },
        obsoleteAfterTech: "ocean_navigation_carracks",
      },
      {
        id: "wool_to_parchment",
        give: { wool: 8 },
        receive: { parchment: 3 },
        obsoleteAfterTech: "papermaking_and_printing",
      },
      {
        id: "hides_to_bread",
        give: { hides: 8 },
        receive: { bread: 3 },
        obsoleteAfterTech: "ocean_navigation_carracks",
      },

      // Постоянный экспорт шкур в обмен на зерно (со II эпохи до конца игры)
      {
        id: "hides_to_grain",
        give: { hides: 8 },
        receive: { grain: 10 },
        requiredTech: "ocean_navigation_carracks",
      },

      // Импорт хлопка для мануфактур
      {
        id: "bricks_to_cotton",
        give: { bricks: 10 },
        receive: { cotton: 8 },
        requiredTech: "textile_manufactories",
      },
      {
        id: "planks_to_cotton",
        give: { planks: 14 },
        receive: { cotton: 8 },
        requiredTech: "textile_manufactories",
      },

      // Импорт вулканической серы (Сицилия / Исландия)
      {
        id: "broadcloth_to_sulfur",
        give: { broadcloth: 6 },
        receive: { sulfur: 4 },
        requiredTech: "gunpowder_and_alchemy",
      },
      {
        id: "books_to_sulfur",
        give: { books: 4 },
        receive: { sulfur: 5 },
        requiredTech: "gunpowder_and_alchemy",
      },
      {
        id: "glass_to_sulfur",
        give: { glass: 4 },
        receive: { sulfur: 4 },
        requiredTech: "gunpowder_and_alchemy",
      },

      // Утилизация устаревающих запасов Эпохи I–II
      {
        id: "parchment_to_bread",
        give: { parchment: 6 },
        receive: { bread: 5 },
        requiredTech: "papermaking_and_printing",
      },
      {
        id: "manuscripts_to_books",
        give: { manuscripts: 4 },
        receive: { books: 2 },
        requiredTech: "papermaking_and_printing",
      },
      {
        id: "charcoal_to_grain",
        give: { charcoal: 10 },
        receive: { grain: 12 },
        requiredTech: "coal_and_coking",
      },

      // Океанская торговля каракками (Эпоха II)
      {
        id: "glass_to_cotton",
        give: { glass: 4 },
        receive: { cotton: 10 },
        requiredTech: "ocean_navigation_carracks",
      },
      {
        id: "books_to_grain",
        give: { books: 4 },
        receive: { grain: 24 },
        requiredTech: "ocean_navigation_carracks",
      },
      {
        id: "casting_to_tools",
        give: { cast_iron_goods: 4 },
        receive: { iron_tools: 6 },
        requiredTech: "ocean_navigation_carracks",
      },
      {
        id: "gunpowder_to_cotton",
        give: { gunpowder: 4 },
        receive: { cotton: 12 },
        requiredTech: "ocean_navigation_carracks",
      },
      // Индустриальная торговля (Эпоха III)
      {
        id: "pig_iron_to_tools",
        give: { pig_iron: 4 },
        receive: { iron_tools: 5 },
        requiredTech: "bessemer_steel",
      },
      {
        id: "steel_to_coal",
        give: { steel: 3 },
        receive: { coal: 8 },
        requiredTech: "bessemer_steel",
      },
      {
        id: "fertilizer_to_grain",
        give: { fertilizer: 4 },
        receive: { grain: 32 },
        requiredTech: "industrial_chemistry",
      },
      {
        id: "fertilizer_to_cotton",
        give: { fertilizer: 4 },
        receive: { cotton: 16 },
        requiredTech: "industrial_chemistry",
      },
      // Современная торговля (Эпохи IV–V)
      {
        id: "polymers_to_cotton",
        give: { polymers: 3 },
        receive: { cotton: 18 },
        requiredTech: "petrochemistry",
      },
      {
        id: "motors_to_grain",
        give: { electric_motors: 2 },
        receive: { grain: 40 },
        requiredTech: "electrification",
      },
      {
        id: "composites_to_cotton",
        give: { composites: 2 },
        receive: { cotton: 20 },
        requiredTech: "robotics_and_composites",
      },
      {
        id: "robots_to_bread",
        give: { robots: 1 },
        receive: { bread: 28 },
        requiredTech: "robotics_and_composites",
      },
      {
        id: "lithium_to_oil",
        give: { lithium: 3 },
        receive: { oil: 16 },
        requiredTech: "green_energy_and_drones",
      },
    ],
    wearRate: 0.002,
    repairResource: "planks",
  },
};
