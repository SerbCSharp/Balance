import { getBuildingSpec } from "../config/BuildingCatalog.js";
import { RESOURCE_NAMES } from "../config/ResourceNames.js";
import { getUpgradeTechForBuilding } from "../config/TechCatalog.js";

const round2 = (val) => +val.toFixed(2);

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

    if (spec?.consumes) {
      this.inputBuffer[spec.consumes.resource] = 0;
      this.reservedInput[spec.consumes.resource] = 0;
    }
    if (spec?.produces) {
      this.outputBuffer[spec.produces.resource] = 0;
    }
    if (type === "MARKET") {
      for (const res of Object.keys(RESOURCE_NAMES)) {
        this.outputBuffer[res] = 0;
        this.reservedInput[res] = 0;
      }
    }

    this.tier = 1;
    this.assignedWorkers = 0;
    this.workProgress = 0;
    this.status = "OK";
  }

  getSpec() {
    return getBuildingSpec(this.type);
  }

  getResidents() {
    if (this.type !== "HOUSE") return 0;
    const base = this.getSpec()?.residents || 4;
    return this.tier >= 2 ? base * 2 : base;
  }

  getOutputMultiplier() {
    if (this.tier < 2) return 1;
    const tech = getUpgradeTechForBuilding(this.type);
    return tech?.bonuses?.outputMultiplier || 1;
  }

  getInputMultiplier() {
    if (this.tier < 2) return 1;
    const tech = getUpgradeTechForBuilding(this.type);
    return tech?.bonuses?.inputMultiplier ?? this.getOutputMultiplier();
  }

  getUpkeep() {
    const base = this.getSpec()?.upkeep || 0;
    if (this.tier < 2) return base;
    const tech = getUpgradeTechForBuilding(this.type);
    const mult = tech?.bonuses?.upkeepMultiplier || 1;
    return round2(base * mult);
  }

  getMaxBatch(baseBatch = 6.0) {
    if (this.tier < 2) return baseBatch;
    const tech = getUpgradeTechForBuilding(this.type);
    return tech?.bonuses?.maxBatch || baseBatch;
  }

  getStorageCapacity() {
    const spec = this.getSpec();
    if (this.type === "MARKET") {
      const base = spec?.storageCapacity || 100;
      return this.tier >= 2 ? base * 2 : base;
    }
    return spec?.outputCapacity || 10;
  }

  getFreeInputSpace(resource) {
    const spec = this.getSpec();
    if (this.type === "MARKET") {
      const used =
        (this.outputBuffer[resource] || 0) +
        (this.reservedInput[resource] || 0);
      return Math.max(0, round2(this.getStorageCapacity() - used));
    }
    if (!spec?.consumes || spec.consumes.resource !== resource) return 0;

    const used =
      (this.inputBuffer[resource] || 0) + (this.reservedInput[resource] || 0);
    return Math.max(0, round2((spec.inputCapacity || 8) - used));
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
    const targetBuffer =
      this.type === "MARKET" ? this.outputBuffer : this.inputBuffer;
    targetBuffer[resource] = round2((targetBuffer[resource] || 0) + amount);
  }

  tickCycle() {
    const spec = this.getSpec();
    if (!spec?.produces) return;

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

    if (this.workProgress === 0 && spec.consumes) {
      const inRes = spec.consumes.resource;
      const neededIn = round2(spec.consumes.amount * this.getInputMultiplier());
      if ((this.inputBuffer[inRes] || 0) < neededIn) {
        this.status = "NO_INPUT";
        return;
      }
      this.inputBuffer[inRes] = round2(this.inputBuffer[inRes] - neededIn);
    }

    this.status = "OK";
    const efficiency = this.assignedWorkers / spec.workersNeeded;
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

