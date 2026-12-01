import { ECONOMY_CONFIG } from "../config/EconomyConfig.js";

const round2 = (val) => +val.toFixed(2);

export class ConsumptionRules {
  static processHouses(gameState, buildings) {
    const houses = buildings.filter((b) => b.type === "HOUSE");
    const suppliers = buildings.filter(
      (b) => b.type === "BAKERY" || b.type === "MARKET",
    );
    const markets = buildings.filter((b) => b.type === "MARKET");

    let totalResidents = 0;
    let fedResidents = 0;
    let totalBreadSold = 0;
    let totalRentCollected = 0;
    let brickSalesGross = 0;

    for (const house of houses) {
      const spec = house.getSpec();
      const residents = house.getResidents();
      const neededBread = round2(residents * spec.breadPerPersonPerTick);
      const breadCost = round2(neededBread * ECONOMY_CONFIG.BREAD_PRICE_PER_TON);
      totalResidents += residents;

      // 1. Покупка хлеба (первый приоритет для жителей)
      const provider = suppliers.find((s) => {
        const radius = s.getSpec().serviceRadius || 6;
        const dist = Math.hypot(house.x - s.x, house.y - s.y);
        return dist <= radius && (s.outputBuffer.bread || 0) >= neededBread;
      });

      if (!provider) {
        house.status = "NO_BREAD";
        continue;
      }

      if (gameState.householdMoney < breadCost) {
        house.status = "NO_MONEY";
        continue;
      }

      provider.outputBuffer.bread = round2(
        provider.outputBuffer.bread - neededBread,
      );
      gameState.householdMoney = round2(gameState.householdMoney - breadCost);

      house.status = "OK";
      fedResidents += residents;
      totalBreadSold = round2(totalBreadSold + neededBread);

      // 2. Арендная плата в бюджет города (взимается из остатка после покупки еды)
      const rent =
        house.tier >= 2
          ? ECONOMY_CONFIG.HOUSE_RENT_TIER_2
          : ECONOMY_CONFIG.HOUSE_RENT_TIER_1;
      if (gameState.householdMoney >= rent) {
        gameState.householdMoney = round2(gameState.householdMoney - rent);
        totalRentCollected = round2(totalRentCollected + rent);
      }

      // 3. Самостоятельный выкуп кирпича для апгрейда дома (Ур. 1 -> Ур. 2)
      if (house.tier === 1) {
        const brickNeeded = ECONOMY_CONFIG.HOUSE_UPGRADE_BRICKS;
        const brickCost = round2(
          brickNeeded * ECONOMY_CONFIG.BRICK_PRICE_PER_TON,
        );

        const brickMarket = markets.find((m) => {
          const radius = m.getSpec().serviceRadius || 6;
          const dist = Math.hypot(house.x - m.x, house.y - m.y);
          return dist <= radius && (m.outputBuffer.brick || 0) >= brickNeeded;
        });

        if (brickMarket && gameState.householdMoney >= brickCost) {
          brickMarket.outputBuffer.brick = round2(
            brickMarket.outputBuffer.brick - brickNeeded,
          );
          gameState.householdMoney = round2(
            gameState.householdMoney - brickCost,
          );
          brickSalesGross = round2(brickSalesGross + brickCost);
          house.tier = 2;
        }
      }
    }

    const totalSalesGross = round2(
      totalBreadSold * ECONOMY_CONFIG.BREAD_PRICE_PER_TON + brickSalesGross,
    );
    const salesTax = round2(totalSalesGross * ECONOMY_CONFIG.SALES_TAX_RATE);
    const salesRevenue = round2(totalSalesGross - salesTax);

    gameState.cityBudget = round2(
      gameState.cityBudget + totalSalesGross + totalRentCollected,
    );

    return {
      totalResidents,
      fedResidents,
      salesTaxPerTick: salesTax,
      salesRevenuePerTick: salesRevenue,
      rentPerTick: totalRentCollected,
    };
  }
}
