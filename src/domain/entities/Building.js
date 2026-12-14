import {
  getBuildingKind,
  resolveBuildingInputs,
} from "../services/buildingKind.js";

export class Building {
  constructor({
    id,
    type,
    x,
    y,
    rotation = 0,
    config,
    maintenanceConfig,
    logisticsConfig,
  }) {
    this.id = id;
    this.type = type;
    this.x = x;
    this.y = y;
    this.rotation = ((rotation % 4) + 4) % 4;
    this.config = config;
    this.maintenanceConfig = maintenanceConfig;
    this.logisticsConfig = logisticsConfig;

    this.isPaused = false;
    this.condition = 100;
    this.cycleProgress = 0;

    this.inputBuffer = {};
    this.outputBuffer = {};
    this.marketStalls = {};

    if (this.kind === "pier") {
      this.shipPresent = true;
      this.shipTimer = config.shipDockDuration || 60;
      this.autoTradeOffers = new Set();
      this.autoTradedThisVisit = false;
    }

    this.assignedWorkers = 0;
    this.powerSupplyRatio = 1.0;
    this.efficiency = 1.0;
    this.hasRoadAccess = false;
    this.cachedDeliveryTime = null;
    this.cachedDeliveryPath = null;
    this.status = "IDLE";
  }

  get kind() {
    return getBuildingKind(this.config);
  }

  get workersRequired() {
    return this.config.workersRequired || 0;
  }

  get powerRequired() {
    return this.config.powerRequired || 0;
  }

  get powerOutput() {
    return this.config.powerOutput || 0;
  }

  get isProduction() {
    return this.kind === "production";
  }

  get effectivePopulationCapacity() {
    if (this.kind !== "residential") return 0;
    const baseCap = this.config.populationCapacity || 0;
    if (this.condition < this.maintenanceConfig.shutdownThreshold) {
      return 0;
    }
    if (this.condition < this.maintenanceConfig.criticalThreshold) {
      const mult = this.maintenanceConfig.criticalPenaltyMultiplier ?? 0.5;
      return Math.max(1, Math.floor(baseCap * mult));
    }
    return baseCap;
  }

  getActiveInputs(unlockedTechs = null) {
    return resolveBuildingInputs(this.config, unlockedTechs);
  }

  canOperate(unlockedTechs = null) {
    if (!this.isProduction || this.isPaused) return false;
    if (this.condition < this.maintenanceConfig.shutdownThreshold) return false;
    if (!this.hasRoadAccess) return false;
    if (this.#isOutputBufferFull()) return false;
    const inputs = this.getActiveInputs(unlockedTechs);
    if (!this.#hasEnoughInputs(inputs)) return false;
    return true;
  }

  togglePause() {
    if (!this.isProduction) return;
    this.isPaused = !this.isPaused;
    if (this.isPaused) {
      this.assignedWorkers = 0;
      this.efficiency = 0;
      this.status = "PAUSED";
    } else {
      this.status = "IDLE";
    }
  }

  toggleAutoTrade(offerId) {
    if (this.kind !== "pier") return;
    if (!this.autoTradeOffers) this.autoTradeOffers = new Set();

    if (this.autoTradeOffers.has(offerId)) {
      this.autoTradeOffers.delete(offerId);
    } else {
      this.autoTradeOffers.add(offerId);
      this.autoTradedThisVisit = false;
    }
  }

  updateTradingPier(
    dt,
    awayDurationOverride = null,
    dockDurationOverride = null,
  ) {
    if (this.kind !== "pier") return false;

    if (this.condition < this.maintenanceConfig.shutdownThreshold) {
      this.status = "SHUTDOWN";
      return false;
    }

    if (!this.hasRoadAccess) {
      this.status = "NO_ROAD";
      return false;
    }

    this.status = "WORKING";
    const dockDuration =
      dockDurationOverride ?? this.config.shipDockDuration ?? 60;
    const awayDuration =
      awayDurationOverride ?? this.config.shipAwayDuration ?? 75;

    if (this.shipPresent && this.shipTimer > dockDuration) {
      this.shipTimer = dockDuration;
    } else if (!this.shipPresent && this.shipTimer > awayDuration) {
      this.shipTimer = awayDuration;
    }

    this.shipTimer = (this.shipTimer ?? 0) - dt;

    if (this.shipTimer <= 0) {
      this.shipPresent = !this.shipPresent;
      this.shipTimer = this.shipPresent ? dockDuration : awayDuration;

      if (this.shipPresent) {
        this.autoTradedThisVisit = false;
      }
    }

    if (
      this.shipPresent &&
      !this.autoTradedThisVisit &&
      this.cachedDeliveryTime !== null &&
      this.autoTradeOffers &&
      this.autoTradeOffers.size > 0
    ) {
      this.autoTradedThisVisit = true;
      return true;
    }

    return false;
  }

  getMaxInputBuffer(resourceId, unlockedTechs = null) {
    const inputs = this.getActiveInputs(unlockedTechs);
    const perCycle = inputs[resourceId] || 0;
    return perCycle * this.logisticsConfig.bufferCycles;
  }

  getMaxOutputBuffer(resourceId) {
    const perCycle = this.config.outputs?.[resourceId] || 0;
    return perCycle * this.logisticsConfig.bufferCycles;
  }

  getNeededInputs(inTransitInputs = {}, unlockedTechs = null) {
    if (!this.isProduction || this.isPaused) return {};
    const inputs = this.getActiveInputs(unlockedTechs);
    const needed = {};

    for (const [res, perCycle] of Object.entries(inputs)) {
      const current =
        (this.inputBuffer[res] || 0) + (inTransitInputs[res] || 0);
      const target = perCycle * this.logisticsConfig.restockThresholdCycles;
      if (current < target) {
        needed[res] = this.getMaxInputBuffer(res, unlockedTechs) - current;
      }
    }
    return needed;
  }

  getReadyOutputs() {
    if (!this.isProduction || !this.config.outputs) return {};
    const ready = {};
    for (const [res, amount] of Object.entries(this.outputBuffer)) {
      if (amount > 0) ready[res] = amount;
    }
    return ready;
  }

  recalculateEfficiency(assignedWorkers, powerSupplyRatio = 1.0) {
    if (this.isPaused) {
      this.assignedWorkers = 0;
      this.powerSupplyRatio = 0;
      this.efficiency = 0;
      return;
    }

    this.assignedWorkers = assignedWorkers;
    this.powerSupplyRatio = this.powerRequired > 0 ? powerSupplyRatio : 1.0;

    if (this.condition < this.maintenanceConfig.shutdownThreshold) {
      this.efficiency = 0;
      return;
    }

    const workerFactor =
      this.workersRequired > 0
        ? Math.min(1, assignedWorkers / this.workersRequired)
        : 1;

    const powerFactor =
      this.powerRequired > 0 ? Math.max(0, Math.min(1, powerSupplyRatio)) : 1;

    let conditionFactor = this.condition / 100;

    if (this.condition < this.maintenanceConfig.criticalThreshold) {
      conditionFactor *= this.maintenanceConfig.criticalPenaltyMultiplier;
    }

    this.efficiency = workerFactor * powerFactor * conditionFactor;
  }

  updateMaintenance(dt, storagePool) {
    const wear = (this.config.wearRate || 0) * dt;
    this.condition = Math.max(0, this.condition - wear);

    if (
      this.condition <= this.maintenanceConfig.routineThreshold &&
      this.config.repairResource
    ) {
      const repairCost = { [this.config.repairResource]: 1 };
      if (storagePool.consume(repairCost)) {
        this.condition = Math.min(
          100,
          this.condition + this.maintenanceConfig.repairAmount,
        );
      }
    }
  }

  updateProduction(dt, unlockedTechs = null) {
    if (!this.isProduction) return null;

    if (this.isPaused) {
      this.status = "PAUSED";
      return null;
    }

    if (this.condition < this.maintenanceConfig.shutdownThreshold) {
      this.status = "SHUTDOWN";
      return null;
    }

    if (!this.hasRoadAccess) {
      this.status = "NO_ROAD";
      return null;
    }

    if (this.#isOutputBufferFull()) {
      this.status = "OUTPUT_FULL";
      return null;
    }

    const inputs = this.getActiveInputs(unlockedTechs);
    if (!this.#hasEnoughInputs(inputs)) {
      this.status = "NO_INPUTS";
      return null;
    }

    if (this.powerRequired > 0 && this.powerSupplyRatio <= 0) {
      this.status = "NO_POWER";
      return null;
    }

    if (this.efficiency <= 0) {
      this.status = "NO_WORKERS";
      return null;
    }

    this.status = "WORKING";
    this.cycleProgress += dt * this.efficiency;

    const cycleTime = this.config.cycleTime || 10;
    if (this.cycleProgress < cycleTime) {
      return null;
    }

    this.cycleProgress -= cycleTime;
    this.#consumeInputs(inputs);

    const produced = {};
    for (const [res, qty] of Object.entries(this.config.outputs || {})) {
      this.outputBuffer[res] = (this.outputBuffer[res] || 0) + qty;
      produced[res] = qty;
    }
    return produced;
  }

  #hasEnoughInputs(inputs) {
    for (const [res, qty] of Object.entries(inputs)) {
      if ((this.inputBuffer[res] || 0) < qty) return false;
    }
    return true;
  }

  #consumeInputs(inputs) {
    for (const [res, qty] of Object.entries(inputs)) {
      this.inputBuffer[res] = Math.max(0, (this.inputBuffer[res] || 0) - qty);
    }
  }

  #isOutputBufferFull() {
    for (const [res] of Object.entries(this.config.outputs || {})) {
      if ((this.outputBuffer[res] || 0) >= this.getMaxOutputBuffer(res)) {
        return true;
      }
    }
    return false;
  }
}
