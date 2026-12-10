import { WorldGrid } from "../domain/entities/WorldGrid.js";
import { StoragePool } from "../domain/entities/StoragePool.js";
import {
  CLUSTER_RADIUS,
  CLUSTER_BONUS,
  findNearbySupplier,
  getClusterMultiplier,
} from "../domain/services/clusterRules.js";

export { CLUSTER_RADIUS, CLUSTER_BONUS };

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
    this.cartSpeedMultiplier = 1.0;
    this.shipAwayDurationOverride = null;
    this.tradeVolumeMultiplier = 1;

    this.activeResearch = null;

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
      }
    }

    this.syncTechModifiers();
    this.markNetworkDirty();
  }

  syncTechModifiers() {
    this.globalProductionMultiplier = 1.0;
    this.buildingSpeedMultipliers = {};
    this.cartSpeedMultiplier = 1.0;
    this.shipAwayDurationOverride = null;
    this.tradeVolumeMultiplier = 1;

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
        } else if (effect.type === "CART_SPEED_MULTIPLIER") {
          this.cartSpeedMultiplier *= effect.value;
        } else if (effect.type === "FLEET_UPGRADE") {
          if (effect.shipAwayDuration !== undefined) {
            this.shipAwayDurationOverride =
              this.shipAwayDurationOverride === null
                ? effect.shipAwayDuration
                : Math.min(
                    this.shipAwayDurationOverride,
                    effect.shipAwayDuration,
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
  }

  getBuildingProductionMultiplier(buildingType) {
    return (
      this.globalProductionMultiplier *
      (this.buildingSpeedMultipliers[buildingType] || 1.0)
    );
  }

  findNearbySupplier(buildingCfg, x, y, excludeId = null) {
    return findNearbySupplier(
      this.buildings.values(),
      buildingCfg,
      x,
      y,
      excludeId,
    );
  }

  getClusterMultiplier(building) {
    return getClusterMultiplier(this.buildings.values(), building);
  }

  getLocalProductionMultiplier(building) {
    if (!building?.isProduction) return 1.0;
    return (
      this.grid.getSiteMultiplier(building.config, building.x, building.y) *
      this.getClusterMultiplier(building)
    );
  }

  enqueueDelivery({
    direction,
    targetBuildingId,
    resourceId,
    amount,
    duration,
    path = null,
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

  getMarkets() {
    return this.getBuildingsList().filter((b) => b.kind === "market");
  }

  syncWarehouseCount() {
    this.storage.setWarehouseCount(this.getWarehouses().length);
  }

  recordProduction(resourceId, amount) {
    this.totalProduced[resourceId] =
      (this.totalProduced[resourceId] || 0) + amount;
  }
}
