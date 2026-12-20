export const ERA3_BUILDINGS = {
  // --- 1. УГОЛЬ, КОКСОВАНИЕ И КОКСОВАЯ ДОМНА ---
  coal_mine: {
    name: "Угольная шахта",
    buildCost: { planks: 24, bricks: 16, iron_tools: 6 },
    inputs: {},
    modernInputs: {
      afterTech: "industrial_chemistry",
      inputs: { chemicals: 1 },
    },
    outputs: { coal: 3 },
    workersRequired: 5,
    cycleTime: 10,
    requiresDeposit: "coal",
    wearRate: 0.0035,
    repairResource: "planks",
  },
  coking_plant: {
    name: "Коксовая батарея",
    buildCost: { bricks: 28, stone: 20, cast_iron_goods: 8 },
    inputs: { coal: 4 },
    outputs: { coke: 3 },
    workersRequired: 3,
    cycleTime: 12,
    wearRate: 0.003,
    repairResource: "bricks",
    obsoleteAfterTech: "hydrogen_metallurgy",
  },
  coke_blast_furnace: {
    name: "Коксовая домна",
    buildCost: { bricks: 32, stone: 24, cast_iron_goods: 10 },
    inputs: { iron_ore: 4, coke: 2 },
    outputs: { pig_iron: 5 },
    workersRequired: 4,
    cycleTime: 12,
    wearRate: 0.003,
    repairResource: "bricks",
    obsoleteAfterTech: "hydrogen_metallurgy",
  },

  // --- 2. ПАРОВАЯ ТЯГА И ЛЕСОПИЛЕНИЕ ---
  steam_engine_works: {
    name: "Паромашинный завод",
    buildCost: { bricks: 30, planks: 20, cast_iron_goods: 14 },
    inputs: { cast_iron_goods: 3, coke: 1 },
    modernInputs: {
      afterTech: "hydrogen_metallurgy",
      inputs: { cast_iron_goods: 3, hydrogen: 1 },
    },
    outputs: { steam_engines: 1 },
    workersRequired: 5,
    cycleTime: 18,
    wearRate: 0.003,
    repairResource: "cast_iron_goods",
    visualStages: [{ afterTech: "hydrogen_metallurgy", model: "futuristic" }],
    stageNames: [
      {
        afterTech: "hydrogen_metallurgy",
        nameKey: "steam_engine_works_futuristic",
      },
    ],
  },
  steam_sawmill: {
    name: "Паровая лесопилка",
    buildCost: { bricks: 22, planks: 18, cast_iron_goods: 8 },
    inputs: { wood: 3, coal: 1 },
    outputs: { planks: 5 },
    workersRequired: 3,
    cycleTime: 8,
    wearRate: 0.0025,
    repairResource: "cast_iron_goods",
  },

  // --- 3. БЕССЕМЕРОВСКАЯ СТАЛЬ ---
  steelworks: {
    name: "Бессемеровский цех",
    buildCost: { bricks: 38, stone: 26, steam_engines: 4 },
    inputs: { pig_iron: 4, coke: 2 },
    modernInputs: {
      afterTech: "hydrogen_metallurgy",
      inputs: { pig_iron: 4, hydrogen: 2 },
    },
    outputs: { steel: 4 },
    workersRequired: 4,
    cycleTime: 10,
    wearRate: 0.0035,
    repairResource: "bricks",
    visualStages: [{ afterTech: "hydrogen_metallurgy", model: "futuristic" }],
    stageNames: [
      { afterTech: "hydrogen_metallurgy", nameKey: "steelworks_futuristic" },
    ],
  },

  // --- 4. ПРОМЫШЛЕННАЯ ХИМИЯ И УДОБРЕНИЯ ---
  chemical_plant: {
    name: "Химический завод",
    buildCost: { bricks: 30, glass: 16, steel: 10 },
    inputs: { sulfur: 2, saltpeter: 2, coal: 1 },
    outputs: { chemicals: 3 },
    workersRequired: 3,
    cycleTime: 12,
    wearRate: 0.0035,
    repairResource: "glass",
  },
  fertilizer_factory: {
    name: "Туковый завод",
    buildCost: { bricks: 26, planks: 18, steel: 8 },
    inputs: { chemicals: 2, saltpeter: 2 },
    outputs: { fertilizer: 3 },
    workersRequired: 3,
    cycleTime: 12,
    serviceRadius: 4,
    wearRate: 0.003,
    repairResource: "bricks",
  },
};
