export const RESOURCE_NAMES = {
  grain: "Зерно",
  flour: "Мука",
  bread: "Хлеб",
  clay: "Глина",
  brick: "Кирпич",
  ore: "Руда",
  iron: "Железо",
};

export function getResourceName(res) {
  return RESOURCE_NAMES[res] || res;
}
