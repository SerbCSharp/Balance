export const RESOURCE_NAMES = {
  // Эпоха I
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
  // Эпоха II
  pig_iron: "Чугун",
  cast_iron_goods: "Чуг. литьё",
  broadcloth: "Сукно",
  cotton: "Хлопок",
  clothes: "Одежда",
  paper: "Бумага",
  books: "Книги",
  blueprints: "Чертежи",
  sand: "Песок",
  glass: "Стекло",
  lenses: "Линзы",
  saltpeter: "Селитра",
  sulfur: "Сера",
  gunpowder: "Порох",
};

export const STATUS_LABELS = {
  WORKING: { text: "Работает исправно", color: "#4ade80" },
  PAUSED: { text: "Приостановлено игроком", color: "#94a3b8" },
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

export function formatRateNumber(val) {
  const rounded = Math.round(val * 10) / 10;
  return Number.isInteger(rounded) ? `${rounded}` : rounded.toFixed(1);
}

export function formatBuildingThroughput(cfg, multiplier = 1.0) {
  const cycleTime = cfg.cycleTime || 10;
  const cyclesPerMin = (60 / cycleTime) * multiplier;

  const inputsList = Object.entries(cfg.inputs || {}).map(
    ([res, qty]) =>
      `${formatRateNumber(qty * cyclesPerMin)} ${(RESOURCE_NAMES[res] || res).toLowerCase()}/мин`,
  );

  const outputsList = Object.entries(cfg.outputs || {}).map(
    ([res, qty]) =>
      `${formatRateNumber(qty * cyclesPerMin)} ${(RESOURCE_NAMES[res] || res).toLowerCase()}/мин`,
  );

  if (inputsList.length > 0 && outputsList.length > 0) {
    return `${inputsList.join(" + ")} → ${outputsList.join(" + ")}`;
  }
  if (outputsList.length > 0) {
    return `Выпуск: ${outputsList.join(" + ")}`;
  }
  if (inputsList.length > 0) {
    return `Потребление: ${inputsList.join(" + ")}`;
  }
  return "";
}
