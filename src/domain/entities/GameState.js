import { getBuildingSpec } from "../config/BuildingCatalog.js";
import { Building } from "./Building.js";
import { Carrier } from "./Carrier.js";

export class GameState {
  constructor({ grid }) {
    this.grid = grid;
    this.carriers = [];
    this.selectedBuildingType = null;
    this.hoveredCell = null;
    this.nextId = 1;

    this.stats = {
      totalResidents: 0,
      fedResidents: 0,
      employedWorkers: 0,
      totalWorkersNeeded: 0,
      stored: { grain: 0, flour: 0, bread: 0 },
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
  }

  setHoveredCell(cell) {
    this.hoveredCell = cell;
  }
}
