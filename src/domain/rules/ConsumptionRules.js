const round2 = (val) => +val.toFixed(2);

export class ConsumptionRules {
  static processHouses(buildings) {
    const houses = buildings.filter((b) => b.type === "HOUSE");
    const markets = buildings.filter((b) => b.type === "MARKET");

    let totalResidents = 0;
    let fedResidents = 0;

    for (const house of houses) {
      const spec = house.getSpec();
      const residents = house.getResidents();
      const neededBread = round2(residents * spec.breadPerPersonPerTick);
      totalResidents += residents;

      // 1. Получение хлеба с Рынка в радиусе обслуживания
      const provider = markets.find((m) => {
        const radius = m.getSpec().serviceRadius || 6;
        const dist = Math.hypot(house.x - m.x, house.y - m.y);
        return dist <= radius && (m.outputBuffer.bread || 0) >= neededBread;
      });

      if (!provider) {
        house.status = "NO_BREAD";
        continue;
      }

      provider.outputBuffer.bread = round2(
        provider.outputBuffer.bread - neededBread,
      );

      house.status = "OK";
      fedResidents += residents;

      // 2. Получение кирпича с Рынка для улучшения дома (Ур. 1 -> Ур. 2)
      if (house.tier === 1) {
        const brickNeeded = spec.upgradeBricks || 4.0;

        const brickMarket = markets.find((m) => {
          const radius = m.getSpec().serviceRadius || 6;
          const dist = Math.hypot(house.x - m.x, house.y - m.y);
          return dist <= radius && (m.outputBuffer.brick || 0) >= brickNeeded;
        });

        if (brickMarket) {
          brickMarket.outputBuffer.brick = round2(
            brickMarket.outputBuffer.brick - brickNeeded,
          );
          house.tier = 2;
        }
      }
    }

    return {
      totalResidents,
      fedResidents,
    };
  }
}
