import {
  getBuildingKind,
  resolveBuildingInputs,
} from "../services/buildingKind.js";
import {
  isMonumentComplete,
  getCurrentMonumentStage,
  getMonumentPopulationCapacity,
  getMonumentNeededInputs,
  deliverMonumentResource,
} from "../services/monumentRules.js";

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

    if (this.kind === "monument") {
      this.stageIndex = 0;
      this.stageDelivered = {};
      this.residents = 0;
      this.consumptionTimer = 0;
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
  get isMonument() {
    return this.kind === "monument";
  }
  get isMonumentComplete() {
    return isMonumentComplete(this);
  }

  getCurrentMonumentStage() {
    return getCurrentMonumentStage(this);
  }
  getMonumentNeededInputs(inTransit = {}) {
    return getMonumentNeededInputs(this, inTransit);
  }
  deliverMonumentResource(res, qty) {
    deliverMonumentResource(this, res, qty);
  }

  get effectivePopulationCapacity() {
    const baseCap = this.isMonument
      ? getMonumentPopulationCapacity(this)
      : this.kind === "residential"
        ? this.config.populationCapacity || 0
        : 0;
    if (baseCap <= 0) return 0;
    if (this.condition < this.maintenanceConfig.shutdownThreshold) return 0;
    if (this.condition < this.maintenanceConfig.criticalThreshold) {
      const mult = this.maintenanceConfig.criticalPenaltyMultiplier ?? 0.5;
      const cap = Math.floor(baseCap * mult);
      return this.isMonument ? cap : Math.max(1, cap);
    }
    return baseCap;
  }

  getActiveInputs(unlockedTechs = null) {
    return resolveBuildingInputs(this.config, unlockedTechs);
  }

  canOperate(unlockedTechs = null, capacityMult = 1.0) {
    if (!this.isProduction || this.isPaused) return false;
    if (this.condition < this.maintenanceConfig.shutdownThreshold) return false;
    if (!this.hasRoadAccess || this.#isOutputBufferFull(capacityMult)) {
      return false;
    }
    return this.#hasEnoughInputs(this.getActiveInputs(unlockedTechs));
  }

  togglePause() {
    if (!this.isProduction) return;
    this.isPaused = !this.isPaused;
    this.assignedWorkers = 0;
    this.efficiency = this.isPaused ? 0 : this.efficiency;
    this.status = this.isPaused ? "PAUSED" : "IDLE";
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

  updateTradingPier(dt, awayOverride = null, dockOverride = null) {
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
    const dockDur = dockOverride ?? this.config.shipDockDuration ?? 60;
    const awayDur = awayOverride ?? this.config.shipAwayDuration ?? 75;
    const limit = this.shipPresent ? dockDur : awayDur;
    if (this.shipTimer > limit) this.shipTimer = limit;

    this.shipTimer = (this.shipTimer ?? 0) - dt;
    if (this.shipTimer <= 0) {
      this.shipPresent = !this.shipPresent;
      this.shipTimer = this.shipPresent ? dockDur : awayDur;
      if (this.shipPresent) this.autoTradedThisVisit = false;
    }

    if (
      this.shipPresent &&
      !this.autoTradedThisVisit &&
      this.cachedDeliveryTime !== null &&
      this.autoTradeOffers?.size > 0
    ) {
      this.autoTradedThisVisit = true;
      return true;
    }
    return false;
  }

  getMaxInputBuffer(res, unlockedTechs = null, capacityMult = 1.0) {
    const perCycle = this.getActiveInputs(unlockedTechs)[res] || 0;
    if (perCycle <= 0) return 0;
    const cycles = Math.max(
      this.logisticsConfig.bufferCycles,
      Math.round(this.logisticsConfig.bufferCycles * (capacityMult || 1.0)),
    );
    return perCycle * cycles;
  }

  getMaxOutputBuffer(res, capacityMult = 1.0) {
    const perCycle = this.config.outputs?.[res] || 0;
    if (perCycle <= 0) return 0;
    const cycles = Math.max(
      this.logisticsConfig.bufferCycles,
      Math.round(this.logisticsConfig.bufferCycles * (capacityMult || 1.0)),
    );
    return perCycle * cycles;
  }

  getNeededInputs(inTransit = {}, unlockedTechs = null, capacityMult = 1.0) {
    if (!this.isProduction || this.isPaused) return {};
    const inputs = this.getActiveInputs(unlockedTechs);
    const needed = {};
    const restockCycles = Math.max(
      this.logisticsConfig.restockThresholdCycles,
      Math.round(
        this.logisticsConfig.restockThresholdCycles * (capacityMult || 1.0),
      ),
    );
    for (const [res, perCycle] of Object.entries(inputs)) {
      const cur = (this.inputBuffer[res] || 0) + (inTransit[res] || 0);
      if (cur < perCycle * restockCycles) {
        needed[res] =
          this.getMaxInputBuffer(res, unlockedTechs, capacityMult) - cur;
      }
    }
    return needed;
  }

  getReadyOutputs() {
    if (!this.isProduction || !this.config.outputs) return {};
    const ready = {};
    for (const [res, amt] of Object.entries(this.outputBuffer)) {
      if (amt > 0) ready[res] = amt;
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

    const workerF =
      this.workersRequired > 0
        ? Math.min(1, assignedWorkers / this.workersRequired)
        : 1;
    const powerF =
      this.powerRequired > 0 ? Math.max(0, Math.min(1, powerSupplyRatio)) : 1;
    let condF = this.condition / 100;
    if (this.condition < this.maintenanceConfig.criticalThreshold) {
      condF *= this.maintenanceConfig.criticalPenaltyMultiplier;
    }
    this.efficiency = workerF * powerF * condF;
  }

  updateMaintenance(dt, storagePool) {
    this.condition = Math.max(
      0,
      this.condition - (this.config.wearRate || 0) * dt,
    );
    if (
      this.condition <= this.maintenanceConfig.routineThreshold &&
      this.config.repairResource &&
      storagePool.consume({ [this.config.repairResource]: 1 })
    ) {
      this.condition = Math.min(
        100,
        this.condition + this.maintenanceConfig.repairAmount,
      );
    }
  }

  updateProduction(dt, unlockedTechs = null, capacityMult = 1.0) {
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
    if (this.#isOutputBufferFull(capacityMult)) {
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
    if (this.cycleProgress < cycleTime) return null;

    this.cycleProgress -= cycleTime;
    this.#consumeInputs(inputs);

    const produced = {};
    for (const [res, qty] of Object.entries(this.config.outputs || {})) {
      const maxBuf = this.getMaxOutputBuffer(res, capacityMult);
      const curBuf = this.outputBuffer[res] || 0;
      const added = Math.max(0, Math.min(qty, maxBuf - curBuf));
      if (added > 0) {
        this.outputBuffer[res] = curBuf + added;
        produced[res] = added;
      }
    }
    return produced;
  }

  #hasEnoughInputs(inputs) {
    return Object.entries(inputs).every(
      ([res, qty]) => (this.inputBuffer[res] || 0) >= qty,
    );
  }

  #consumeInputs(inputs) {
    for (const [res, qty] of Object.entries(inputs)) {
      this.inputBuffer[res] = Math.max(0, (this.inputBuffer[res] || 0) - qty);
    }
  }

  #isOutputBufferFull(capacityMult = 1.0) {
    const outputs = Object.keys(this.config.outputs || {});
    if (outputs.length === 0) return false;
    return outputs.every(
      (res) =>
        (this.outputBuffer[res] || 0) >=
        this.getMaxOutputBuffer(res, capacityMult),
    );
  }
}
