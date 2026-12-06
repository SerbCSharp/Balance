export class EconomyService {
  constructor(consumerGoods = ["bread", "clothes"]) {
    this.consumerGoods = consumerGoods;
  }

  /**
   * Равномерно распределяет доступное население по всем работающим предприятиям
   * и обновляет их эффективность (efficiency).
   */
  distributeWorkers(buildings, totalPopulation) {
    const factories = buildings.filter(
      (b) => b.isProduction && b.workersRequired > 0,
    );
    const totalRequired = factories.reduce(
      (sum, b) => sum + b.workersRequired,
      0,
    );

    if (totalRequired === 0) return;

    // Коэффициент обеспеченности рабочей силой (от 0 до 1)
    const staffingRatio = Math.min(1, totalPopulation / totalRequired);

    for (const factory of factories) {
      const assigned = factory.workersRequired * staffingRatio;
      factory.recalculateEfficiency(assigned);
    }
  }

  /**
   * Обработка жилых домов:
   * - Жители ищут ближайший рынок в радиусе serviceRadius
   * - Забирают еду/одежду с прилавков рынка
   * - При наличии хлеба население растет до populationCapacity, при отсутствии — уходит
   */
  updateResidential(buildings, dt) {
    const houses = buildings.filter((b) => b.config.isResidential);
    const markets = buildings.filter(
      (b) => b.config.isMarket && b.hasRoadAccess,
    );

    for (const house of houses) {
      // Инициализируем текущих жильцов (при постройке заселяется 50%, затем растет)
      if (house.residents === undefined) {
        house.residents = Math.max(
          1,
          Math.floor(house.config.populationCapacity / 2),
        );
        house.consumptionTimer = 0;
      }

      house.consumptionTimer += dt;
      const cycleTime = house.config.cycleTime || 24;

      if (house.consumptionTimer < cycleTime) continue;
      house.consumptionTimer -= cycleTime;

      const market = this.#findNearestMarket(house, markets);
      const fed = market ? this.#tryBuyGoodsFromMarket(house, market) : false;

      if (fed) {
        // Люди сыты — заселяется +1 житель (вплоть до максимума дома)
        house.residents = Math.min(
          house.config.populationCapacity,
          house.residents + 1,
        );
        house.status = "WORKING";
      } else {
        // Хлеба на рынке нет — крестьяне уходят из поселения
        house.residents = Math.max(0, house.residents - 1);
        house.status = "NO_INPUTS";
      }
    }
  }

  /** Считает общее население всех жилых домов */
  getTotalPopulation(buildings) {
    return buildings
      .filter((b) => b.config.isResidential)
      .reduce((sum, h) => sum + (h.residents ?? 0), 0);
  }

  /** Сколько товаров нужно заказать рынку со склада */
  getMarketRestockNeeds(market, inTransitGoods = {}) {
    if (!market.config.isMarket) return {};
    const maxCapacity = market.config.storageCapacity || 100;
    const needed = {};

    for (const good of this.consumerGoods) {
      const current =
        (market.marketStalls[good] || 0) + (inTransitGoods[good] || 0);
      // Пополняем прилавок, если запасов меньше половины вместимости
      if (current < maxCapacity * 0.5) {
        needed[good] = Math.min(20, maxCapacity - current); // Партиями по 20 ед.
      }
    }
    return needed;
  }

  #findNearestMarket(house, markets) {
    let best = null;
    let bestDist = Infinity;

    for (const market of markets) {
      const dist = Math.abs(house.x - market.x) + Math.abs(house.y - market.y);
      const radius = market.config.serviceRadius || 12;
      if (dist <= radius && dist < bestDist) {
        best = market;
        bestDist = dist;
      }
    }
    return best;
  }

  #tryBuyGoodsFromMarket(house, market) {
    const inputs = house.config.inputs || {};
    // Проверяем, есть ли на рынке хотя бы базовый хлеб (или все нужные товары)
    for (const [res, qty] of Object.entries(inputs)) {
      if ((market.marketStalls[res] || 0) < qty) {
        return false;
      }
    }
    // Забираем товары с прилавка
    for (const [res, qty] of Object.entries(inputs)) {
      market.marketStalls[res] -= qty;
    }
    return true;
  }
}
