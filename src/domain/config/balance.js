import { BASE_BUILDINGS } from "./buildings/base.js";
import { ERA1_BUILDINGS } from "./buildings/era1.js";
import { ERA2_BUILDINGS } from "./buildings/era2.js";
import { ERA3_BUILDINGS } from "./buildings/era3.js";
import { ERA4_BUILDINGS } from "./buildings/era4.js";
import { ERA5_BUILDINGS } from "./buildings/era5.js";
import { ERA6_BUILDINGS } from "./buildings/era6.js";

export const BALANCE_CONFIG = {
  gridSize: { width: 54, height: 54 },
  baseCartSpeed: 1.4,
  storageCapacityPerResource: 100,
  demolishRefundRatio: 0.5,

  logistics: {
    bufferCycles: 3, // Базовая вместимость буфера завода в циклах (масштабируется кузовом транспорта)
    restockThresholdCycles: 2, // Порог заказа сырья со склада в циклах
    minConditionSpeedFactor: 0.5, // Минимальная скорость на полностью разбитой дороге (50%)
  },

  roads: {
    dirt_road: {
      name: "Грунтовая дорога",
      buildCost: { wood: 1 },
      demolishRefund: {},
      speedMultiplier: 1.0,
      wearRate: 0.0005,
      repairResource: "wood",
    },
    cobblestone_road: {
      name: "Мощеный тракт",
      buildCost: { stone: 2 },
      demolishRefund: { stone: 1 },
      speedMultiplier: 1.35,
      wearRate: 0.0008,
      repairResource: "stone",
    },
    asphalt_road: {
      name: "Асфальтовое шоссе",
      buildCost: { stone: 2, oil: 1 },
      demolishRefund: { stone: 1 },
      speedMultiplier: 1.65,
      wearRate: 0.0006,
      repairResource: "oil",
    },
  },

  startingResources: {
    wood: 100,
    planks: 50,
    stone: 35,
    iron_tools: 12,
    bread: 75,
  },

  maintenance: {
    routineThreshold: 90,
    criticalThreshold: 60,
    criticalPenaltyMultiplier: 0.5, // Снижение темпа работы вдвое при критическом износе (< 60%)
    shutdownThreshold: 25,
    repairAmount: 10,
  },

  consumerGoods: ["bread", "clothes"],

  luxuryGoods: {
    books: { afterTech: "papermaking_and_printing" },
    glass: { afterTech: "glass_and_optics" },
    microchips: { afterTech: "electronics" },
  },

  prosperity: {
    maxResearchBonus: 0.25,
    maxProductionBonus: 0.15,
  },

  buildings: {
    ...BASE_BUILDINGS,
    ...ERA1_BUILDINGS,
    ...ERA2_BUILDINGS,
    ...ERA3_BUILDINGS,
    ...ERA4_BUILDINGS,
    ...ERA5_BUILDINGS,
    ...ERA6_BUILDINGS,
  },
};
