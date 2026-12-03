import { getBuildingSpec } from "../config/BuildingCatalog.js";
import { getGlobalCartSpeedMultiplier } from "../config/TechCatalog.js";
import { ResearchRules } from "../rules/ResearchRules.js";
import { Building } from "./Building.js";
import { Carrier } from "./Carrier.js";

export class GameState {
  constructor({ grid }) {
    this.grid = grid;
    this.carriers = [];
    this.selectedBuildingType = null;
    this.selectedBuildingId = null;
    this.hoveredCell = null;
    this.nextId = 1;

    this.unlockedTechs = new Set();
    this.activeResearch = null;

    this.startingResources = {
      brick: 26,
      iron: 12,
    };

    this.stats = {
      totalResidents: 0,
      fedResidents: 0,
      employedWorkers: 0,
      totalWorkersNeeded: 0,
      stored: {
        grain: 0,
        flour: 0,
        bread: 0,
        clay: 0,
        brick: this.startingResources.brick,
        ore: 0,
        coal: 0,
        iron: this.startingResources.iron,
        wool: 0,
        clothes: 0,
      },
    };
  }

  placeBuilding(type, x, y) {
    const spec = getBuildingSpec(type);
    const building = new Building({
      id: `${type.toLowerCase()}_${this.nextId++}`,
      type,
      x,
      y,
    });

    this.grid.setAt(x, y, building);

    const speedMult = getGlobalCartSpeedMultiplier(this.unlockedTechs);
    const carrierCount = spec?.carrierCount || 0;
    for (let i = 0; i < carrierCount; i++) {
      const carrier = new Carrier({
        id: `carrier_${this.nextId++}`,
        homeBuildingId: building.id,
        x,
        y,
      });
      carrier.speed = +(carrier.baseSpeed * speedMult).toFixed(2);
      this.carriers.push(carrier);
    }

    return building;
  }

  selectBuildingType(type) {
    this.selectedBuildingType =
      this.selectedBuildingType === type ? null : type;
    if (this.selectedBuildingType) {
      this.selectedBuildingId = null;
    }
  }

  selectBuilding(buildingId) {
    if (buildingId) {
      const building = this.grid.getAll().find((b) => b.id === buildingId);
      if (building?.type === "ROAD") {
        this.selectedBuildingId = null;
        return;
      }
    }
    this.selectedBuildingId =
      this.selectedBuildingId === buildingId ? null : buildingId;
  }

  startResearch(techId) {
    if (!ResearchRules.canStartTech(this, techId).ok) return false;
    this.activeResearch = { techId, progressTicks: 0 };
    return true;
  }

  setHoveredCell(cell) {
    this.hoveredCell = cell;
  }

  getWarehouses() {
    return this.grid.getAll().filter((b) => b.type === "WAREHOUSE");
  }

  getAvailableStock() {
    const stock = { ...this.startingResources };
    for (const w of this.getWarehouses()) {
      for (const [res, amt] of Object.entries(w.outputBuffer)) {
        stock[res] = +((stock[res] || 0) + amt).toFixed(2);
      }
    }
    return stock;
  }

  consumeResources(cost) {
    for (const [res, needed] of Object.entries(cost)) {
      let left = needed;

      const startAmt = this.startingResources[res] || 0;
      if (startAmt > 0) {
        const takeStart = Math.min(left, startAmt);
        this.startingResources[res] = +(startAmt - takeStart).toFixed(2);
        left = +(left - takeStart).toFixed(2);
      }

      if (left > 0) {
        for (const w of this.getWarehouses()) {
          const take = Math.min(left, w.outputBuffer[res] || 0);
          w.outputBuffer[res] = +(w.outputBuffer[res] - take).toFixed(2);
          left = +(left - take).toFixed(2);
          if (left <= 0) break;
        }
      }
    }
  }
}
