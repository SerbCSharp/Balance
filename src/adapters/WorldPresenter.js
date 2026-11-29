import {
  BUILDING_CATALOG,
  getBuildingSpec,
} from "../domain/config/BuildingCatalog.js";
import { PlacementRules } from "../domain/rules/PlacementRules.js";

const STATUS_LABELS = {
  OK: { text: "Работает стабильно", isError: false },
  NO_WORKERS: { text: "Нет рабочих (постройте дома)", isError: true },
  NO_INPUT: { text: "Не хватает сырья", isError: true },
  STORAGE_FULL: { text: "Склад продукции переполнен", isError: true },
  NO_BREAD: { text: "Нет хлеба в радиусе 4 кл.", isError: true },
  NO_MONEY: { text: "У жителей нет денег на хлеб", isError: true },
};

const RESOURCE_NAMES = {
  grain: "Зерно",
  flour: "Мука",
  bread: "Хлеб",
  clay: "Глина",
  brick: "Кирпич",
  ore: "Руда",
  iron: "Железо",
};

const DEPOSIT_INFO = {
  CLAY: {
    name: "Месторождение глины",
    statusText: "Постройте здесь Глиняный карьер",
  },
  IRON: {
    name: "Залежи железной руды",
    statusText: "Постройте здесь Железный рудник",
  },
};

export class WorldPresenter {
  constructor(cellSize = 2) {
    this.cellSize = cellSize;
  }

  toWorld(x, y, width, height) {
    return {
      x: (x - (width - 1) / 2) * this.cellSize,
      z: (y - (height - 1) / 2) * this.cellSize,
    };
  }

  present(gameState) {
    const {
      grid,
      selectedBuildingType,
      hoveredCell,
      stats,
      cityBudget,
      householdMoney,
    } = gameState;

    let ghost = null;
    if (selectedBuildingType && hoveredCell) {
      const pos = this.toWorld(
        hoveredCell.x,
        hoveredCell.y,
        grid.width,
        grid.height,
      );
      ghost = {
        type: selectedBuildingType,
        canBuild: PlacementRules.canBuild(
          gameState,
          selectedBuildingType,
          hoveredCell.x,
          hoveredCell.y,
        ),
        worldPos: { x: pos.x, y: 0, z: pos.z },
      };
    }

    const hoveredBuilding = hoveredCell
      ? grid.getAt(hoveredCell.x, hoveredCell.y)
      : null;
    const hoveredDeposit =
      !hoveredBuilding && hoveredCell
        ? grid.getDepositAt(hoveredCell.x, hoveredCell.y)
        : null;

    let inspected = null;
    if (hoveredBuilding) {
      inspected = this._presentInspected(hoveredBuilding);
    } else if (hoveredDeposit && DEPOSIT_INFO[hoveredDeposit]) {
      inspected = {
        name: DEPOSIT_INFO[hoveredDeposit].name,
        type: "DEPOSIT",
        statusText: DEPOSIT_INFO[hoveredDeposit].statusText,
        isError: false,
        workers: null,
        residents: null,
        inputs: [],
        outputs: [],
      };
    }

    return {
      cityBudget: Math.floor(cityBudget),
      householdMoney: Math.floor(householdMoney),
      stats,
      ghost,
      inspected,
      catalog: BUILDING_CATALOG.map((item) => ({
        ...item,
        canAfford: cityBudget >= (item.cost || 0),
        isSelected: selectedBuildingType === item.type,
      })),
      grid: {
        width: grid.width,
        height: grid.height,
        cellSize: this.cellSize,
      },
      deposits: grid.getAllDeposits().map((d) => {
        const pos = this.toWorld(d.x, d.y, grid.width, grid.height);
        return {
          type: d.type,
          worldPos: { x: pos.x, y: 0, z: pos.z },
        };
      }),
      buildings: grid.getAll().map((b) => {
        const spec = getBuildingSpec(b.type);
        const pos = this.toWorld(b.x, b.y, grid.width, grid.height);
        return {
          id: b.id,
          type: b.type,
          color: spec ? spec.color : 0xffffff,
          hasProblem: b.status !== "OK",
          worldPos: { x: pos.x, y: 0, z: pos.z },
        };
      }),
      carriers: gameState.carriers
        .filter((c) => c.state !== "IDLE")
        .map((c) => {
          const pos = this.toWorld(c.x, c.y, grid.width, grid.height);
          return {
            id: c.id,
            resource: c.cargo?.resource || null,
            rotationY: Math.atan2(c.dirX, c.dirZ),
            worldPos: { x: pos.x, y: 0, z: pos.z },
          };
        }),
    };
  }

  _presentInspected(b) {
    const spec = getBuildingSpec(b.type);
    const statusInfo = STATUS_LABELS[b.status] || {
      text: b.status,
      isError: false,
    };

    const inputs = Object.entries(b.inputBuffer).map(([res, amt]) => ({
      name: RESOURCE_NAMES[res] || res,
      amount: amt.toFixed(2),
      capacity: spec.inputCapacity || 8,
    }));

    const outputs = Object.entries(b.outputBuffer).map(([res, amt]) => ({
      name: RESOURCE_NAMES[res] || res,
      amount: amt.toFixed(2),
      capacity: spec.storageCapacity || spec.outputCapacity || 10,
    }));

    return {
      name: spec.name,
      type: b.type,
      statusText: statusInfo.text,
      isError: statusInfo.isError,
      workers:
        spec.workersNeeded > 0
          ? `${b.assignedWorkers} / ${spec.workersNeeded}`
          : null,
      residents: spec.residents || null,
      inputs,
      outputs,
    };
  }
}
