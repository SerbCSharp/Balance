import { getBuildingSpec } from "../config/BuildingCatalog.js";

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
      this.outputBuffer = {
        grain: 0,
        flour: 0,
        bread: 0,
        clay: 0,
        brick: 0,
        ore: 0,
        iron: 0,
      };
      this.reservedInput = {
        grain: 0,
        flour: 0,
        bread: 0,
        clay: 0,
        brick: 0,
        ore: 0,
        iron: 0,
      };
    }

    this.tier = 1;
    this.assignedBasic = 0;
    this.assignedEducated = 0;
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
    if (this.type === "MILL") return 2.5;
    if (this.type === "FARM" || this.type === "BAKERY") return 2.0;
    return 1;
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
      return Math.max(0, this.getStorageCapacity() - used);
    }
    if (!spec?.consumes || spec.consumes.resource !== resource) return 0;
    const used =
      (this.inputBuffer[resource] || 0) + (this.reservedInput[resource] || 0);
    return Math.max(0, (spec.inputCapacity || 8) - used);
  }

  reserveInput(resource, amount) {
    this.reservedInput[resource] = (this.reservedInput[resource] || 0) + amount;
  }

  releaseReservation(resource, amount) {
    this.reservedInput[resource] = Math.max(
      0,
      (this.reservedInput[resource] || 0) - amount,
    );
  }

  deliverResource(resource, amount) {
    this.releaseReservation(resource, amount);
    if (this.type === "MARKET") {
      this.outputBuffer[resource] = +(
        (this.outputBuffer[resource] || 0) + amount
      ).toFixed(2);
    } else {
      this.inputBuffer[resource] = +(
        (this.inputBuffer[resource] || 0) + amount
      ).toFixed(2);
    }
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
    const producedOut = +(spec.produces.amount * mult).toFixed(2);
    const outCap = this.getStorageCapacity();

    if ((this.outputBuffer[outRes] || 0) + producedOut > outCap) {
      this.status = "STORAGE_FULL";
      return;
    }

    if (this.workProgress === 0 && spec.consumes) {
      const inRes = spec.consumes.resource;
      const neededIn = +(spec.consumes.amount * mult).toFixed(2);
      if ((this.inputBuffer[inRes] || 0) < neededIn) {
        this.status = "NO_INPUT";
        return;
      }
      this.inputBuffer[inRes] = +(this.inputBuffer[inRes] - neededIn).toFixed(
        2,
      );
    }

    this.status = "OK";
    const efficiency = this.assignedWorkers / spec.workersNeeded;
    this.workProgress = +(this.workProgress + efficiency).toFixed(3);

    if (this.workProgress >= spec.cycleTicks) {
      this.workProgress = +(this.workProgress - spec.cycleTicks).toFixed(3);
      if (this.workProgress < 0.001) this.workProgress = 0;
      this.outputBuffer[outRes] = +(
        (this.outputBuffer[outRes] || 0) + producedOut
      ).toFixed(2);
    }
  }
}
