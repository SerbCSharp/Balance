import { getBuildingSpec } from "../config/BuildingCatalog.js";
import { ECONOMY_CONFIG } from "../config/EconomyConfig.js";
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

    this.cityBudget = ECONOMY_CONFIG.STARTING_CITY_BUDGET;
    this.householdMoney = ECONOMY_CONFIG.STARTING_HOUSEHOLD_MONEY;

    this.unlockedTechs = new Set();
    this.activeResearch = null; // { techId, progressTicks }

    this.stats = {
      totalResidents: 0,
      fedResidents: 0,
      employedWorkers: 0,
      totalWorkersNeeded: 0,
      incomeTaxPerTick: 0,
      salesTaxPerTick: 0,
      salesRevenuePerTick: 0,
      rentPerTick: 0,
      researchExpensePerTick: 0,
      upkeepPerTick: 0,
      netBudgetPerTick: 0,
      stored: {
        grain: 0,
        flour: 0,
        bread: 0,
        clay: 0,
        brick: 0,
        ore: 0,
        iron: 0,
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

    const carrierCount = spec?.carrierCount || 0;
    for (let i = 0; i < carrierCount; i++) {
      this.carriers.push(
        new Carrier({
          id: `carrier_${this.nextId++}`,
          homeBuildingId: building.id,
          x,
          y,
        }),
      );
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
    this.selectedBuildingId =
      this.selectedBuildingId === buildingId ? null : buildingId;
  }

  startResearch(techId) {
    if (this.unlockedTechs.has(techId)) return false;
    this.activeResearch = { techId, progressTicks: 0 };
    return true;
  }

  setHoveredCell(cell) {
    this.hoveredCell = cell;
  }
}
