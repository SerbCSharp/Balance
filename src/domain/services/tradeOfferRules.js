export function getAvailableTradeOffers(
  pier,
  unlockedTechs,
  tradeVolumeMultiplier = 1,
) {
  const baseOffers = pier?.config?.tradeOffers || [];
  const volumeMult = tradeVolumeMultiplier || 1;
  const scaleMap = (map) =>
    Object.fromEntries(
      Object.entries(map || {}).map(([res, qty]) => [res, qty * volumeMult]),
    );

  return baseOffers
    .filter(
      (offer) =>
        (!offer.requiredTech || unlockedTechs.has(offer.requiredTech)) &&
        (!offer.obsoleteAfterTech ||
          !unlockedTechs.has(offer.obsoleteAfterTech)),
    )
    .map((offer) => ({
      ...offer,
      give: scaleMap(offer.give),
      receive: scaleMap(offer.receive),
    }));
}
