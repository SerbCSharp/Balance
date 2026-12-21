import {
  getBuildingKind,
  resolveBuildingInputs,
  resolveBuildingOutputs,
  resolveBuildingCycleTime,
} from "../services/buildingKind.js";
import {
  isMonumentComplete,
  getCurrentMonumentStage,
  getMonumentPopulationCapacity,
  isMonumentStageMaterialsReady,
  getMonumentNeededInputs,
  deliverMonumentResource,
  stepMonumentConstruction,
} from "../services/monumentRules.js";
import {
  initPierState,
  togglePierAutoTrade,
  updatePierCycle,
} from "../services/pierRules.js";
import {
  getMaxInputBuffer,
  getMaxOutputBuffer,
  isOutputBufferFull,
  hasEnoughInputs,
  getNeededInputs,
  getReadyOutputs,
  stepProductionCycle,
} from "../services/productionRules.js";
import {
  serializeBuilding,
  hydrateBuilding,
} from "../services/buildingSerializer.js";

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

    initPierState(this);

    if (this.kind === "residential") {
      this.comfortRatio = 0;
    }

    if (this.kind === "monument") {
      this.stageIndex = 0;
      this.stageDelivered = {};
      this.stageProgress = 0;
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

  get requiresRoadConnection() {
    return (
      this.isProduction ||
      this.kind === "market" ||
      this.kind === "pier" ||
      (this.isMonument && !this.isMonumentComplete)
    );
  }

  get effectiveStatus() {
    if (this.isPaused) return "PAUSED";
    if (this.condition < this.maintenanceConfig.shutdownThreshold) {
      return "SHUTDOWN";
    }
    if (this.requiresRoadConnection) {
      if (!this.hasRoadAccess) return "NO_ROAD";
      if (this.cachedDeliveryTime === null) return "OUT_OF_RANGE";
    }
    return this.status;
  }

  getCurrentMonumentStage() {
    return getCurrentMonumentStage(this);
  }
  isMonumentStageMaterialsReady() {
    return isMonumentStageMaterialsReady(this);
  }
  getMonumentNeededInputs(inTransit = {}) {
    return getMonumentNeededInputs(this, inTransit);
  }
  deliverMonumentResource(res, qty) {
    deliverMonumentResource(this, res, qty);
  }
  updateMonumentConstruction(dt) {
    return stepMonumentConstruction(this, dt);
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
  getActiveOutputs(unlockedTechs = null) {
    return resolveBuildingOutputs(this.config, unlockedTechs);
  }
  getActiveCycleTime(unlockedTechs = null) {
    return resolveBuildingCycleTime(this.config, unlockedTechs);
  }

  canOperate(unlockedTechs = null, capacityMult = 1.0) {
    if (!this.isProduction || this.isPaused) return false;
    if (this.condition < this.maintenanceConfig.shutdownThreshold) return false;
    if (
      !this.hasRoadAccess ||
      isOutputBufferFull(this, capacityMult, unlockedTechs)
    ) {
      return false;
    }
    return hasEnoughInputs(this, this.getActiveInputs(unlockedTechs));
  }

  togglePause() {
    if (!this.isProduction) return;
    this.isPaused = !this.isPaused;
    this.assignedWorkers = 0;
    this.efficiency = this.isPaused ? 0 : this.efficiency;
    this.status = this.isPaused ? "PAUSED" : "IDLE";
  }

  toggleAutoTrade(offerId) {
    togglePierAutoTrade(this, offerId);
  }
  updateTradingPier(dt, awayOverride = null, dockOverride = null) {
    return updatePierCycle(this, dt, awayOverride, dockOverride);
  }

  getMaxInputBuffer(res, unlockedTechs = null, capacityMult = 1.0) {
    return getMaxInputBuffer(this, res, unlockedTechs, capacityMult);
  }
  getMaxOutputBuffer(res, capacityMult = 1.0, unlockedTechs = null) {
    return getMaxOutputBuffer(this, res, capacityMult, unlockedTechs);
  }
  getNeededInputs(inTransit = {}, unlockedTechs = null, capacityMult = 1.0) {
    return getNeededInputs(this, inTransit, unlockedTechs, capacityMult);
  }
  getReadyOutputs() {
    return getReadyOutputs(this);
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
    return stepProductionCycle(this, dt, unlockedTechs, capacityMult);
  }

  toJSON() {
    return serializeBuilding(this);
  }

  static fromJSON(bData, balanceConfig) {
    const cfg = balanceConfig.buildings[bData.type];
    if (!cfg) return null;

    const building = new Building({
      id: bData.id,
      type: bData.type,
      x: bData.x,
      y: bData.y,
      rotation: bData.rotation ?? 0,
      config: cfg,
      maintenanceConfig: balanceConfig.maintenance,
      logisticsConfig: balanceConfig.logistics,
    });

    return hydrateBuilding(building, bData);
  }
}
