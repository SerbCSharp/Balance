const round2 = (val) => +val.toFixed(2);

export class ConsumptionRules {
  static processHouses(buildings) {
    const houses = buildings.filter((b) => b.type === "HOUSE");
    const markets = buildings.filter((b) => b.type === "MARKET");

    const findMarketWithStock = (house, resource, needed) =>
      markets.find((m) => {
        if (m.assignedWorkers <= 0) return false;
        const radius = m.getServiceRadius();
        const dist = Math.hypot(house.x - m.x, house.y - m.y);
        return dist <= radius && (m.outputBuffer[resource] || 0) >= needed;
      });

    let totalResidents = 0;
    let fedResidents = 0;

    for (const house of houses) {
      const spec = house.getSpec();

      // 1. Содержание дома Ур. 2+ кирпичом — при нехватке откат на уровень ниже
      if (house.tier >= 2) {
        const brickUpkeep = round2(
          (spec.brickUpkeepPerTick ?? 0) * (house.tier >= 3 ? 2 : 1),
        );
        if (brickUpkeep > 0) {
          const upkeepMarket = findMarketWithStock(house, "brick", brickUpkeep);
          if (upkeepMarket) {
            upkeepMarket.outputBuffer.brick = round2(
              upkeepMarket.outputBuffer.brick - brickUpkeep,
            );
          } else {
            house.tier = Math.max(1, house.tier - 1);
            if (house.tier < 2) house.hasEducatedGoods = false;
          }
        }
      }

      const residents = house.getResidents();
      const neededBread = round2(residents * spec.breadPerPersonPerTick);
      totalResidents += residents;

      // 2. Получение хлеба с Рынка в радиусе обслуживания
      const breadMarket = findMarketWithStock(house, "bread", neededBread);
      if (!breadMarket) {
        house.hasEducatedGoods = false;
        house.status = "NO_BREAD";
        continue;
      }

      breadMarket.outputBuffer.bread = round2(
        breadMarket.outputBuffer.bread - neededBread,
      );
      fedResidents += residents;

      // 3. Потребление железа домами Ур. 2+ для статуса горожан
      if (house.tier >= 2) {
        const neededIron = round2(
          residents * (spec.ironPerPersonPerTick ?? 0),
        );
        if (neededIron <= 0) {
          house.hasEducatedGoods = true;
          house.status = "OK";
          continue;
        }

        const ironMarket = findMarketWithStock(house, "iron", neededIron);
        if (ironMarket) {
          ironMarket.outputBuffer.iron = round2(
            ironMarket.outputBuffer.iron - neededIron,
          );
          house.hasEducatedGoods = true;
          house.status = "OK";
        } else {
          house.hasEducatedGoods = false;
          house.status = "NO_IRON";
        }
        continue;
      }

      house.hasEducatedGoods = false;
      house.status = "OK";

      // 4. Получение кирпича с Рынка для улучшения дома (Ур. 1 -> Ур. 2)
      const brickNeeded = spec.upgradeBricks;
      const brickMarket = findMarketWithStock(house, "brick", brickNeeded);
      if (brickMarket) {
        brickMarket.outputBuffer.brick = round2(
          brickMarket.outputBuffer.brick - brickNeeded,
        );
        house.tier = 2;
      }
    }

    return {
      totalResidents,
      fedResidents,
    };
  }
}
