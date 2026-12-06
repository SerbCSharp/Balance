export class StoragePool {
  constructor(initialResources = {}, baseCapacityPerWarehouse = 100) {
    this.resources = { ...initialResources };
    this.baseCapacityPerWarehouse = baseCapacityPerWarehouse;
    this.warehouseCount = 0;
    this.capacityMultiplier = 1;
  }

  setWarehouseCount(count) {
    this.warehouseCount = Math.max(0, count);
  }

  setCapacityMultiplier(multiplier) {
    this.capacityMultiplier = multiplier;
  }

  /** Максимальная вместимость каждого отдельного вида товара */
  getMaxCapacityPerResource() {
    // Даже без построенного склада даем стартовый буфер, чтобы не потерять стартовые ресурсы
    const effectiveWarehouses = Math.max(1, this.warehouseCount);
    return Math.floor(
      effectiveWarehouses *
        this.baseCapacityPerWarehouse *
        this.capacityMultiplier,
    );
  }

  getAmount(resourceId) {
    return this.resources[resourceId] || 0;
  }

  getFreeSpace(resourceId) {
    return Math.max(
      0,
      this.getMaxCapacityPerResource() - this.getAmount(resourceId),
    );
  }

  has(costMap) {
    for (const [res, qty] of Object.entries(costMap)) {
      if (this.getAmount(res) < qty) return false;
    }
    return true;
  }

  consume(costMap) {
    if (!this.has(costMap)) return false;
    for (const [res, qty] of Object.entries(costMap)) {
      this.resources[res] = this.getAmount(res) - qty;
    }
    return true;
  }

  /** Добавляет ресурс с учетом лимита склада. Возвращает реально добавленное количество */
  add(resourceId, amount) {
    if (amount <= 0) return 0;
    const free = this.getFreeSpace(resourceId);
    const added = Math.min(free, amount);
    if (added > 0) {
      this.resources[resourceId] = this.getAmount(resourceId) + added;
    }
    return added;
  }

  getSnapshot() {
    return { ...this.resources };
  }
}
