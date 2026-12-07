import { WorldGrid } from "../domain/entities/WorldGrid.js";
import { StoragePool } from "../domain/entities/StoragePool.js";

export class GameState {
  constructor(balanceConfig, techTreeConfig) {
    this.balanceConfig = balanceConfig;
    this.techTreeConfig = techTreeConfig;

    const { width, height } = balanceConfig.gridSize;
    this.grid = new WorldGrid(width, height);
    this.storage = new StoragePool(
      balanceConfig.startingResources,
      balanceConfig.storageCapacityPerResource,
    );

    // Карта построенных зданий: Map<id, Building>
    this.buildings = new Map();
    this.nextBuildingId = 1;

    // Виртуальные доставки ("невидимые тележки"):
    // { id, direction: 'TO_STORAGE' | 'FROM_STORAGE', targetBuildingId, resourceId, amount, remainingTime }
    this.deliveries = [];
    this.nextDeliveryId = 1;

    // Флаг необходимости пересчета дорожной сети и кэша маршрутов
    this.networkDirty = true;

    // Счетчик произведенных товаров за всю игру (для requirements в techTree)
    this.totalProduced = {};

    // Технологии и исследования (заполняются через #unlockInitialTechs)
    this.unlockedTechs = new Set();
    this.unlockedBuildings = new Set();
    this.unlockedRoads = new Set();
    this.globalProductionMultiplier = 1.0;

    // Текущее исследование: { techId, remainingTime, totalTime } | null
    this.activeResearch = null;

    // Сразу применяем стартовую технологию (cost/researchTime === 0)
    this.#unlockInitialTechs();
  }

  markNetworkDirty() {
    this.networkDirty = true;
  }

  #unlockInitialTechs() {
    for (const tech of Object.values(this.techTreeConfig)) {
      if (
        tech.prerequisites.length === 0 &&
        (tech.requirements?.researchTime ?? 0) === 0
      ) {
        this.applyTechUnlock(tech.id);
      }
    }
  }

  applyTechUnlock(techId) {
    const tech = this.techTreeConfig[techId];
    if (!tech || this.unlockedTechs.has(techId)) return;

    this.unlockedTechs.add(techId);

    for (const effect of tech.effects || []) {
      if (effect.type === "UNLOCK_BUILDING") {
        this.unlockedBuildings.add(effect.target);
      } else if (effect.type === "UNLOCK_ROAD") {
        this.unlockedRoads.add(effect.target);
      } else if (effect.type === "GLOBAL_PRODUCTION_SPEED") {
        this.globalProductionMultiplier *= effect.value;
      }
    }
  }

  getBuildingsList() {
    return Array.from(this.buildings.values());
  }

  getWarehouses() {
    return this.getBuildingsList().filter((b) => b.config.isStorage);
  }

  getMarkets() {
    return this.getBuildingsList().filter((b) => b.config.isMarket);
  }

  syncWarehouseCount() {
    this.storage.setWarehouseCount(this.getWarehouses().length);
  }

  recordProduction(resourceId, amount) {
    this.totalProduced[resourceId] =
      (this.totalProduced[resourceId] || 0) + amount;
  }
}
