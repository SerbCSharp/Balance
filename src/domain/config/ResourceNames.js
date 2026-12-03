export const RESOURCE_NAMES = {
  grain: "Зерно",
  flour: "Мука",
  bread: "Хлеб",
  clay: "Глина",
  brick: "Кирпич",
  ore: "Руда",
  coal: "Уголь",
  iron: "Железо",
  wool: "Шерсть",
  clothes: "Одежда",
};

export function getResourceName(res) {
  return RESOURCE_NAMES[res] || res;
}