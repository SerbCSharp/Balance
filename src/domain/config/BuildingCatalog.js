export const BUILDING_CATALOG = [
  {
    type: "ROAD",
    name: "Дорога",
    cost: 10,
    baseUpkeep: 0.2,
    color: 0x7f8c8d,
    desc: "Соединяет здания",
  },
  {
    type: "MARKET",
    name: "Рынок / Склад",
    cost: 500,
    baseUpkeep: 5,
    color: 0x9b59b6,
    desc: "Снижает затраты на логистику",
  },
  {
    type: "FARM",
    name: "Зерновая ферма",
    cost: 100,
    baseUpkeep: 1.5,
    color: 0xf1c40f,
    desc: "Производит Зерно",
  },
  {
    type: "MILL",
    name: "Мельница",
    cost: 200,
    baseUpkeep: 2.5,
    color: 0xe67e22,
    desc: "Зерно → Мука",
  },
  {
    type: "BAKERY",
    name: "Пекарня",
    cost: 300,
    baseUpkeep: 3.5,
    color: 0xd35400,
    desc: "Мука → Хлеб",
  },
  {
    type: "HOUSE",
    name: "Жилой дом",
    cost: 150,
    baseUpkeep: 1.0,
    color: 0x3498db,
    desc: "Потребляет Хлеб → +$/сек",
  },
];

export function getBuildingSpec(type) {
  return BUILDING_CATALOG.find((b) => b.type === type) || null;
}
