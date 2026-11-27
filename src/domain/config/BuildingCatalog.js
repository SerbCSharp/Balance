export const BUILDING_CATALOG = [
  {
    type: "ROAD",
    name: "Дорога",
    cost: 10,
    baseUpkeep: 0.2,
    color: 0x7f8c8d,
    desc: "Соединяет здания с Рынком",
  },
  {
    type: "MARKET",
    name: "Рынок / Склад",
    cost: 500,
    baseUpkeep: 4,
    color: 0x9b59b6,
    desc: "Снижает затраты на логистику",
  },
  {
    type: "FARM",
    name: "Зерновая ферма",
    cost: 100,
    baseUpkeep: 1.5,
    produces: { resource: "grain", rate: 1.0 },
    color: 0xf1c40f,
    desc: "+1.0 Зерно/с",
  },
  {
    type: "MILL",
    name: "Мельница",
    cost: 200,
    baseUpkeep: 2.5,
    consumes: { resource: "grain", rate: 1.0 },
    produces: { resource: "flour", rate: 1.0 },
    color: 0xe67e22,
    desc: "Зерно → +1.0 Мука/с",
  },
  {
    type: "BAKERY",
    name: "Пекарня",
    cost: 300,
    baseUpkeep: 3.5,
    consumes: { resource: "flour", rate: 1.0 },
    produces: { resource: "bread", rate: 1.2 },
    color: 0xd35400,
    desc: "Мука → +1.2 Хлеб/с",
  },
  {
    type: "HOUSE",
    name: "Жилой дом",
    cost: 150,
    baseUpkeep: 1.0,
    consumes: { resource: "bread", rate: 0.6 },
    incomeFed: 12.0,
    incomeBase: 2.0,
    color: 0x3498db,
    desc: "Хлеб → +$12/с (без: +$2/с)",
  },
];

export function getBuildingSpec(type) {
  return BUILDING_CATALOG.find((b) => b.type === type) || null;
}

