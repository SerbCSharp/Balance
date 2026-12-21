import { getAvailableTradeOffers } from "../../domain/services/tradeOfferRules.js";

export class TradeCommand {
  static getAvailableOffers(gameState, pier) {
    return getAvailableTradeOffers(
      pier,
      gameState.unlockedTechs,
      gameState.tradeVolumeMultiplier,
    );
  }

  static executeBarter(gameState, pierId, offerId) {
    const pier = gameState.buildings.get(pierId);
    if (!pier || pier.kind !== "pier") {
      return { ok: false, errorKey: "errPierNotFound" };
    }

    if (!pier.shipPresent) {
      return { ok: false, errorKey: "errShipAway" };
    }

    if (!pier.hasRoadAccess || pier.cachedDeliveryTime === null) {
      return { ok: false, errorKey: "errPierNoRoad" };
    }

    const { shutdownThreshold } = gameState.balanceConfig.maintenance;
    if (pier.condition < shutdownThreshold) {
      return { ok: false, errorKey: "errPierShutdown" };
    }

    const offer = this.getAvailableOffers(gameState, pier).find(
      (o) => o.id === offerId,
    );
    if (!offer) {
      return { ok: false, errorKey: "errOfferNotFound" };
    }

    if (!gameState.storage.has(offer.give)) {
      return { ok: false, errorKey: "errNoTradeGoods" };
    }

    for (const [res, qty] of Object.entries(offer.receive)) {
      if (gameState.storage.getFreeSpace(res) < qty) {
        return { ok: false, errorKey: "errNoStorageSpace" };
      }
    }

    gameState.storage.consume(offer.give);

    const travelTime = pier.cachedDeliveryTime;
    for (const [res, qty] of Object.entries(offer.receive)) {
      if (travelTime > 0) {
        gameState.enqueueDelivery({
          direction: "TO_STORAGE",
          targetBuildingId: pier.id,
          resourceId: res,
          amount: qty,
          duration: travelTime,
          path: pier.cachedDeliveryPath,
          isDrone: pier.isDroneDelivery,
        });
      } else {
        gameState.storage.add(res, qty);
      }
    }

    return { ok: true, offer };
  }

  static executeAutoTrades(gameState, pier) {
    if (!pier?.autoTradeOffers?.size) return;

    const validOfferIds = new Set(
      this.getAvailableOffers(gameState, pier).map((o) => o.id),
    );

    for (const offerId of Array.from(pier.autoTradeOffers)) {
      if (!validOfferIds.has(offerId)) {
        pier.autoTradeOffers.delete(offerId);
        pier.autoTradedOffersThisVisit?.delete(offerId);
        continue;
      }

      if (pier.autoTradedOffersThisVisit?.has(offerId)) continue;

      const res = this.executeBarter(gameState, pier.id, offerId);
      if (res.ok) {
        pier.autoTradedOffersThisVisit?.add(offerId);
      }
    }

    pier.autoTradedThisVisit = Array.from(pier.autoTradeOffers).every((id) =>
      pier.autoTradedOffersThisVisit?.has(id),
    );
  }
}
