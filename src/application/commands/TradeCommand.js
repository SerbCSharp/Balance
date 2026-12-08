function scaleResourceMap(map, multiplier) {
  const scaled = {};
  for (const [res, qty] of Object.entries(map || {})) {
    scaled[res] = qty * multiplier;
  }
  return scaled;
}

export class TradeCommand {
  static getAvailableOffers(gameState, pier) {
    const mult = gameState.tradeVolumeMultiplier || 1;
    return (pier.config.tradeOffers || [])
      .filter(
        (o) => !o.requiredTech || gameState.unlockedTechs.has(o.requiredTech),
      )
      .map((o) => ({
        ...o,
        give: scaleResourceMap(o.give, mult),
        receive: scaleResourceMap(o.receive, mult),
      }));
  }

  static executeBarter(gameState, pierId, offerId) {
    const pier = gameState.buildings.get(pierId);
    if (!pier || !pier.config.isTradingPier) {
      return { ok: false, error: "Торговый причал не найден" };
    }

    if (pier.condition < pier.maintenanceConfig.shutdownThreshold) {
      return { ok: false, error: "Причал остановлен из-за критического износа" };
    }

    if (!pier.hasRoadAccess) {
      return { ok: false, error: "К причалу не подведена дорога" };
    }

    if (pier.cachedDeliveryTime === null) {
      return {
        ok: false,
        error: "Причал вне радиуса склада (постройте амбар ближе к берегу)",
      };
    }

    if (!pier.shipPresent) {
      return { ok: false, error: "Купеческий корабль сейчас в плавании" };
    }

    const offer = this.getAvailableOffers(gameState, pier).find(
      (o) => o.id === offerId,
    );
    if (!offer) {
      return { ok: false, error: "Торговое предложение не найдено" };
    }

    if (!gameState.storage.has(offer.give)) {
      return { ok: false, error: "Недостаточно товаров на складе для обмена" };
    }

    for (const [res, qty] of Object.entries(offer.receive)) {
      if (gameState.storage.getFreeSpace(res) < qty) {
        return {
          ok: false,
          error: "На складе недостаточно места для приёма товара",
        };
      }
    }

    gameState.storage.consume(offer.give);
    for (const [res, qty] of Object.entries(offer.receive)) {
      gameState.storage.add(res, qty);
    }

    return { ok: true, offer };
  }

  static executeAutoTrades(gameState, pier) {
    if (!pier?.config?.isTradingPier || !pier.autoTradeOffers?.size) {
      return 0;
    }

    let executedCount = 0;
    for (const offerId of pier.autoTradeOffers) {
      const res = this.executeBarter(gameState, pier.id, offerId);
      if (res.ok) {
        executedCount++;
      }
    }
    return executedCount;
  }
}
