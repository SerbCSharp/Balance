import { getAvailableTradeOffers } from "../../domain/services/tradeOfferRules.js";
import { t } from "../../infrastructure/i18n.js";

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
      return { ok: false, error: t("errPierNotFound") };
    }

    if (!pier.shipPresent) {
      return { ok: false, error: t("errShipAway") };
    }

    if (!pier.hasRoadAccess || pier.cachedDeliveryTime === null) {
      return { ok: false, error: t("errPierNoRoad") };
    }

    const { shutdownThreshold } = gameState.balanceConfig.maintenance;
    if (pier.condition < shutdownThreshold) {
      return { ok: false, error: t("errPierShutdown") };
    }

    const offer = this.getAvailableOffers(gameState, pier).find(
      (o) => o.id === offerId,
    );
    if (!offer) {
      return { ok: false, error: t("errOfferNotFound") };
    }

    if (!gameState.storage.has(offer.give)) {
      return { ok: false, error: t("errNoTradeGoods") };
    }

    for (const [res, qty] of Object.entries(offer.receive)) {
      if (gameState.storage.getFreeSpace(res) < qty) {
        return { ok: false, error: t("errNoStorageSpace") };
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