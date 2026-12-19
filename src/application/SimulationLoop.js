import { PathfindingService } from "../domain/services/PathfindingService.js";
import { EconomyService } from "../domain/services/EconomyService.js";
import { LogisticsService } from "../domain/services/LogisticsService.js";
import { TradeCommand } from "./commands/TradeCommand.js";

export class SimulationLoop {
  constructor(gameState) {
    this.state = gameState;
    const { roads, baseCartSpeed, logistics, consumerGoods } =
      gameState.balanceConfig;

    const pathfinder = new PathfindingService(
      gameState.grid,
      roads,
      baseCartSpeed,
      logistics.minConditionSpeedFactor,
    );
    this.economy = new EconomyService(consumerGoods);
    this.logistics = new LogisticsService(pathfinder, this.economy);

    this.wearDirty = false;
    this.wearRebuildTimer = 0;
  }

  fastForward(seconds, step = 1.0) {
    let remaining = Math.floor(Math.max(0, seconds || 0));
    if (remaining <= 0) return false;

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

    this.#updateBuildings(buildings, dt, dcBonuses);

    if (warehouses.length > 0) {
      this.logistics.dispatchLogistics(this.state, buildings);
    }

    this.#updateResearch(dt, dcBonuses);
  }

  #updateBuildings(buildings, dt, dcBonuses) {
    const capMult = this.state.cartCapacityMultiplier || 1.0;
    const baseProdMult =
      this.state.globalProductionMultiplier * dcBonuses.productionMultiplier;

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

    for (let y = 0; y < grid.height; y++) {
      for (let x = 0; x < grid.width; x++) {
        const tile = grid.tiles[y][x];
        if (!tile.roadType) continue;

        const roadCfg = roads[tile.roadType];
        if (!roadCfg) continue;

        const prevCond = tile.roadCondition;
        tile.roadCondition = Math.max(
          0,
          tile.roadCondition - (roadCfg.wearRate || 0) * dt,
        );

        if (
          tile.roadCondition <= maintenance.routineThreshold &&
          roadCfg.repairResource
        ) {
          if (this.state.storage.consume({ [roadCfg.repairResource]: 1 })) {
            tile.roadCondition = Math.min(
              100,
              tile.roadCondition + maintenance.repairAmount,
            );
          }
        }

        if (Math.floor(prevCond / 10) !== Math.floor(tile.roadCondition / 10)) {
          this.wearDirty = true;
        }
      }
    }
  }

  #updateResearch(dt, dcBonuses) {
    const research = this.state.activeResearch;
    if (!research) return;

    research.remainingTime -= dt * dcBonuses.researchMultiplier;
    if (research.remainingTime <= 0) {
      this.state.applyTechUnlock(research.techId);
      this.state.activeResearch = null;
    }
  }
}
