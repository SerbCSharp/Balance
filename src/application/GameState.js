import { WorldGrid } from "../domain/entities/WorldGrid.js";
import { StoragePool } from "../domain/entities/StoragePool.js";
import { EconomyService } from "../domain/services/EconomyService.js";
import { computeTechModifiers } from "./techModifiers.js";
import {
  findNearbySupplier,
  findNearbyFertilizerFactory,
  getClusterMultiplier,
  getFertilizerMultiplier,
} from "../domain/services/clusterRules.js";

const SPEED_LEVELS = Array.of(0.5, 1, 2, 4);

function createRandomMapSeed() {
  return Math.floor(Math.random() * 999999) + 1;
}

export class GameState {
  constructor(balanceConfig, techTreeConfig, mapSeed = createRandomMapSeed()) {
    this.balanceConfig = balanceConfig;
    this.techTreeConfig = techTreeConfig;
    const { width, height } = balanceConfig.gridSize;
    this.grid = new WorldGrid(width, height, mapSeed);
    this.storage = new StoragePool(
      balanceConfig.startingResources,
      balanceConfig.storageCapacityPerResource,
    );
    this.buildings = new Map();
    this.nextBuildingId = 1;
    this.deliveries = Array.of();
    this.nextDeliveryId = 1;
    this.networkDirty = true;
    this.totalProduced = {};
    this.unlockedTechs = new Set();
    this.unlockedBuildings = new Set();
    this.unlockedRoads = new Set();
    this.activeResearch = null;
    this.isPaused = false;
    this.gameSpeed = 1;
    this.syncTechModifiers();
    this.#unlockInitialTechs();
  }

  togglePause() {
    this.isPaused = !this.isPaused;
    return this.isPaused;
  }

  changeGameSpeed(delta) {
    const curIdx = SPEED_LEVELS.indexOf(this.gameSpeed);
    const baseIdx = curIdx === -1 ? 1 : curIdx;
    const nextIdx = Math.max(
      0,
      Math.min(SPEED_LEVELS.length - 1, baseIdx + delta),
    );
    this.gameSpeed = SPEED_LEVELS[nextIdx];
    this.isPaused = false;
    return this.gameSpeed;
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
    for (const effect of tech.effects || Array.of()) {
      if (effect.type === "UNLOCK_BUILDING") {
        this.unlockedBuildings.add(effect.target);
      } else if (effect.type === "UNLOCK_ROAD") {
        this.unlockedRoads.add(effect.target);
      }
    }
    this.syncTechModifiers();
    this.markNetworkDirty();
  }

  syncTechModifiers() {
    Object.assign(
      this,
      computeTechModifiers(this.unlockedTechs, this.techTreeConfig),
    );
    this.storage.setCapacityMultiplier(this.warehouseCapacityMultiplier);
  }

  getDataCenterBonuses() {
    return EconomyService.getDataCenterBonuses(
      this.getBuildingsList(),
      this.unlockedTechs,
    );
  }

  getProsperityBonuses() {
    return EconomyService.getProsperityBonuses(
      this.getBuildingsList(),
      this.balanceConfig.prosperity,
    );
  }

  getBuildingProductionMultiplier(buildingType) {
    const dc = this.getDataCenterBonuses();
    const prosperity = this.getProsperityBonuses();
    return (
      this.globalProductionMultiplier *
      dc.productionMultiplier *
      prosperity.productionMultiplier *
      (this.buildingSpeedMultipliers[buildingType] || 1.0)
    );
  }

  getBuildingServiceRadius(buildingOrType, cfgOverride = null) {
    const type =
      typeof buildingOrType === "string"
        ? buildingOrType
        : buildingOrType?.type;
    const cfg =
      cfgOverride ||
      (typeof buildingOrType === "string"
        ? this.balanceConfig.buildings[type]
        : buildingOrType?.config);
    const base = cfg?.serviceRadius ?? 0;
    if (!base) return 0;
    return base + (this.buildingRadiusBonuses[type] || 0);
  }

  findNearbySupplier(buildingCfg, x, y, excludeId = null) {
    return findNearbySupplier(
      this.buildings.values(),
      buildingCfg,
      x,
      y,
      excludeId,
      this.unlockedTechs,
    );
  }

  findNearbyFertilizerFactory(buildingType, x, y, requireWorking = true) {
    return findNearbyFertilizerFactory(
      this.buildings.values(),
      buildingType,
      x,
      y,
      requireWorking,
    );
  }

  getClusterMultiplier(building) {
    return getClusterMultiplier(
      this.buildings.values(),
      building,
      this.unlockedTechs,
    );
  }

  getFertilizerMultiplier(building) {
    return getFertilizerMultiplier(this.buildings.values(), building);
  }

  getLocalProductionMultiplier(building) {
    if (!building?.isProduction) return 1.0;
    return (
      this.grid.getSiteMultiplier(building.config, building.x, building.y) *
      this.getClusterMultiplier(building) *
      this.getFertilizerMultiplier(building)
    );
  }

  enqueueDelivery({
    direction,
    targetBuildingId,
    resourceId,
    amount,
    duration,
    path = null,
    isDrone = false,
  }) {
    const delivery = {
      id: this.nextDeliveryId++,
      direction,
      targetBuildingId,
      resourceId,
      amount,
      remainingTime: duration,
      totalTime: duration,
      path: path || null,
      isDrone: Boolean(isDrone),
    };
    this.deliveries.push(delivery);
    return delivery;
  }

  getBuildingsList() {
    return Array.from(this.buildings.values());
  }

  getWarehouses() {
    return this.getBuildingsList().filter((b) => b.kind === "storage");
  }

  syncWarehouseCount() {
    const totalSlots = this.getWarehouses().reduce(
      (sum, w) => sum + (w.config?.storageSlotWeight || 1),
      0,
    );
    this.storage.setWarehouseCount(totalSlots);
  }

  recordProduction(resourceId, amount) {
    this.totalProduced[resourceId] =
      (this.totalProduced[resourceId] || 0) + amount;
  }
}

