import { ECONOMY_CONFIG } from "../config/EconomyConfig.js";

export class ConsumptionRules {
  static processHouses(gameState, buildings) {
    const houses = buildings.filter((b) => b.type === "HOUSE");
    const suppliers = buildings.filter(
      (b) => b.type === "BAKERY" || b.type === "MARKET",
    );

    let totalResidents = 0;
    let fedResidents = 0;
    let totalBreadSold = 0;

    for (const house of houses) {
      const spec = house.getSpec();
      const residents = spec.residents || 4;
      const needed = +(residents * spec.breadPerPersonPerTick).toFixed(2);
      const cost = +(needed * ECONOMY_CONFIG.BREAD_PRICE_PER_TON).toFixed(2);
      totalResidents += residents;

      const provider = suppliers.find((s) => {
        const radius = s.getSpec().serviceRadius || 4;
        const dist = Math.hypot(house.x - s.x, house.y - s.y);
        return dist <= radius && (s.outputBuffer.bread || 0) >= needed;
      });

      if (!provider) {
        house.status = "NO_BREAD";
        continue;
      }

      if (gameState.householdMoney < cost) {
        house.status = "NO_MONEY";
        continue;
      }

      provider.outputBuffer.bread = +(
        provider.outputBuffer.bread - needed
      ).toFixed(2);
      gameState.householdMoney = +(gameState.householdMoney - cost).toFixed(2);

      house.status = "OK";
      fedResidents += residents;
      totalBreadSold = +(totalBreadSold + needed).toFixed(2);
    }

    const grossSales = totalBreadSold * ECONOMY_CONFIG.BREAD_PRICE_PER_TON;
    const salesTax = +(grossSales * ECONOMY_CONFIG.SALES_TAX_RATE).toFixed(2);
    gameState.cityBudget = +(gameState.cityBudget + salesTax).toFixed(2);

    return {
      totalResidents,
      fedResidents,
      salesTaxPerTick: salesTax,
    };
  }
}
