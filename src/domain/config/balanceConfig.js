export const BALANCE_CONFIG = {
    baseCartSpeed: 1.5,
    startingScience: 200,

    roads: {
        dirt_road: {
            name: 'Грунтовая тропа',
            buildCost: { wood: 1 }
        }
    },

    startingResources: {
        wood: 40,
        planks: 25,
        stone: 20
    },

    maintenance: {
        routineThreshold: 90,
        criticalThreshold: 60,
        shutdownThreshold: 25,
        repairAmount: 10
    },

    buildings: {
        warehouse: {
            name: 'Склад',
            isStorage: true,
            buildCost: { planks: 15, stone: 10 },
            wearRate: 0.001,
            repairResource: 'planks'
        },

        // 1. Обработка дерева и камня (Стартовая)
        lumberjack: {
            name: 'Лесоруб',
            buildCost: { wood: 8 },
            inputs: {},
            outputs: { wood: 1 },
            cycleTime: 6,
            wearRate: 0.002,
            repairResource: 'wood'
        },
        sawmill: {
            name: 'Лесопилка',
            buildCost: { wood: 12, stone: 6 },
            inputs: { wood: 2 },
            outputs: { planks: 1 },
            cycleTime: 8,
            wearRate: 0.0025,
            repairResource: 'planks'
        },
        quarry: {
            name: 'Каменоломня',
            buildCost: { planks: 10 },
            inputs: {},
            outputs: { stone: 1 },
            cycleTime: 8,
            wearRate: 0.003,
            repairResource: 'planks'
        },
        house: {
            name: 'Жилой дом',
            buildCost: { planks: 10, stone: 5 },
            inputs: { bread: 1 },
            outputs: {},
            cycleTime: 24,
            wearRate: 0.0012,
            repairResource: 'planks'
        },

        // 2. Земледелие и ирригация
        grain_farm: {
            name: 'Зерновое поле',
            buildCost: { planks: 10 },
            inputs: {},
            outputs: { grain: 2 },
            cycleTime: 24,
            wearRate: 0.0015,
            repairResource: 'planks'
        },
        mill: {
            name: 'Мельница',
            buildCost: { planks: 8, stone: 12 },
            inputs: { grain: 2 },
            outputs: { flour: 2 },
            cycleTime: 8,
            wearRate: 0.002,
            repairResource: 'stone'
        },
        bakery: {
            name: 'Пекарня',
            buildCost: { planks: 8, stone: 10 },
            inputs: { flour: 2 },
            outputs: { bread: 3 },
            cycleTime: 4,
            wearRate: 0.002,
            repairResource: 'stone'
        },

        // 3. Гончарное дело и обжиг
        clay_pit: {
            name: 'Глиняный карьер',
            buildCost: { planks: 6 },
            inputs: {},
            outputs: { clay: 1 },
            cycleTime: 5,
            wearRate: 0.0025,
            repairResource: 'planks'
        },
        kiln: {
            name: 'Печь обжига',
            buildCost: { clay: 10, stone: 8 },
            inputs: { clay: 2, wood: 1 },
            outputs: { bricks: 2 },
            cycleTime: 10,
            wearRate: 0.0025,
            repairResource: 'clay'
        },

        // 5. Металлургия бронзы
        charcoal_pit: {
            name: 'Угольная яма',
            buildCost: { wood: 10 },
            inputs: { wood: 3 },
            outputs: { charcoal: 1 },
            cycleTime: 12,
            wearRate: 0.002,
            repairResource: 'wood'
        },
        copper_mine: {
            name: 'Медный рудник',
            buildCost: { planks: 14, wood: 10 },
            inputs: {},
            outputs: { copper_ore: 1 },
            cycleTime: 10,
            wearRate: 0.0035,
            repairResource: 'planks'
        },
        tin_mine: {
            name: 'Оловянный рудник',
            buildCost: { planks: 14, wood: 10 },
            inputs: {},
            outputs: { tin_ore: 1 },
            cycleTime: 12,
            wearRate: 0.0035,
            repairResource: 'planks'
        },
        bronze_foundry: {
            name: 'Бронзовая литейная',
            buildCost: { bricks: 12, stone: 10 },
            inputs: { copper_ore: 2, tin_ore: 1, charcoal: 2 },
            outputs: { bronze: 2 },
            cycleTime: 10,
            wearRate: 0.003,
            repairResource: 'bricks'
        },

        // 6. Письменность и Архивы
        scriptorium: {
            name: 'Скрипторий',
            buildCost: { planks: 10, bricks: 6 },
            inputs: { clay: 1 },
            outputs: { tablets: 1 },
            cycleTime: 6,
            wearRate: 0.0012,
            repairResource: 'planks'
        },
        scribe_school: {
            name: 'Школа писцов',
            buildCost: { planks: 12, bricks: 10 },
            inputs: { tablets: 1 },
            outputs: { science: 1 },
            cycleTime: 8,
            wearRate: 0.0012,
            repairResource: 'planks'
        }
    }
};
