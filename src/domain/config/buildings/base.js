export const BASE_BUILDINGS = {
  warehouse: {
    name: "Амбар и Склад",
    isStorage: true,
    buildCost: { planks: 15, stone: 10 },
    serviceRadius: 8, // Евклидов радиус логистики (диаметр 17 тайлов)
    wearRate: 0.001,
    repairResource: "planks",
  },
  market: {
    name: "Рыночная площадь",
    isMarket: true,
    buildCost: { wood: 10, planks: 6 },
    serviceRadius: 6, // Евклидов радиус обслуживания домов (диаметр 13 тайлов)
    storageCapacity: 100, // Вместимость прилавков для потребительских товаров
    restockThresholdRatio: 0.5, // Пополнять прилавок, когда запасов меньше 50%
    restockBatchSize: 20, // Размер одной партии доставки со склада на рынок
    wearRate: 0.0015,
    repairResource: "wood",
  },
  peasant_house: {
    name: "Крестьянский двор",
    isResidential: true,
    buildCost: { wood: 8, planks: 6 },
    inputs: { bread: 1 },
    outputs: {},
    populationCapacity: 4,
    cycleTime: 24, // 2.5 хлеба/мин на двор (забирается жителями с рынка)
    wearRate: 0.0012,
    repairResource: "wood",
  },
  burgher_house: {
    name: "Бюргерский дом",
    isResidential: true,
    buildCost: { bricks: 16, planks: 12, glass: 4 },
    inputs: { bread: 2, clothes: 1 },
    outputs: {},
    populationCapacity: 10,
    cycleTime: 24, // 5.0 хлеба/мин и 2.5 одежды/мин (забирается жителями с рынка)
    wearRate: 0.0015,
    repairResource: "bricks",
  },
};
