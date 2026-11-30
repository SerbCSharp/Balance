import { getBuildingSpec } from "../domain/config/BuildingCatalog.js";
import { ECONOMY_CONFIG } from "../domain/config/EconomyConfig.js";

const SALVAGE_PRICES = {
  grain: 20,
  flour: 35,
  bread: ECONOMY_CONFIG.BREAD_PRICE_PER_TON * 0.5,
  clay: 15,
  brick: ECONOMY_CONFIG.BRICK_PRICE_PER_TON * 0.5,
  ore: 20,
  iron: 45,
};

export class DemolishStructure {
  constructor(gameState) {
    this.gameState = gameState;
  }

  execute(x, y) {
    const target = this.gameState.grid.getAt(x, y);
    if (!target) return false;

    const spec = getBuildingSpec(target.type);
    const refund = Math.floor(
      (spec?.cost || 0) * ECONOMY_CONFIG.DEMOLISH_REFUND_RATE,
    );

    const allBuildings = this.gameState.grid.getAll();
    const otherMarkets = allBuildings
      .filter((b) => b.type === "MARKET" && b.id !== target.id)
      .sort(
        (a, b) =>
          Math.hypot(a.x - target.x, a.y - target.y) -
          Math.hypot(b.x - target.x, b.y - target.y),
      );

    // 1. Спасаем ресурсы из входного и выходного буферов сносимого здания
    let salvageCash = 0;
    const totalStock = {};
    for (const buf of [target.inputBuffer, target.outputBuffer]) {
      for (const [res, amt] of Object.entries(buf || {})) {
        if (amt > 0) {
          totalStock[res] = +((totalStock[res] || 0) + amt).toFixed(2);
        }
      }
    }

    for (const [res, amt] of Object.entries(totalStock)) {
      let left = amt;
      for (const market of otherMarkets) {
        const space = market.getFreeInputSpace(res);
        if (space <= 0) continue;
        const transfer = +Math.min(left, space).toFixed(2);
        market.outputBuffer[res] = +(
          (market.outputBuffer[res] || 0) + transfer
        ).toFixed(2);
        left = +(left - transfer).toFixed(2);
        if (left <= 0) break;
      }

      // Если рынков нет или они переполнены — компенсируем остаток в бюджет
      if (left > 0) {
        salvageCash += left * (SALVAGE_PRICES[res] || 15);
      }
    }

    this.gameState.cityBudget = +(
      this.gameState.cityBudget +
      refund +
      salvageCash
    ).toFixed(2);

    // 2. Обрабатываем повозки, связанные со снесённым зданием
    this.gameState.carriers = this.gameState.carriers.filter((c) => {
      // Повозка снесённого здания: если везёт груз — пусть сначала завершит доставку
      if (c.homeBuildingId === target.id) {
        if (c.state === "TO_TARGET" && c.cargo && c.targetBuildingId) {
          c.orphaned = true;
          return true;
        }
        return false;
      }

      // Чужая повозка ехала к снесённому зданию — разворачиваем её с грузом домой
      if (c.targetBuildingId === target.id && c.state === "TO_TARGET") {
        c.startReturn(true);
      }
      return true;
    });

    if (this.gameState.selectedBuildingId === target.id) {
      this.gameState.selectedBuildingId = null;
    }

    this.gameState.grid.removeAt(x, y);
    return true;
  }
}
