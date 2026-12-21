export function serializeBuilding(building) {
  const data = {
    id: building.id,
    type: building.type,
    x: building.x,
    y: building.y,
    rotation: building.rotation ?? 0,
    isPaused: Boolean(building.isPaused),
    condition: building.condition,
    cycleProgress: building.cycleProgress,
    inputBuffer: { ...building.inputBuffer },
    outputBuffer: { ...building.outputBuffer },
  };

  if (building.kind === "market") {
    data.marketStalls = { ...building.marketStalls };
  }

  if (building.kind === "residential" || building.kind === "monument") {
    data.residents = building.residents;
    data.consumptionTimer = building.consumptionTimer;
    if (building.kind === "residential") {
      data.comfortRatio = building.comfortRatio ?? 0;
    }
  }

  if (building.kind === "pier") {
    data.shipPresent = building.shipPresent;
    data.shipTimer = building.shipTimer;
    data.autoTradeOffers = building.autoTradeOffers
      ? Array.from(building.autoTradeOffers)
      : undefined;
    data.autoTradedOffersThisVisit = building.autoTradedOffersThisVisit
      ? Array.from(building.autoTradedOffersThisVisit)
      : undefined;
    data.autoTradedThisVisit = building.autoTradedThisVisit;
  }

  if (building.kind === "monument") {
    data.stageIndex = building.stageIndex;
    data.stageDelivered = building.stageDelivered
      ? { ...building.stageDelivered }
      : undefined;
    data.stageProgress = building.stageProgress;
  }

  return data;
}

export function hydrateBuilding(building, bData) {
  building.isPaused = Boolean(bData.isPaused);
  if (building.isPaused) {
    building.status = "PAUSED";
    building.efficiency = 0;
  }
  building.condition = bData.condition ?? 100;
  building.cycleProgress = bData.cycleProgress ?? 0;
  building.inputBuffer = { ...(bData.inputBuffer || {}) };
  building.outputBuffer = { ...(bData.outputBuffer || {}) };
  building.marketStalls = { ...(bData.marketStalls || {}) };

  if (bData.residents !== undefined) building.residents = bData.residents;
  if (bData.consumptionTimer !== undefined) {
    building.consumptionTimer = bData.consumptionTimer;
  }
  if (bData.comfortRatio !== undefined) {
    building.comfortRatio = bData.comfortRatio;
  }
  if (bData.shipPresent !== undefined) building.shipPresent = bData.shipPresent;
  if (bData.shipTimer !== undefined) building.shipTimer = bData.shipTimer;

  if (Array.isArray(bData.autoTradeOffers)) {
    building.autoTradeOffers = new Set(bData.autoTradeOffers);
  }
  if (Array.isArray(bData.autoTradedOffersThisVisit)) {
    building.autoTradedOffersThisVisit = new Set(
      bData.autoTradedOffersThisVisit,
    );
  } else if (bData.autoTradedThisVisit && building.autoTradeOffers) {
    building.autoTradedOffersThisVisit = new Set(building.autoTradeOffers);
  }
  if (bData.autoTradedThisVisit !== undefined) {
    building.autoTradedThisVisit = Boolean(bData.autoTradedThisVisit);
  }

  if (bData.stageIndex !== undefined) building.stageIndex = bData.stageIndex;
  if (bData.stageDelivered !== undefined) {
    building.stageDelivered = { ...(bData.stageDelivered || {}) };
  }
  if (bData.stageProgress !== undefined) {
    building.stageProgress = bData.stageProgress;
  }

  return building;
}
