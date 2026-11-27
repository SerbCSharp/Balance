import { getBuildingSpec } from "../domain/config/BuildingCatalog.js";
import { LogisticsRules } from "../domain/rules/LogisticsRules.js";

export class SimulationTick {
  constructor(gameState) {
    this.gameState = gameState;
  }

  update(dt) {
    const { grid, stock } = this.gameState;
    const roadDistances = LogisticsRules.computeRoadNetwork(grid);

    let totalUpkeep = 0;
    let totalGrossIncome = 0;

    const farms = [];
    const mills = [];
    const bakeries = [];
    const houses = [];

    for (const b of grid.getAll()) {
      const logi = LogisticsRules.evaluateCellLogistics(
        grid,
        roadDistances,
        b.type,
        b.x,
        b.y,
      );
      totalUpkeep += logi.upkeep;

      if (!logi.connected) continue;

      if (b.type === "FARM") farms.push(b);
      else if (b.type === "MILL") mills.push(b);
      else if (b.type === "BAKERY") bakeries.push(b);
      else if (b.type === "HOUSE") houses.push(b);
    }

    // 1. Фермы производят Зерно
    for (const f of farms) {
      const spec = getBuildingSpec(f.type);
      stock.grain += spec.produces.rate * dt;
    }

    // 2. Мельницы перерабатывают Зерно → Мука
    for (const m of mills) {
      const spec = getBuildingSpec(m.type);
      const needed = spec.consumes.rate * dt;
      if (stock.grain >= needed) {
        stock.grain -= needed;
        stock.flour += spec.produces.rate * dt;
      }
    }

    // 3. Пекарни выпекают Мука → Хлеб
    for (const bk of bakeries) {
      const spec = getBuildingSpec(bk.type);
      const needed = spec.consumes.rate * dt;
      if (stock.flour >= needed) {
        stock.flour -= needed;
        stock.bread += spec.produces.rate * dt;
      }
    }

    // 4. Жилые дома потребляют Хлеб и платят налоги
    for (const h of houses) {
      const spec = getBuildingSpec(h.type);
      const needed = spec.consumes.rate * dt;
      if (stock.bread >= needed) {
        stock.bread -= needed;
        totalGrossIncome += spec.incomeFed;
      } else {
        totalGrossIncome += spec.incomeBase;
      }
    }

    const netIncome = totalGrossIncome - totalUpkeep;
    this.gameState.money += netIncome * dt;

    this.gameState.stats = {
      grossIncomePerSec: totalGrossIncome,
      upkeepPerSec: totalUpkeep,
      netIncomePerSec: netIncome,
    };
  }
}
