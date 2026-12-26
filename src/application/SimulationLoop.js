import { PathfindingService } from "../domain/services/PathfindingService.js";
import { EconomyService } from "../domain/services/EconomyService.js";
import { LogisticsService } from "../domain/services/LogisticsService.js";
import { stepMaintenance } from "../domain/services/maintenanceRules.js";
import { TradeCommand } from "./commands/TradeCommand.js";

export class SimulationLoop {
  constructor(gameState) {
    this.state = gameState;
    const { roads, baseCartSpeed, logistics, consumerGoods, luxuryGoods } =
      gameState.balanceConfig;

    const pathfinder = new PathfindingService(
      gameState.grid,
      roads,
      baseCartSpeed,
      logistics.minConditionSpeedFactor,
    );
    this.economy = new EconomyService(consumerGoods, luxuryGoods);
    this.logistics = new LogisticsService(pathfinder, this.economy);

    this.wearDirty = false;
    this.wearRebuildTimer = 0;
  }

  fastForward(seconds, step = 1.0) {
    let remaining = Math.floor(Math.max(0, seconds || 0));
    if (remaining <= 0) return false;

    const coarseThreshold = 600;
    if (remaining > coarseThreshold) {
      let coarseRemaining = remaining - coarseThreshold;
      const coarseStep = Math.max(step, 5.0);
      while (coarseRemaining > 0) {
        const dt = Math.min(coarseStep, coarseRemaining);
        this.update(dt);
        coarseRemaining -= dt;
      }
      remaining = coarseThreshold;
    }

    while (remaining > 0) {
      const dt = Math.min(step, remaining);
      this.update(dt);
      remaining -= dt;
    }
    return true;
  }

  update(dt) {
    const buildings = this.state.getBuildingsList();
    const warehouses = this.state.getWarehouses();

    this.logistics.pathfinder.setCartSpeedMultiplier(
      this.state.cartSpeedMultiplier,
    );

    this.#updateRoadMaintenance(dt);

    if (this.wearDirty) {
      this.wearRebuildTimer += dt;
      if (this.wearRebuildTimer >= 1.0) {
        this.state.markNetworkDirty();
        this.wearDirty = false;
        this.wearRebuildTimer = 0;
      }
    }

    if (this.state.networkDirty) {
      this.logistics.rebuildRoadNetworkCache(this.state, buildings, warehouses);
      this.state.networkDirty = false;
      this.wearDirty = false;
      this.wearRebuildTimer = 0;
    }

    this.logistics.updateDeliveries(this.state, dt);

    this.economy.updateResidential(
      buildings,
      dt,
      this.state.buildingRadiusBonuses,
      this.state.unlockedTechs,
    );

    const totalPopulation = EconomyService.getTotalPopulation(buildings);
    this.economy.distributeWorkers(
      buildings,
      totalPopulation,
      this.state.unlockedTechs,
      this.state.cartCapacityMultiplier,
    );

    const dcBonuses = EconomyService.getDataCenterBonuses(
      buildings,
      this.state.unlockedTechs,
    );
    const prosperityBonuses = EconomyService.getProsperityBonuses(
      buildings,
      this.state.balanceConfig.prosperity,
    );

    this.#updateBuildings(buildings, dt, dcBonuses, prosperityBonuses);

    if (warehouses.length > 0) {
      this.logistics.dispatchLogistics(this.state, buildings);
    }

    this.#updateResearch(dt, dcBonuses, prosperityBonuses);
  }

  #updateBuildings(buildings, dt, dcBonuses, prosperityBonuses) {
    const capMult = this.state.cartCapacityMultiplier || 1.0;
    const baseProdMult =
      this.state.globalProductionMultiplier *
      dcBonuses.productionMultiplier *
      prosperityBonuses.productionMultiplier;

    for (const b of buildings) {
      b.updateMaintenance(dt, this.state.storage);

      if (b.kind === "monument") {
        b.updateMonumentConstruction(dt * baseProdMult);
        continue;
      }

      if (b.kind === "pier") {
        const shouldAutoTrade = b.updateTradingPier(
          dt,
          this.state.shipAwayDurationOverride,
          this.state.shipDockDurationOverride,
        );
        if (shouldAutoTrade) {
          TradeCommand.executeAutoTrades(this.state, b);
        }
        continue;
      }

      const buildingSpeedMult =
        baseProdMult * (this.state.buildingSpeedMultipliers[b.type] || 1.0);
      const effectiveDt =
        dt * buildingSpeedMult * this.state.getLocalProductionMultiplier(b);

      const produced = b.updateProduction(
        effectiveDt,
        this.state.unlockedTechs,
        capMult,
      );
      if (produced) {
        for (const [res, qty] of Object.entries(produced)) {
          this.state.recordProduction(res, qty);
        }
      }
    }
  }

  #updateRoadMaintenance(dt) {
    const { roads, maintenance } = this.state.balanceConfig;
    const grid = this.state.grid;

    if (grid.roadTiles.size === 0 && grid.roadVersion > 0) {
      grid.rebuildRoadIndex();
    }

    for (const tile of grid.roadTiles) {
      if (!tile.roadType) continue;

      const roadCfg = roads[tile.roadType];
      if (!roadCfg) continue;

      const prevCond = tile.roadCondition;
      tile.roadCondition = stepMaintenance(
        tile.roadCondition,
        roadCfg,
        maintenance,
        dt,
        this.state.storage,
      );

      if (Math.floor(prevCond / 10) !== Math.floor(tile.roadCondition / 10)) {
        this.wearDirty = true;
      }
    }
  }

  #updateResearch(dt, dcBonuses, prosperityBonuses) {
    const research = this.state.activeResearch;
    if (!research) return;

    const totalResearchMult =
      dcBonuses.researchMultiplier * prosperityBonuses.researchMultiplier;
    research.remainingTime -= dt * totalResearchMult;
    if (research.remainingTime <= 0) {
      this.state.applyTechUnlock(research.techId);
      this.state.activeResearch = null;
    }
  }
}
