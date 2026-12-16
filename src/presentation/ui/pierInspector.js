import { getAvailableTradeOffers } from "../../domain/services/tradeOfferRules.js";
import { formatCost } from "./uiConstants.js";
import { t, getShipTierName } from "../../infrastructure/i18n.js";

export function renderTradingPierHeader(gameState, b) {
  const shipType = getShipTierName(gameState.shipTier);
  const volumeMult = gameState.tradeVolumeMultiplier || 1;
  const dockDur =
    gameState.shipDockDurationOverride ?? b.config.shipDockDuration ?? 60;
  const awayDur =
    gameState.shipAwayDurationOverride ?? b.config.shipAwayDuration ?? 75;

  const secLeft = Math.max(0, Math.ceil(b.shipTimer ?? 0));
  const shipText = b.shipPresent
    ? `<b style="color:#4ade80">${t("inspShipDocked", { sec: secLeft })}</b>`
    : `<b style="color:#fbbf24">${t("inspShipAway", { sec: secLeft })}</b>`;

  const meta = t("inspShipMeta", {
    type: shipType,
    mult: volumeMult,
    dock: dockDur,
    away: awayDur,
  }).replace(`${shipType} `, "");

  return `
    <div class="insp-row"><span>${t("inspShip")}</span> <b>${shipType}</b> ${meta}</div>
    <div class="insp-row"><span>${t("inspVoyageStatus")}</span> ${shipText}</div>
  `;
}

export function renderTradingPierOffers(gameState, b, shutdownThreshold) {
  const volumeMult = gameState.tradeVolumeMultiplier || 1;
  const canTrade =
    b.shipPresent &&
    b.hasRoadAccess &&
    b.cachedDeliveryTime !== null &&
    b.condition >= shutdownThreshold;

  const offersHtml = getAvailableTradeOffers(
    b,
    gameState.unlockedTechs,
    volumeMult,
  )
    .map((offer) => {
      const disabled =
        !canTrade || !gameState.storage.has(offer.give) ? "disabled" : "";
      const isAuto = b.autoTradeOffers?.has(offer.id);
      return `
        <div class="trade-offer-row">
          <button class="trade-offer-btn" data-offer="${offer.id}" ${disabled}>
            <span><b>${formatCost(offer.give)}</b></span>
            <span style="color:#4ade80">→ <b>${formatCost(offer.receive)}</b></span>
          </button>
          <button class="trade-auto-btn ${isAuto ? "active" : ""}" data-offer="${offer.id}" title="${t("inspAutoTitle")}">
            ${t("inspAutoBtn")}
          </button>
        </div>
      `;
    })
    .join("");

  return `<b>${t("inspBarterTitle")}</b><div class="trade-offers-list">${offersHtml}</div>`;
}
