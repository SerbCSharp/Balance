export const ERA2_BUILDINGS = {
  // --- 1. ДОМЕННЫЙ ПРОЦЕСС, ПЕРЕДЕЛ И ЛИТЬЕ ЧУГУНА ---
  blast_furnace: {
    name: "Доменная печь",
    buildCost: { bricks: 25, stone: 20, iron_tools: 8 },
    inputs: { iron_ore: 3, charcoal: 3 },
    outputs: { pig_iron: 3 },
    workersRequired: 4,
    cycleTime: 12, // 15.0 руды + 15.0 угля/мин -> 15.0 чугуна/мин
    wearRate: 0.003,
    repairResource: "bricks",
  },
  finery_forge: {
    name: "Кричный горн",
    buildCost: { bricks: 16, stone: 12, iron_tools: 4 },
    inputs: { pig_iron: 2, charcoal: 1 },
    outputs: { iron: 3 },
    workersRequired: 2,
    cycleTime: 12, // 10.0 чугуна + 5.0 угля/мин -> 15.0 ковкого железа/мин
    wearRate: 0.0025,
    repairResource: "bricks",
  },
  foundry: {
    name: "Литейный двор",
    buildCost: { bricks: 18, planks: 12, iron_tools: 6 },
    inputs: { pig_iron: 2, charcoal: 1 },
    outputs: { cast_iron_goods: 3 },
    workersRequired: 3,
    cycleTime: 12, // 10.0 чугуна + 5.0 угля/мин -> 15.0 литья/мин
    wearRate: 0.0025,
    repairResource: "pig_iron",
  },

  // --- 2. СУКОННЫЕ И ХЛОПКОВЫЕ МАНУФАКТУРЫ ---
  fulling_mill: {
    name: "Сукновальня",
    buildCost: { planks: 16, stone: 12, iron_tools: 4 },
    inputs: { wool: 2 },
    outputs: { broadcloth: 2 },
    workersRequired: 2,
    cycleTime: 15, // 8.0 шерсти/мин -> 8.0 сукна/мин
    wearRate: 0.002,
    repairResource: "planks",
  },
  weaver_manufactory: {
    name: "Ткацкая мануфактура",
    buildCost: { bricks: 16, planks: 14, iron_tools: 5 },
    inputs: { broadcloth: 2 },
    outputs: { clothes: 3 },
    workersRequired: 3,
    cycleTime: 15, // 8.0 сукна/мин -> 12.0 одежды/мин
    wearRate: 0.002,
    repairResource: "planks",
  },
  cotton_mill: {
    name: "Хлопковая мануфактура",
    buildCost: { bricks: 16, planks: 14, iron_tools: 5 },
    inputs: { cotton: 3 },
    outputs: { clothes: 4 },
    workersRequired: 3,
    cycleTime: 15, // 12.0 привозного хлопка/мин -> 16.0 одежды/мин
    wearRate: 0.002,
    repairResource: "planks",
  },

  // --- 3. БУМАЖНЫЕ МЕЛЬНИЦЫ И КНИГОПЕЧАТАНИЕ ---
  paper_mill: {
    name: "Бумажная мельница",
    buildCost: { planks: 18, stone: 14, iron_tools: 5 },
    inputs: { wood: 2, wool: 1 },
    outputs: { paper: 4 },
    workersRequired: 3,
    cycleTime: 12, // 10.0 дерева + 5.0 шерсти/мин -> 20.0 бумаги/мин
    wearRate: 0.002,
    repairResource: "planks",
  },
  printing_press: {
    name: "Печатный двор",
    buildCost: { bricks: 16, planks: 12, cast_iron_goods: 6 },
    inputs: { paper: 3, pig_iron: 1 },
    outputs: { books: 3 },
    workersRequired: 3,
    cycleTime: 12, // 15.0 бумаги + 5.0 чугуна/мин -> 15.0 книг/мин
    wearRate: 0.0025,
    repairResource: "cast_iron_goods",
  },
  university: {
    name: "Университет",
    buildCost: { bricks: 35, stone: 30, planks: 25, cast_iron_goods: 5 },
    inputs: { books: 2, bread: 2 },
    outputs: { blueprints: 2 },
    workersRequired: 4,
    cycleTime: 15, // 8.0 книг + 8.0 хлеба/мин -> 8.0 чертежей/мин
    wearRate: 0.001,
    repairResource: "bricks",
  },

  // --- 4. ВЕНЕЦИАНСКОЕ СТЕКЛО И ОПТИКА ---
  sand_quarry: {
    name: "Песчаный карьер",
    buildCost: { planks: 10, iron_tools: 2 },
    inputs: {},
    outputs: { sand: 2 },
    workersRequired: 2,
    cycleTime: 8, // 15.0 песка/мин
    wearRate: 0.002,
    repairResource: "planks",
  },
  glassworks: {
    name: "Стеклодувная мастерская",
    buildCost: { bricks: 16, stone: 12, iron_tools: 4 },
    inputs: { sand: 3, charcoal: 2 },
    outputs: { glass: 2 },
    workersRequired: 3,
    cycleTime: 12, // 15.0 песка + 10.0 угля/мин -> 10.0 стекла/мин
    wearRate: 0.003,
    repairResource: "bricks",
  },
  optician: {
    name: "Оптическая мастерская",
    buildCost: { bricks: 14, planks: 12, cast_iron_goods: 4 },
    inputs: { glass: 2, cast_iron_goods: 1 },
    outputs: { lenses: 2 },
    workersRequired: 2,
    cycleTime: 15, // 8.0 стекла + 4.0 литья/мин -> 8.0 линз/мин
    wearRate: 0.002,
    repairResource: "glass",
  },

  // --- 5. ПОРОХОВЫЕ МЕЛЬНИЦЫ И АЛХИМИЯ ---
  saltpeter_works: {
    name: "Селитряная варница",
    buildCost: { planks: 14, bricks: 10, iron_tools: 4 },
    inputs: { wood: 2 },
    outputs: { saltpeter: 3 },
    workersRequired: 2,
    cycleTime: 12, // 10.0 дерева/мин -> 15.0 селитры/мин
    wearRate: 0.0025,
    repairResource: "planks",
  },
  sulfur_mine: {
    name: "Серный рудник",
    buildCost: { planks: 18, iron_tools: 6 },
    inputs: {},
    outputs: { sulfur: 1 },
    workersRequired: 4,
    cycleTime: 12, // 5.0 серы/мин
    wearRate: 0.0035,
    repairResource: "iron_tools",
  },
  powder_mill: {
    name: "Пороховая мельница",
    buildCost: { stone: 20, planks: 14, cast_iron_goods: 5 },
    inputs: { saltpeter: 3, charcoal: 1, sulfur: 1 },
    outputs: { gunpowder: 3 },
    workersRequired: 3,
    cycleTime: 12, // 15.0 селитры + 5.0 угля + 5.0 серы/мин -> 15.0 пороха/мин
    wearRate: 0.0035,
    repairResource: "stone",
  },
};
