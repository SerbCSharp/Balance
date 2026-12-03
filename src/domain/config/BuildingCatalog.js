import { getResourceName } from "./ResourceNames.js";

const RAW_CATALOG = [
  {
    type: "ROAD",
    name: "Дорога",
    desc: "Путь для тележек",
  },
  {
    type: "WAREHOUSE",
    name: "Склад",
    workersNeeded: 2,
    storageCapacity: 100,
    carrierCount: 6,
    buildCost: { brick: 6, iron: 2 },
    desc: "2 раб. → логистика и хранение (100 т/товар)",
  },
  {
    type: "MARKET",
    name: "Рынок",
    workersNeeded: 2,
    consumerGoods: ["bread", "brick", "iron", "clothes"],
    storageCapacity: 20,
    serviceRadius: 6,
    buildCost: { brick: 4, iron: 1 },
    desc: "2 раб. → хлеб, кирпич, железо, одежда",
  },
  {
    type: "HOUSE",
    name: "Жилой дом",
    residents: 4,
    breadPerPersonPerTick: 0.0375,
    ironPerPersonPerTick: 0.0006,
    clothesPerPersonPerTick: 0.002,
    brickUpkeepPerTick: 0.005,
    upgradeBricks: 16.0,
  },
  {
    type: "UNIVERSITY",
    name: "Университет",
    workersNeeded: 2,
    requiresEducated: true,
    buildCost: { brick: 12, iron: 6 },
    desc: "2 горожанина (Ур. 2+) → открывает технологии",
  },
  {
    type: "FARM",
    name: "Зерновая ферма",
    workersNeeded: 3,
    cycleTicks: 2,
    produces: { resource: "grain", amount: 1.3 },
    toolConsumption: 0.01,
    toolCapacity: 2,
    outputCapacity: 24,
    carrierCount: 2,
  },
  {
    type: "MILL",
    name: "Мельница",
    workersNeeded: 1,
    cycleTicks: 1,
    consumes: [{ resource: "grain", amount: 2.6 }],
    produces: { resource: "flour", amount: 2.0 },
    toolConsumption: 0.01,
    toolCapacity: 2,
    inputCapacity: 16,
    outputCapacity: 24,
    carrierCount: 2,
    buildCost: { brick: 4, iron: 2 },
  },
  {
    type: "BAKERY",
    name: "Пекарня",
    workersNeeded: 2,
    cycleTicks: 1,
    consumes: [{ resource: "flour", amount: 1.0 }],
    produces: { resource: "bread", amount: 1.35 },
    toolConsumption: 0.01,
    toolCapacity: 2,
    inputCapacity: 12,
    outputCapacity: 24,
    carrierCount: 2,
    buildCost: { brick: 4, iron: 2 },
  },
  {
    type: "CLAY_PIT",
    name: "Глиняный карьер",
    requiresDeposit: "CLAY",
    workersNeeded: 2,
    cycleTicks: 2,
    produces: { resource: "clay", amount: 2.0 },
    toolConsumption: 0.01,
    toolCapacity: 2,
    outputCapacity: 24,
    carrierCount: 2,
  },
  {
    type: "BRICKWORKS",
    name: "Кирпичный завод",
    workersNeeded: 2,
    cycleTicks: 3,
    consumes: [{ resource: "clay", amount: 2.0 }],
    produces: { resource: "brick", amount: 1.5 },
    toolConsumption: 0.01,
    toolCapacity: 2,
    inputCapacity: 12,
    outputCapacity: 24,
    carrierCount: 2,
    buildCost: { brick: 4, iron: 1 },
  },
  {
    type: "IRON_MINE",
    name: "Железный рудник",
    requiresDeposit: "IRON",
    workersNeeded: 3,
    cycleTicks: 2,
    produces: { resource: "ore", amount: 2.0 },
    toolConsumption: 0.01,
    toolCapacity: 2,
    outputCapacity: 24,
    carrierCount: 2,
  },
  {
    type: "COAL_MINE",
    name: "Угольная шахта",
    unlockedByTech: "STEAM_ENGINE",
    requiresDeposit: "COAL",
    workersNeeded: 3,
    cycleTicks: 2,
    produces: { resource: "coal", amount: 3.0 },
    toolConsumption: 0.015,
    toolCapacity: 2,
    outputCapacity: 30,
    carrierCount: 2,
    buildCost: { brick: 6, iron: 4 },
  },
  {
    type: "SMITHY",
    name: "Кузница",
    workersNeeded: 2,
    cycleTicks: 2,
    consumes: [{ resource: "ore", amount: 2.0 }],
    produces: { resource: "iron", amount: 1.0 },
    inputCapacity: 12,
    outputCapacity: 24,
    carrierCount: 2,
    buildCost: { brick: 4, iron: 2 },
  },
  {
    type: "TEXTILE_FARM",
    name: "Овцеферма",
    unlockedByTech: "POWER_LOOM",
    workersNeeded: 2,
    cycleTicks: 2,
    produces: { resource: "wool", amount: 2.0 },
    toolConsumption: 0.01,
    toolCapacity: 2,
    outputCapacity: 24,
    carrierCount: 2,
    buildCost: { brick: 4, iron: 2 },
  },
  {
    type: "WEAVING_MILL",
    name: "Ткацкая фабрика",
    unlockedByTech: "POWER_LOOM",
    workersNeeded: 3,
    cycleTicks: 2,
    consumes: [
      { resource: "wool", amount: 2.0 },
      { resource: "coal", amount: 0.6 },
    ],
    produces: { resource: "clothes", amount: 1.6 },
    toolConsumption: 0.01,
    toolCapacity: 2,
    inputCapacity: 14,
    outputCapacity: 24,
    carrierCount: 2,
    buildCost: { brick: 10, iron: 6 },
  },
];

function formatBuildingDesc(b) {
  if (b.desc) return b.desc;

  if (b.type === "HOUSE") {
    const breadTotal = +(b.residents * b.breadPerPersonPerTick).toFixed(2);
    return `${b.residents} жителя (${breadTotal} т хлеба/тик)`;
  }

  if (b.produces) {
    const inputs = (b.consumes || [])
      .map(
        (c) =>
          `${c.amount.toFixed(1)} т ${getResourceName(c.resource).toLowerCase()}`,
      )
      .join(" + ");
    const outName = getResourceName(b.produces.resource).toLowerCase();

    const inputPart = inputs ? ` + ${inputs}` : "";
    const cyclePart = b.cycleTicks > 1 ? ` / ${b.cycleTicks} тика` : "";

    return `${b.workersNeeded} раб.${inputPart} → ${b.produces.amount.toFixed(1)} т ${outName}${cyclePart}`;
  }

  return "";
}

export const BUILDING_CATALOG = RAW_CATALOG.map((item) => ({
  ...item,
  desc: formatBuildingDesc(item),
}));

export function getBuildingSpec(type) {
  return BUILDING_CATALOG.find((b) => b.type === type) || null;
}
