import { RESOURCE_NAMES } from "../domain/config/ResourceNames.js";
import { LaborRules } from "../domain/rules/LaborRules.js";
import { DispatchRules } from "../domain/rules/DispatchRules.js";
import { ConsumptionRules } from "../domain/rules/ConsumptionRules.js";
import { ResearchRules } from "../domain/rules/ResearchRules.js";

const TICK_DURATION = 1.0;
const RESOURCE_KEYS = Object.keys(RESOURCE_NAMES);

export class SimulationTick {
  constructor(gameState) {
    this.gameState = gameState;
    this.accumulator = 0;
  }

  update(dt) {
    const carrierChanged = this._updateCarriers(dt);

    let economyStepped = false;
    this.accumulator += dt;
    while (this.accumulator >= TICK_DURATION) {
      this.accumulator -= TICK_DURATION;
      this._stepEconomyTick();
      economyStepped = true;
    }

    return economyStepped || carrierChanged;
  }

  _updateCarriers(dt) {
    let inventoryChanged = false;
    const buildingsById = new Map(
      this.gameState.grid.getAll().map((b) => [b.id, b]),
    );

    const survivingCarriers = [];

    for (const carrier of this.gameState.carriers) {
      const event = carrier.step(dt);

      if (event === "ARRIVED_TARGET") {
        const dest = buildingsById.get(carrier.targetBuildingId);
        const delivered = Boolean(dest && carrier.cargo);

        if (delivered) {
          dest.deliverResource(carrier.cargo.resource, carrier.cargo.amount);
          inventoryChanged = true;
        }

        if (!buildingsById.has(carrier.homeBuildingId)) {
          continue;
        }

        carrier.startReturn(!delivered);
        survivingCarriers.push(carrier);
      } else if (event === "ARRIVED_HOME") {
        const home = buildingsById.get(carrier.homeBuildingId);
        if (!home) {
          continue;
        }

        if (carrier.cargo) {
          const { resource, amount } = carrier.cargo;
          home.outputBuffer[resource] = +(
            (home.outputBuffer[resource] || 0) + amount
          ).toFixed(2);
          inventoryChanged = true;
        }
        carrier.resetToHome(home.x, home.y);
        survivingCarriers.push(carrier);
      } else {
        survivingCarriers.push(carrier);
      }
    }

    this.gameState.carriers = survivingCarriers;
    return inventoryChanged;
  }

  _stepEconomyTick() {
    const buildings = this.gameState.grid.getAll();
    const buildingsById = new Map(buildings.map((b) => [b.id, b]));

    const labor = LaborRules.allocateWorkers(buildings);

    for (const b of buildings) {
      b.tickCycle();
    }

    ResearchRules.tickResearch(this.gameState, buildings);
    const residents = ConsumptionRules.processHouses(buildings);

    for (const carrier of this.gameState.carriers) {
      if (carrier.state !== "IDLE") continue;
      const home = buildingsById.get(carrier.homeBuildingId);
      if (!home) continue;

      const plan = DispatchRules.planDispatch(
        this.gameState.grid,
        home,
        buildings,
      );
      if (plan) {
        home.outputBuffer[plan.resource] = +(
          home.outputBuffer[plan.resource] - plan.amount
        ).toFixed(2);
        plan.target.reserveInput(plan.resource, plan.amount);
        carrier.assignDelivery({
          targetBuildingId: plan.target.id,
          resource: plan.resource,
          amount: plan.amount,
          path: plan.path,
        });
      }
    }

    const rawStored = Object.fromEntries(
      RESOURCE_KEYS.map((res) => [
        res,
        this.gameState.startingResources[res] || 0,
      ]),
    );

    for (const b of buildings) {
      for (const res of RESOURCE_KEYS) {
        rawStored[res] +=
          (b.inputBuffer[res] || 0) + (b.outputBuffer[res] || 0);
      }
    }
    for (const c of this.gameState.carriers) {
      if (c.cargo && rawStored[c.cargo.resource] !== undefined) {
        rawStored[c.cargo.resource] += c.cargo.amount;
      }
    }

    const stored = Object.fromEntries(
      RESOURCE_KEYS.map((res) => [res, +rawStored[res].toFixed(1)]),
    );

    this.gameState.stats = {
      ...labor,
      ...residents,
      stored,
    };
  }
}
