export const ERA1_BUILDINGS = {
  // --- 1. ЛЕСОЗАГОТОВКА И КАМЕНЬ ---
  lumberjack: {
    name: "Хижина дровосека",
    buildCost: { wood: 8 },
    inputs: {},
    outputs: { wood: 2 },
    workersRequired: 2,
    cycleTime: 8, // 15.0 дерева/мин
    wearRate: 0.002,
    repairResource: "wood",
  },
  saw_pit: {
    name: "Пильная яма",
    buildCost: { wood: 10, stone: 4 },
    inputs: { wood: 1 },
    outputs: { planks: 1 },
    workersRequired: 2,
    cycleTime: 8, // 7.5 дерева/мин -> 7.5 досок/мин (1 дровосек кормит 2 пильные ямы)
    wearRate: 0.0025,
    repairResource: "planks",
  },
  quarry: {
    name: "Каменоломня",
    buildCost: { planks: 12, iron_tools: 2 },
    inputs: {},
    outputs: { stone: 1 },
    workersRequired: 4,
    cycleTime: 10, // 6.0 камня/мин
    wearRate: 0.003,
    repairResource: "iron_tools",
  },

  // --- 2. ТРЕХПОЛЬЕ И ХЛЕБОПЕЧЕНИЕ ---
  grain_farm: {
    name: "Пахотное поле",
    buildCost: { planks: 10 },
    inputs: {},
    outputs: { grain: 2 },
    workersRequired: 3,
    cycleTime: 20, // 6.0 зерна/мин
    wearRate: 0.0012,
    repairResource: "wood",
  },
  water_mill: {
    name: "Водяная мельница",
    buildCost: { planks: 16, stone: 12 },
    inputs: { grain: 4 },
    outputs: { flour: 4 },
    workersRequired: 2,
    cycleTime: 10, // 24.0 зерна/мин -> 24.0 муки/мин (4 поля на 1 мельницу)
    wearRate: 0.002,
    repairResource: "planks",
  },
  bakery: {
    name: "Пекарня",
    buildCost: { planks: 8, stone: 14 },
    inputs: { flour: 4, wood: 1 },
    outputs: { bread: 5 },
    workersRequired: 2,
    cycleTime: 12, // 20.0 муки + 5.0 дров/мин -> 25.0 хлеба/мин (кормит 10 крестьянских дворов или 5 бюргерских домов)
    wearRate: 0.002,
    repairResource: "stone",
  },

  // --- 3. ГОНЧАРНОЕ ДЕЛО И КИРПИЧ ---
  clay_pit: {
    name: "Глиняный карьер",
    buildCost: { planks: 8 },
    inputs: {},
    outputs: { clay: 2 },
    workersRequired: 2,
    cycleTime: 10, // 12.0 глины/мин
    wearRate: 0.002,
    repairResource: "planks",
  },
  brick_kiln: {
    name: "Кирпичная печь",
    buildCost: { clay: 12, stone: 10 },
    inputs: { clay: 2, wood: 1 },
    outputs: { bricks: 2 },
    workersRequired: 3,
    cycleTime: 10, // 12.0 глины + 6.0 дров/мин -> 12.0 кирпича/мин
    wearRate: 0.0025,
    repairResource: "bricks",
  },

  // --- 4. СЫРОДУТНАЯ МЕТАЛЛУРГИЯ И КУЗНЕЧНОЕ ДЕЛО ---
  charcoal_burners: {
    name: "Углежоги",
    buildCost: { wood: 10 },
    inputs: { wood: 3 },
    outputs: { charcoal: 1 },
    workersRequired: 2,
    cycleTime: 8, // 22.5 дерева/мин -> 7.5 угля/мин (1.5 дровосека на 1 углежога)
    wearRate: 0.002,
    repairResource: "wood",
  },
  iron_mine: {
    name: "Железный рудник",
    buildCost: { planks: 16, wood: 12, iron_tools: 3 },
    inputs: {},
    outputs: { iron_ore: 1 },
    workersRequired: 4,
    cycleTime: 8, // 7.5 руды/мин
    wearRate: 0.0035,
    repairResource: "planks",
  },
  bloomery: {
    name: "Сыродутная печь (Домница)",
    buildCost: { bricks: 12, stone: 10 },
    inputs: { iron_ore: 2, charcoal: 2 },
    outputs: { iron: 1 },
    workersRequired: 3,
    cycleTime: 16, // 7.5 руды + 7.5 угля/мин -> 3.75 кричного железа/мин
    wearRate: 0.003,
    repairResource: "bricks",
  },
  blacksmith: {
    name: "Кузница",
    buildCost: { bricks: 10, stone: 8 },
    inputs: { iron: 1, charcoal: 1 },
    outputs: { iron_tools: 2 },
    workersRequired: 2,
    cycleTime: 16, // 3.75 железа + 3.75 угля/мин -> 7.5 инструментов/мин
    wearRate: 0.0025,
    repairResource: "iron",
  },

  // --- 5. МОНАСТЫРСКАЯ ГРАМОТНОСТЬ И СКРИПТОРИИ ---
  sheep_farm: {
    name: "Овчарня",
    buildCost: { planks: 12, wood: 8 },
    inputs: { grain: 1 },
    outputs: { hides: 1, wool: 1 },
    workersRequired: 2,
    cycleTime: 15, // 4.0 зерна/мин -> 4.0 шкур + 4.0 шерсти/мин
    wearRate: 0.0015,
    repairResource: "planks",
  },
  parchment_maker: {
    name: "Мастерская пергамента",
    buildCost: { planks: 10, stone: 6 },
    inputs: { hides: 1 },
    outputs: { parchment: 2 },
    workersRequired: 1,
    cycleTime: 15, // 4.0 шкур/мин -> 8.0 пергамента/мин
    wearRate: 0.0015,
    repairResource: "planks",
  },
  monastery_scriptorium: {
    name: "Монастырский скрипторий",
    buildCost: { bricks: 16, stone: 14, planks: 10 },
    inputs: { parchment: 1, bread: 1 },
    outputs: { manuscripts: 1 },
    workersRequired: 2,
    cycleTime: 20, // 3.0 пергамента + 3.0 хлеба/мин -> 3.0 манускриптов/мин
    wearRate: 0.001,
    repairResource: "bricks",
  },
};
