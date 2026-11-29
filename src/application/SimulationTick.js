import { LaborRules } from "../domain/rules/LaborRules.js";
import { EconomyRules } from "../domain/rules/EconomyRules.js";
import { DispatchRules } from "../domain/rules/DispatchRules.js";
import { ConsumptionRules } from "../domain/rules/ConsumptionRules.js";

const TICK_DURATION = 1.0;

export class SimulationTick {
  constructor(gameState) {
    this.gameState = gameState;
    this.accumulator = 0;
  }

  update(dt) {
    this._updateCarriers(dt);

    this.accumulator += dt;
    while (this.accumulator >= TICK_DURATION) {
      this.accumulator -= TICK_DURATION;
      this._stepEconomyTick();
    }
  }

  _updateCarriers(dt) {
    const buildingsById = new Map(
      this.gameState.grid.getAll().map((b) => [b.id, b]),
    );

    for (const carrier of this.gameState.carriers) {
      const event = carrier.step(dt);
      if (event === "ARRIVED_TARGET") {
        const dest = buildingsById.get(carrier.targetBuildingId);
        if (dest && carrier.cargo) {
          dest.deliverResource(carrier.cargo.resource, carrier.cargo.amount);
        }
        carrier.startReturn();
      } else if (event === "ARRIVED_HOME") {
        const home = buildingsById.get(carrier.homeBuildingId);
        if (home) {
          carrier.resetToHome(home.x, home.y);
        }
      }
    }
  }

  _stepEconomyTick() {
    const buildings = this.gameState.grid.getAll();
    const buildingsById = new Map(buildings.map((b) => [b.id, b]));

    const labor = LaborRules.allocateWorkers(buildings);

    for (const b of buildings) {
      b.tickCycle();
    }

    const payroll = EconomyRules.processPayrollAndUpkeep(
      this.gameState,
      buildings,
    );
    const residents = ConsumptionRules.processHouses(this.gameState, buildings);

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

    const stored = { grain: 0, flour: 0, bread: 0 };
    for (const b of buildings) {
      for (const res of [
        "grain",
        "flour",
        "bread",
        "clay",
        "brick",
        "ore",
        "iron",
      ]) {
        stored[res] += (b.inputBuffer[res] || 0) + (b.outputBuffer[res] || 0);
      }
    }
    for (const c of this.gameState.carriers) {
      if (c.cargo) {
        stored[c.cargo.resource] += c.cargo.amount;
      }
    }

    const netBudgetPerTick = +(
      payroll.incomeTaxPerTick +
      residents.salesTaxPerTick -
      payroll.upkeepPerTick
    ).toFixed(2);

    this.gameState.stats = {
      ...labor,
      ...residents,
      ...payroll,
      netBudgetPerTick,
      stored: {
        grain: +stored.grain.toFixed(1),
        flour: +stored.flour.toFixed(1),
        bread: +stored.bread.toFixed(1),
      },
    };
  }
}
