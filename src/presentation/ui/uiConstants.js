export const RESOURCE_NAMES = {
  wood: "Дерево",
  planks: "Доски",
  stone: "Камень",
  iron_tools: "Инструменты",
  grain: "Зерно",
  flour: "Мука",
  bread: "Хлеб",
  clay: "Глина",
  bricks: "Кирпич",
  charcoal: "Уголь",
  iron_ore: "Жел. руда",
  iron: "Железо",
  hides: "Шкуры",
  wool: "Шерсть",
  parchment: "Пергамент",
  manuscripts: "Манускрипты",
};

export const STATUS_LABELS = {
  WORKING: { text: "Работает исправно", color: "#4ade80" },
  NO_ROAD: { text: "Нет подъезда (нужна дорога)", color: "#f87171" },
  NO_INPUTS: { text: "Не хватает сырья / товаров", color: "#fbbf24" },
  OUTPUT_FULL: { text: "Склад переполнен (буфер забит)", color: "#c084fc" },
  NO_WORKERS: { text: "Нет рабочих", color: "#f87171" },
  SHUTDOWN: { text: "Аварийная остановка (нужен ремонт)", color: "#ef4444" },
  IDLE: { text: "Ожидание / Обслуживание", color: "#94a3b8" },
};

export function formatCost(costMap) {
  return Object.entries(costMap || {})
    .map(([res, qty]) => `${RESOURCE_NAMES[res] || res}: ${qty}`)
    .join(", ");
}
