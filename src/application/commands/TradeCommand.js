export class TradeCommand {
  static getAvailableOffers(gameState, pier) {
    const baseOffers = pier?.config?.tradeOffers || [];
    const volumeMult = gameState.tradeVolumeMultiplier || 1;
    const scaleMap = (map) =>
      Object.fromEntries(
        Object.entries(map || {}).map(([res, qty]) => [res, qty * volumeMult]),
      );

    const offers = baseOffers.map((offer) => ({
      ...offer,
      give: scaleMap(offer.give),
      receive: scaleMap(offer.receive),
    }));

    if (gameState.unlockedTechs.has("ocean_navigation_carracks")) {
      for (const extra of pier?.config?.carrackOffers || []) {
        offers.push({
          ...extra,
          give: scaleMap(extra.give),
          receive: scaleMap(extra.receive),
        });
      }
    }

    return offers;
  }

  static executeBarter(gameState, pierId, offerId) {
    const pier = gameState.buildings.get(pierId);
    if (!pier || !pier.config.isTradingPier) {
      return { ok: false, error: "Причал не найден" };
    }

    if (!pier.shipPresent) {
      return { ok: false, error: "Корабль сейчас в плавании" };
    }

    if (!pier.hasRoadAccess || pier.cachedDeliveryTime === null) {
      return { ok: false, error: "Причал не соединён дорогой со складом" };
    }

    const { shutdownThreshold } = gameState.balanceConfig.maintenance;
    if (pier.condition < shutdownThreshold) {
      return { ok: false, error: "Причал остановлен из-за износа" };
    }

    const offer = this.getAvailableOffers(gameState, pier).find(
      (o) => o.id === offerId,
    );
    if (!offer) {
      return { ok: false, error: "Торговое предложение не найдено" };
    }

    if (!gameState.storage.has(offer.give)) {
      return { ok: false, error: "Недостаточно товара на складе" };
    }

    for (const [res, qty] of Object.entries(offer.receive)) {
      if (gameState.storage.getFreeSpace(res) < qty) {
        return { ok: false, error: "На складе нет места для товара" };
      }
    }

    gameState.storage.consume(offer.give);

    const travelTime = pier.cachedDeliveryTime;
    for (const [res, qty] of Object.entries(offer.receive)) {
      if (travelTime > 0) {
        gameState.deliveries.push({
          id: gameState.nextDeliveryId++,
          direction: "TO_STORAGE",
          targetBuildingId: pier.id,
          resourceId: res,
          amount: qty,
          remainingTime: travelTime,
          totalTime: travelTime,
          path: pier.cachedDeliveryPath || null,
        });
      } else {
        gameState.storage.add(res, qty);
      }
    }

    return { ok: true, offer };
  }

  static executeAutoTrades(gameState, pier) {
    if (!pier?.autoTradeOffers?.size) return;

    for (const offerId of pier.autoTradeOffers) {
      this.executeBarter(gameState, pier.id, offerId);
    }
  }
}
