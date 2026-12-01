export const ECONOMY_CONFIG = {
  STARTING_CITY_BUDGET: 2200,
  STARTING_HOUSEHOLD_MONEY: 600, // Запас на ~20 тиков для 2 домов (8 жителей) до запуска цепочки хлеба
  SALES_TAX_RATE: 0.21,
  INCOME_TAX_RATE: 0.13,
  WAGE_PER_WORKER_PER_TICK: 6.0,
  IDLE_WAGE_MULTIPLIER: 0.5, // 50% ставки при простое предприятия (нет сырья / склад полон)
  SCIENTIST_WAGE_PER_TICK: 12.0, // Расход бюджета на 1 учёного в Университете при исследовании
  BREAD_PRICE_PER_TON: 45.0,
  BRICK_PRICE_PER_TON: 30.0,
  HOUSE_UPGRADE_BRICKS: 4.0,
  HOUSE_RENT_TIER_1: 1.5,
  HOUSE_RENT_TIER_2: 4.0,
  DEMOLISH_REFUND_RATE: 0.75,
};
