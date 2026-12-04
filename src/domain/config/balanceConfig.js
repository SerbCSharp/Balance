export const BALANCE_CONFIG = {
    logistics: {
        baseCartSpeed: 2.0, // Базовая скорость возчика (тайлов в секунду)
    },
    buildings: {
        lumberjack: {
            inputResource: null,
            outputResource: 'wood',
            cycleTime: 2,     // секунд на цикл
            maxBuffer: 5,     // вместимость внутреннего склада
        },
        sawmill: {
            inputResource: 'wood',
            outputResource: 'planks',
            cycleTime: 3,
            maxBuffer: 5,
        }
    }
};
