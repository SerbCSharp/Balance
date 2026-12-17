import { WorldGrid } from "../domain/entities/WorldGrid.js";
import { StoragePool } from "../domain/entities/StoragePool.js";
import { EconomyService } from "../domain/services/EconomyService.js";
import {
  findNearbySupplier,
  findNearbyFertilizerFactory,
  getClusterMultiplier,
  getFertilizerMultiplier,
} from "../domain/services/clusterRules.js";

const SHIP_TIER_ORDER = [
  "cog",
  "carrack",
  "steamer",
  "cargo_ship",
  "container_ship",
];

const TRANSPORT_TIER_ORDER = [
  "handcart",
  "wagon",
  "steam_truck",
  "diesel_truck",
];

const SPEED_LEVELS = [0.5, 1, 2, 4];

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

    this.deliveries = [];
    this.nextDeliveryId = 1;

    this.networkDirty = true;
    this.totalProduced = {};

    this.unlockedTechs = new Set();
    this.unlockedBuildings = new Set();
    this.unlockedRoads = new Set();
    this.globalProductionMultiplier = 1.0;
    this.buildingSpeedMultipliers = {};
    this.buildingRadiusBonuses = {};
    this.shipTier = "cog";
    this.shipAwayDurationOverride = null;
    this.shipDockDurationOverride = null;
    this.tradeVolumeMultiplier = 1;
    this.transportTier = "handcart";
    this.cartSpeedMultiplier = 1.0;
    this.cartCapacityMultiplier = 1.0;
    this.warehouseCapacityMultiplier = 1.0;
    this.marketCapacityMultiplier = 1.0;

    this.activeResearch = null;

    this.isPaused = false;
    this.gameSpeed = 1;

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

    for (const effect of tech.effects || []) {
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
    this.globalProductionMultiplier = 1.0;
    this.buildingSpeedMultipliers = {};
    this.buildingRadiusBonuses = {};
    this.shipTier = "cog";
    this.shipAwayDurationOverride = null;
    this.shipDockDurationOverride = null;
    this.tradeVolumeMultiplier = 1;
    this.transportTier = "handcart";
    this.cartSpeedMultiplier = 1.0;
    this.cartCapacityMultiplier = 1.0;
    this.warehouseCapacityMultiplier = 1.0;
    this.marketCapacityMultiplier = 1.0;

    for (const techId of this.unlockedTechs) {
      const tech = this.techTreeConfig[techId];
      for (const effect of tech?.effects || []) {
        if (effect.type === "GLOBAL_PRODUCTION_SPEED") {
          this.globalProductionMultiplier *= effect.value;
        } else if (effect.type === "BUILDING_SPEED_MULTIPLIER") {
          for (const target of effect.targets || []) {
            this.buildingSpeedMultipliers[target] =
              (this.buildingSpeedMultipliers[target] || 1.0) * effect.value;
          }
        } else if (effect.type === "BUILDING_RADIUS_BONUS") {
          for (const target of effect.targets || []) {
            this.buildingRadiusBonuses[target] =
              (this.buildingRadiusBonuses[target] || 0) + (effect.value || 0);
          }
        } else if (effect.type === "WAREHOUSE_CAPACITY_MULTIPLIER") {
          this.warehouseCapacityMultiplier = Math.max(
            this.warehouseCapacityMultiplier,
            effect.value || 1.0,
          );
        } else if (effect.type === "MARKET_CAPACITY_MULTIPLIER") {
          this.marketCapacityMultiplier = Math.max(
            this.marketCapacityMultiplier,
            effect.value || 1.0,
          );
        } else if (effect.type === "TRANSPORT_UPGRADE") {
          if (effect.tier) {
            const curRank = TRANSPORT_TIER_ORDER.indexOf(this.transportTier);
            const nextRank = TRANSPORT_TIER_ORDER.indexOf(effect.tier);
            if (nextRank > curRank) {
              this.transportTier = effect.tier;
            }
          }
          if (effect.speedMultiplier) {
            this.cartSpeedMultiplier = Math.max(
              this.cartSpeedMultiplier,
              effect.speedMultiplier,
            );
          }
          if (effect.capacityMultiplier) {
            this.cartCapacityMultiplier = Math.max(
              this.cartCapacityMultiplier,
              effect.capacityMultiplier,
            );
          }
        } else if (effect.type === "FLEET_UPGRADE") {
          if (effect.shipTier) {
            const curRank = SHIP_TIER_ORDER.indexOf(this.shipTier);
            const nextRank = SHIP_TIER_ORDER.indexOf(effect.shipTier);
            if (nextRank > curRank) {
              this.shipTier = effect.shipTier;
            }
          }
          if (effect.shipAwayDuration !== undefined) {
            this.shipAwayDurationOverride =
              this.shipAwayDurationOverride === null
                ? effect.shipAwayDuration
                : Math.min(
                    this.shipAwayDurationOverride,
                    effect.shipAwayDuration,
                  );
          }
          if (effect.shipDockDuration !== undefined) {
            this.shipDockDurationOverride =
              this.shipDockDurationOverride === null
                ? effect.shipDockDuration
                : Math.min(
                    this.shipDockDurationOverride,
                    effect.shipDockDuration,
                  );
          }
          if (effect.tradeVolumeMultiplier) {
            this.tradeVolumeMultiplier = Math.max(
              this.tradeVolumeMultiplier,
              effect.tradeVolumeMultiplier,
            );
          }
        }
      }
    }

    this.storage.setCapacityMultiplier(this.warehouseCapacityMultiplier);
  }

  getDataCenterBonuses() {
    return EconomyService.getDataCenterBonuses(
      this.getBuildingsList(),
      this.unlockedTechs,
    );
  }

  getBuildingProductionMultiplier(buildingType) {
    const dc = this.getDataCenterBonuses();
    return (
      this.globalProductionMultiplier *
      dc.productionMultiplier *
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
