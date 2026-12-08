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

    // Ручная пауза работы здания игроком
    this.isPaused = false;

    // Техническое состояние (0..100%)
    this.condition = 100;

    // Прогресс текущего производственного цикла (0..cycleTime)
    this.cycleProgress = 0;

    // Внутренние буферы сырья и готовой продукции
    this.inputBuffer = {};
    this.outputBuffer = {};

    // Для рынков: прилавки потребительских товаров
    this.marketStalls = {};

    // Текущие показатели эффективности и логистики
    this.assignedWorkers = 0;
    this.efficiency = 1.0;
    this.hasRoadAccess = false;
    this.cachedDeliveryTime = null;
    this.status = "IDLE"; // WORKING | PAUSED | NO_ROAD | NO_INPUTS | OUTPUT_FULL | NO_WORKERS | SHUTDOWN | IDLE
  }

  get workersRequired() {
    return this.config.workersRequired || 0;
  }

  get isProduction() {
    return (
      !this.config.isStorage &&
      !this.config.isMarket &&
      !this.config.isResidential
    );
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

  /** Вместимость входного буфера по конкретному ресурсу */
  getMaxInputBuffer(resourceId) {
    const perCycle = this.config.inputs?.[resourceId] || 0;
    return perCycle * this.logisticsConfig.bufferCycles;
  }

  /** Вместимость выходного буфера по конкретному ресурсу */
  getMaxOutputBuffer(resourceId) {
    const perCycle = this.config.outputs?.[resourceId] || 0;
    return perCycle * this.logisticsConfig.bufferCycles;
  }

  /** Сколько сырья нужно заказать со склада (учитывая уже едущие тележки) */
  getNeededInputs(inTransitInputs = {}) {
    if (!this.isProduction || this.isPaused || !this.config.inputs) return {};
    const needed = {};

    for (const [res, perCycle] of Object.entries(this.config.inputs)) {
      const current =
        (this.inputBuffer[res] || 0) + (inTransitInputs[res] || 0);
      const target = perCycle * this.logisticsConfig.restockThresholdCycles;
      if (current < target) {
        needed[res] = this.getMaxInputBuffer(res) - current;
      }
    }
    return needed;
  }

  /** Сколько готовой продукции готово к отправке на склад */
  getReadyOutputs() {
    if (!this.isProduction || !this.config.outputs) return {};
    const ready = {};
    for (const [res, amount] of Object.entries(this.outputBuffer)) {
      if (amount > 0) ready[res] = amount;
    }
    return ready;
  }

  /** Расчет КПД с учетом паузы, штата, прочности и критического износа */
  recalculateEfficiency(assignedWorkers) {
    if (this.isPaused) {
      this.assignedWorkers = 0;
      this.efficiency = 0;
      return;
    }

    this.assignedWorkers = assignedWorkers;

    if (this.condition < this.maintenanceConfig.shutdownThreshold) {
      this.efficiency = 0;
      return;
    }

    const workerFactor =
      this.workersRequired > 0
        ? Math.min(1, assignedWorkers / this.workersRequired)
        : 1;

    let conditionFactor = this.condition / 100;

    if (this.condition < this.maintenanceConfig.criticalThreshold) {
      conditionFactor *= this.maintenanceConfig.criticalPenaltyMultiplier;
    }

    this.efficiency = workerFactor * conditionFactor;
  }

  /** Обновление износа и автоматический ремонт при падении ниже routineThreshold */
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

  /** Тик производства. Возвращает объект произведенных ресурсов за этот тик (или null) */
  updateProduction(dt) {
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

    if (!this.#hasEnoughInputs()) {
      this.status = "NO_INPUTS";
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
    this.#consumeInputs();

    const produced = {};
    for (const [res, qty] of Object.entries(this.config.outputs || {})) {
      this.outputBuffer[res] = (this.outputBuffer[res] || 0) + qty;
      produced[res] = qty;
    }
    return produced;
  }

  #hasEnoughInputs() {
    for (const [res, qty] of Object.entries(this.config.inputs || {})) {
      if ((this.inputBuffer[res] || 0) < qty) return false;
    }
    return true;
  }

  #consumeInputs() {
    for (const [res, qty] of Object.entries(this.config.inputs || {})) {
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
