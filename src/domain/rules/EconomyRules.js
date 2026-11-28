import { ECONOMY_CONFIG } from "../config/EconomyConfig.js";

export class EconomyRules {
  static processPayrollAndUpkeep(gameState, buildings) {
    let activeWorkers = 0;
    let totalUpkeep = 0;

    for (const b of buildings) {
      const spec = b.getSpec();
      totalUpkeep += spec?.upkeep || 0;

      if (b.assignedWorkers > 0 && b.status === "OK") {
        activeWorkers += b.assignedWorkers;
      }
    }

    const grossWages = activeWorkers * ECONOMY_CONFIG.WAGE_PER_WORKER_PER_TICK;
    const incomeTax = +(grossWages * ECONOMY_CONFIG.INCOME_TAX_RATE).toFixed(2);
    const netWages = +(grossWages - incomeTax).toFixed(2);
    totalUpkeep = +totalUpkeep.toFixed(2);

    gameState.householdMoney = +(gameState.householdMoney + netWages).toFixed(
      2,
    );
    gameState.cityBudget = +(
      gameState.cityBudget +
      incomeTax -
      totalUpkeep
    ).toFixed(2);

    return {
      activeWorkers,
      incomeTaxPerTick: incomeTax,
      upkeepPerTick: totalUpkeep,
    };
  }
}
