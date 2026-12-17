export function initPierState(building) {
  if (building.kind !== "pier") return;
  building.shipPresent = true;
  building.shipTimer = building.config.shipDockDuration || 60;
  building.autoTradeOffers = new Set();
  building.autoTradedThisVisit = false;
  building.autoTradedOffersThisVisit = new Set();
  building.autoTradeCheckTimer = 0;
}

export function togglePierAutoTrade(building, offerId) {
  if (building.kind !== "pier") return;
  if (!building.autoTradeOffers) building.autoTradeOffers = new Set();
  if (!building.autoTradedOffersThisVisit) {
    building.autoTradedOffersThisVisit = new Set();
  }

  if (building.autoTradeOffers.has(offerId)) {
    building.autoTradeOffers.delete(offerId);
    building.autoTradedOffersThisVisit.delete(offerId);
  } else {
    building.autoTradeOffers.add(offerId);
    building.autoTradedOffersThisVisit.delete(offerId);
    building.autoTradedThisVisit = false;
    building.autoTradeCheckTimer = 0;
  }
}

export function updatePierCycle(
  building,
  dt,
  awayOverride = null,
  dockOverride = null,
) {
  if (building.kind !== "pier") return false;

  if (!building.autoTradedOffersThisVisit) {
    building.autoTradedOffersThisVisit = new Set();
    if (building.autoTradedThisVisit && building.autoTradeOffers) {
      for (const id of building.autoTradeOffers) {
        building.autoTradedOffersThisVisit.add(id);
      }
    }
  }

  if (building.condition < building.maintenanceConfig.shutdownThreshold) {
    building.status = "SHUTDOWN";
    return false;
  }
  if (!building.hasRoadAccess) {
    building.status = "NO_ROAD";
    return false;
  }

  building.status = "WORKING";
  const dockDur = dockOverride ?? building.config.shipDockDuration ?? 60;
  const awayDur = awayOverride ?? building.config.shipAwayDuration ?? 75;
  const limit = building.shipPresent ? dockDur : awayDur;
  if (building.shipTimer > limit) building.shipTimer = limit;

  building.shipTimer = (building.shipTimer ?? 0) - dt;
  if (building.shipTimer <= 0) {
    building.shipPresent = !building.shipPresent;
    building.shipTimer = building.shipPresent ? dockDur : awayDur;
    if (building.shipPresent) {
      building.autoTradedThisVisit = false;
      building.autoTradedOffersThisVisit.clear();
      building.autoTradeCheckTimer = 0;
    }
  }

  if (
    !building.shipPresent ||
    building.cachedDeliveryTime === null ||
    !building.autoTradeOffers?.size
  ) {
    return false;
  }

  const hasPendingOffers = Array.from(building.autoTradeOffers).some(
    (id) => !building.autoTradedOffersThisVisit.has(id),
  );
  if (!hasPendingOffers) {
    building.autoTradedThisVisit = true;
    return false;
  }

  building.autoTradeCheckTimer = (building.autoTradeCheckTimer ?? 0) - dt;
  if (building.autoTradeCheckTimer <= 0) {
    building.autoTradeCheckTimer = 1.0;
    return true;
  }
  return false;
}
