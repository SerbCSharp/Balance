const SHIP_TIER_ORDER = [
  "cog",
  "carrack",
  "steamer",
  "cargo_ship",
  "container_ship",
  "hydro_trimaran",
];

const TRANSPORT_TIER_ORDER = [
  "handcart",
  "wagon",
  "steam_truck",
  "diesel_truck",
];

export function computeTechModifiers(unlockedTechs, techTreeConfig) {
  const mods = {
    globalProductionMultiplier: 1.0,
    buildingSpeedMultipliers: {},
    buildingRadiusBonuses: {},
    shipTier: "cog",
    shipAwayDurationOverride: null,
    shipDockDurationOverride: null,
    tradeVolumeMultiplier: 1,
    transportTier: "handcart",
    cartSpeedMultiplier: 1.0,
    cartCapacityMultiplier: 1.0,
    warehouseCapacityMultiplier: 1.0,
    marketCapacityMultiplier: 1.0,
  };

  for (const techId of unlockedTechs) {
    const tech = techTreeConfig[techId];
    for (const effect of tech?.effects || []) {
      if (effect.type === "GLOBAL_PRODUCTION_SPEED") {
        mods.globalProductionMultiplier *= effect.value;
      } else if (effect.type === "BUILDING_SPEED_MULTIPLIER") {
        for (const target of effect.targets || []) {
          mods.buildingSpeedMultipliers[target] =
            (mods.buildingSpeedMultipliers[target] || 1.0) * effect.value;
        }
      } else if (effect.type === "BUILDING_RADIUS_BONUS") {
        for (const target of effect.targets || []) {
          mods.buildingRadiusBonuses[target] =
            (mods.buildingRadiusBonuses[target] || 0) + (effect.value || 0);
        }
      } else if (effect.type === "WAREHOUSE_CAPACITY_MULTIPLIER") {
        mods.warehouseCapacityMultiplier = Math.max(
          mods.warehouseCapacityMultiplier,
          effect.value || 1.0,
        );
      } else if (effect.type === "MARKET_CAPACITY_MULTIPLIER") {
        mods.marketCapacityMultiplier = Math.max(
          mods.marketCapacityMultiplier,
          effect.value || 1.0,
        );
      } else if (effect.type === "TRANSPORT_UPGRADE") {
        if (effect.tier) {
          const curRank = TRANSPORT_TIER_ORDER.indexOf(mods.transportTier);
          const nextRank = TRANSPORT_TIER_ORDER.indexOf(effect.tier);
          if (nextRank > curRank) {
            mods.transportTier = effect.tier;
          }
        }
        if (effect.speedMultiplier) {
          mods.cartSpeedMultiplier = Math.max(
            mods.cartSpeedMultiplier,
            effect.speedMultiplier,
          );
        }
        if (effect.capacityMultiplier) {
          mods.cartCapacityMultiplier = Math.max(
            mods.cartCapacityMultiplier,
            effect.capacityMultiplier,
          );
        }
      } else if (effect.type === "FLEET_UPGRADE") {
        if (effect.shipTier) {
          const curRank = SHIP_TIER_ORDER.indexOf(mods.shipTier);
          const nextRank = SHIP_TIER_ORDER.indexOf(effect.shipTier);
          if (nextRank > curRank) {
            mods.shipTier = effect.shipTier;
          }
        }
        if (effect.shipAwayDuration !== undefined) {
          mods.shipAwayDurationOverride =
            mods.shipAwayDurationOverride === null
              ? effect.shipAwayDuration
              : Math.min(
                  mods.shipAwayDurationOverride,
                  effect.shipAwayDuration,
                );
        }
        if (effect.shipDockDuration !== undefined) {
          mods.shipDockDurationOverride =
            mods.shipDockDurationOverride === null
              ? effect.shipDockDuration
              : Math.min(
                  mods.shipDockDurationOverride,
                  effect.shipDockDuration,
                );
        }
        if (effect.tradeVolumeMultiplier) {
          mods.tradeVolumeMultiplier = Math.max(
            mods.tradeVolumeMultiplier,
            effect.tradeVolumeMultiplier,
          );
        }
      }
    }
  }

  return mods;
}
