import { BASE_BUILDINGS } from "./buildings/base.js";
import { ERA1_BUILDINGS } from "./buildings/era1.js";
import { ERA2_BUILDINGS } from "./buildings/era2.js";

export const BALANCE_CONFIG = {
  baseCartSpeed: 1.5,
  storageCapacityPerResource: 100,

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
      speedMultiplier: 1.5,
      wearRate: 0.0008,
      repairResource: "stone",
    },
  },

  startingResources: {
    wood: 100,
    planks: 50,
    stone: 35,
    iron_tools: 12,
    bread: 40,
  },

  maintenance: {
    routineThreshold: 90,
    criticalThreshold: 60,
    shutdownThreshold: 25,
    repairAmount: 10,
  },

  consumerGoods: ["bread", "clothes"],

  buildings: {
    ...BASE_BUILDINGS,
    ...ERA1_BUILDINGS,
    ...ERA2_BUILDINGS,
  },
};
