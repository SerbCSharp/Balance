import { ECONOMY_CONFIG } from "../config/EconomyConfig.js";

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
      const neededBread = +(residents * spec.breadPerPersonPerTick).toFixed(2);
      const breadCost = +(
        neededBread * ECONOMY_CONFIG.BREAD_PRICE_PER_TON
      ).toFixed(2);
      totalResidents += residents;

      // 1. Арендная плата в бюджет города
      const rent =
        house.tier >= 2
          ? ECONOMY_CONFIG.HOUSE_RENT_TIER_2
          : ECONOMY_CONFIG.HOUSE_RENT_TIER_1;
      if (gameState.householdMoney >= rent) {
        gameState.householdMoney = +(gameState.householdMoney - rent).toFixed(
          2,
        );
        totalRentCollected = +(totalRentCollected + rent).toFixed(2);
      }

      // 2. Покупка хлеба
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

      provider.outputBuffer.bread = +(
        provider.outputBuffer.bread - neededBread
      ).toFixed(2);
      gameState.householdMoney = +(
        gameState.householdMoney - breadCost
      ).toFixed(2);

      house.status = "OK";
      fedResidents += residents;
      totalBreadSold = +(totalBreadSold + neededBread).toFixed(2);

      // 3. Самостоятельный выкуп кирпича для апгрейда дома (Ур. 1 -> Ур. 2)
      if (house.tier === 1) {
        const brickNeeded = ECONOMY_CONFIG.HOUSE_UPGRADE_BRICKS;
        const brickCost = +(
          brickNeeded * ECONOMY_CONFIG.BRICK_PRICE_PER_TON
        ).toFixed(2);

        const brickMarket = markets.find((m) => {
          const radius = m.getSpec().serviceRadius || 6;
          const dist = Math.hypot(house.x - m.x, house.y - m.y);
          return dist <= radius && (m.outputBuffer.brick || 0) >= brickNeeded;
        });

        if (brickMarket && gameState.householdMoney >= brickCost) {
          brickMarket.outputBuffer.brick = +(
            brickMarket.outputBuffer.brick - brickNeeded
          ).toFixed(2);
          gameState.householdMoney = +(
            gameState.householdMoney - brickCost
          ).toFixed(2);
          brickSalesGross = +(brickSalesGross + brickCost).toFixed(2);
          house.tier = 2;
        }
      }
    }

    const breadSalesGross = totalBreadSold * ECONOMY_CONFIG.BREAD_PRICE_PER_TON;
    const salesTax = +(
      (breadSalesGross + brickSalesGross) *
      ECONOMY_CONFIG.SALES_TAX_RATE
    ).toFixed(2);

    gameState.cityBudget = +(
      gameState.cityBudget +
      salesTax +
      totalRentCollected
    ).toFixed(2);

    return {
      totalResidents,
      fedResidents,
      salesTaxPerTick: salesTax,
      rentPerTick: totalRentCollected,
    };
  }
}
