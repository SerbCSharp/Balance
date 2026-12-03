import { getBuildingSpec } from "../config/BuildingCatalog.js";
import { getUpgradeTechForBuilding } from "../config/TechCatalog.js";

const round2 = (val) => +val.toFixed(2);
const TOOL_EFFICIENCY_PENALTY = 0.6;

export class Building {
  constructor({ id, type, x, y }) {
    this.id = id;
    this.type = type;
    this.x = x;
    this.y = y;

    const spec = getBuildingSpec(type);
    this.inputBuffer = {};
    this.outputBuffer = {};
    this.reservedInput = {};

    for (const c of spec?.consumes || []) {
      this.inputBuffer[c.resource] = 0;
    }
    if (spec?.toolConsumption) {
      this.inputBuffer.iron = 0;
    }
    if (spec?.produces) {
      this.outputBuffer[spec.produces.resource] = 0;
    }

    this.tier = 1;
    this.assignedWorkers = 0;
    this.workProgress = 0;
    this.hasTools = false;
    this.hasEducatedGoods = true;
    this.status = "OK";
  }

  getSpec() {
    return getBuildingSpec(this.type);
  }

  getActiveUpgradeTech() {
    if (this.tier < 2) return null;
    return getUpgradeTechForBuilding(this.type, this.tier);
  }

  getServiceRadius() {
    const base = this.getSpec()?.serviceRadius || 6;
    return this.getActiveUpgradeTech()?.bonuses?.serviceRadius || base;
  }

  getResidents() {
    if (this.type !== "HOUSE") return 0;
    const base = this.getSpec()?.residents || 4;
    const mult = this.getActiveUpgradeTech()?.bonuses?.residentsMultiplier;
    if (mult) return base * mult;
    return this.tier >= 2 ? base * 2 : base;
  }

  isEducatedHouse() {
    return this.type === "HOUSE" && this.tier >= 2 && this.hasEducatedGoods;
  }

  getOutputMultiplier() {
    return this.getActiveUpgradeTech()?.bonuses?.outputMultiplier || 1;
  }

  getInputMultiplier() {
    const tech = this.getActiveUpgradeTech();
    if (!tech) return 1;
    return tech.bonuses?.inputMultiplier ?? this.getOutputMultiplier();
  }

  getToolMultiplier() {
    return this.getActiveUpgradeTech()?.bonuses?.toolMultiplier || 1;
  }

  getMaxBatch(baseBatch) {
    return this.getActiveUpgradeTech()?.bonuses?.maxBatch || baseBatch;
  }

  getConsumes() {
    const spec = this.getSpec();
    const baseConsumes = spec?.consumes || [];
    if (baseConsumes.length === 0) return [];

    const tech = this.getActiveUpgradeTech();
    if (tech?.bonuses?.consumesOverride) {
      return tech.bonuses.consumesOverride;
    }

    const mult = this.getInputMultiplier();
    const noCoal = Boolean(tech?.bonuses?.noCoalOnTier3 && this.tier >= 3);

    return baseConsumes
      .filter((c) => !(noCoal && c.resource === "coal"))
      .map((c) => ({
        resource: c.resource,
        amount: round2(c.amount * mult),
      }));
  }

  getStorageCapacity() {
    const spec = this.getSpec();
    if (this.type === "WAREHOUSE") {
      const base = spec?.storageCapacity || 100;
      const mult = this.getActiveUpgradeTech()?.bonuses?.storageMultiplier || 1;
      return base * mult;
    }
    if (this.type === "MARKET") {
      const base = spec?.storageCapacity || 20;
      const mult = this.getActiveUpgradeTech()?.bonuses?.storageMultiplier || 1;
      return base * mult;
    }
    return spec?.outputCapacity || 10;
  }

  getInputCapacityFor(resource) {
    const spec = this.getSpec();
    const activeConsume = this.getConsumes().find(
      (c) => c.resource === resource,
    );
    if (activeConsume) {
      const baseCap = spec?.inputCapacity || 12;
      return Math.max(baseCap, Math.ceil(activeConsume.amount * 4));
    }
    if (resource === "iron" && spec?.toolConsumption) {
      return spec.toolCapacity || 2;
    }
    return 0;
  }

  getFreeInputSpace(resource) {
    const spec = this.getSpec();
    if (this.type === "WAREHOUSE") {
      const used =
        (this.outputBuffer[resource] || 0) +
        (this.reservedInput[resource] || 0);
      return Math.max(0, round2(this.getStorageCapacity() - used));
    }
    if (this.type === "MARKET") {
      if (!(spec?.consumerGoods || []).includes(resource)) return 0;
      const used =
        (this.outputBuffer[resource] || 0) +
        (this.reservedInput[resource] || 0);
      return Math.max(0, round2(this.getStorageCapacity() - used));
    }

    const cap = this.getInputCapacityFor(resource);
    if (cap <= 0) return 0;

    const used =
      (this.inputBuffer[resource] || 0) + (this.reservedInput[resource] || 0);
    return Math.max(0, round2(cap - used));
  }

  reserveInput(resource, amount) {
    this.reservedInput[resource] = round2(
      (this.reservedInput[resource] || 0) + amount,
    );
  }

  releaseReservation(resource, amount) {
    this.reservedInput[resource] = Math.max(
      0,
      round2((this.reservedInput[resource] || 0) - amount),
    );
  }

  deliverResource(resource, amount) {
    this.releaseReservation(resource, amount);
    const isHub = this.type === "WAREHOUSE" || this.type === "MARKET";
    const targetBuffer = isHub ? this.outputBuffer : this.inputBuffer;
    targetBuffer[resource] = round2((targetBuffer[resource] || 0) + amount);
  }

  tickCycle() {
    const spec = this.getSpec();
    if (!spec?.produces) {
      if ((spec?.workersNeeded || 0) > 0 && !spec?.requiresEducated) {
        this.status = this.assignedWorkers <= 0 ? "NO_WORKERS" : "OK";
      }
      return;
    }

    if (this.assignedWorkers <= 0) {
      this.status = "NO_WORKERS";
      return;
    }

    const mult = this.getOutputMultiplier();
    const outRes = spec.produces.resource;
    const producedOut = round2(spec.produces.amount * mult);
    const outCap = this.getStorageCapacity();

    if ((this.outputBuffer[outRes] || 0) + producedOut > outCap) {
      this.status = "STORAGE_FULL";
      return;
    }

    if (this.workProgress === 0) {
      const consumes = this.getConsumes();
      for (const c of consumes) {
        if ((this.inputBuffer[c.resource] || 0) < c.amount) {
          this.status = "NO_INPUT";
          return;
        }
      }
      for (const c of consumes) {
        this.inputBuffer[c.resource] = round2(
          this.inputBuffer[c.resource] - c.amount,
        );
      }

      if (spec.toolConsumption) {
        const toolCost = round2(
          spec.toolConsumption * this.getToolMultiplier(),
        );
        if ((this.inputBuffer.iron || 0) >= toolCost) {
          this.inputBuffer.iron = round2(this.inputBuffer.iron - toolCost);
          this.hasTools = true;
        } else {
          this.hasTools = false;
        }
      } else {
        this.hasTools = true;
      }
    }

    const toolMult =
      spec.toolConsumption && !this.hasTools ? TOOL_EFFICIENCY_PENALTY : 1;
    this.status = spec.toolConsumption && !this.hasTools ? "NO_TOOLS" : "OK";

    const efficiency = (this.assignedWorkers / spec.workersNeeded) * toolMult;
    this.workProgress = +(this.workProgress + efficiency).toFixed(3);

    if (this.workProgress >= spec.cycleTicks) {
      this.workProgress = +(this.workProgress - spec.cycleTicks).toFixed(3);
      if (this.workProgress < 0.001) this.workProgress = 0;
      this.outputBuffer[outRes] = round2(
        (this.outputBuffer[outRes] || 0) + producedOut,
      );
    }
  }
}
