import {
  BUILDING_CATALOG,
  getBuildingSpec,
} from "../domain/config/BuildingCatalog.js";
import { getUpgradeTechForBuilding } from "../domain/config/TechCatalog.js";
import { PlacementRules } from "../domain/rules/PlacementRules.js";
import { ResearchRules } from "../domain/rules/ResearchRules.js";

const STATUS_LABELS = {
  OK: { text: "Работает стабильно", isError: false },
  NO_WORKERS: { text: "Нет рабочих (постройте дома)", isError: true },
  NO_EDUCATED_WORKERS: {
    text: "Нужны горожане из каменных домов (Ур. 2)",
    isError: true,
  },
  IDLE_RESEARCH: { text: "Ожидает выбора технологии", isError: false },
  NO_INPUT: { text: "Не хватает сырья", isError: true },
  STORAGE_FULL: { text: "Склад продукции переполнен", isError: true },
  NO_BREAD: { text: "Нет хлеба в радиусе 6 кл.", isError: true },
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

  presentCarriers(gameState) {
    const { grid, carriers } = gameState;
    return carriers
      .filter((c) => c.state !== "IDLE")
      .map((c) => {
        const pos = this.toWorld(c.x, c.y, grid.width, grid.height);
        return {
          id: c.id,
          resource: c.cargo?.resource || null,
          rotationY: Math.atan2(c.dirX, c.dirZ),
          worldPos: { x: pos.x, y: 0, z: pos.z },
        };
      });
  }

  present(gameState, upgradeBuilding) {
    const {
      grid,
      selectedBuildingType,
      selectedBuildingId,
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

    const allBuildings = grid.getAll();
    const selectedBuilding = selectedBuildingId
      ? allBuildings.find((b) => b.id === selectedBuildingId)
      : null;
    const hoveredBuilding = hoveredCell
      ? grid.getAt(hoveredCell.x, hoveredCell.y)
      : null;
    const targetBuilding = selectedBuilding || hoveredBuilding;

    const hoveredDeposit =
      !targetBuilding && hoveredCell
        ? grid.getDepositAt(hoveredCell.x, hoveredCell.y)
        : null;

    let inspected = null;
    if (targetBuilding) {
      inspected = this._presentInspected(
        targetBuilding,
        Boolean(selectedBuilding),
        upgradeBuilding,
      );
    } else if (hoveredDeposit && DEPOSIT_INFO[hoveredDeposit]) {
      inspected = {
        name: DEPOSIT_INFO[hoveredDeposit].name,
        type: "DEPOSIT",
        statusText: DEPOSIT_INFO[hoveredDeposit].statusText,
        isError: false,
        isPinned: false,
        workers: null,
        residents: null,
        inputs: [],
        outputs: [],
        upgrade: null,
      };
    }

    let serviceRange = null;
    if (
      (selectedBuildingType === "BAKERY" ||
        selectedBuildingType === "MARKET") &&
      hoveredCell
    ) {
      const spec = getBuildingSpec(selectedBuildingType);
      const pos = this.toWorld(
        hoveredCell.x,
        hoveredCell.y,
        grid.width,
        grid.height,
      );
      serviceRange = {
        cellX: hoveredCell.x,
        cellY: hoveredCell.y,
        radiusCells: spec.serviceRadius || 6,
        radiusWorld: (spec.serviceRadius || 6) * this.cellSize,
        worldPos: { x: pos.x, z: pos.z },
      };
    } else if (
      targetBuilding &&
      (targetBuilding.type === "BAKERY" || targetBuilding.type === "MARKET")
    ) {
      const spec = getBuildingSpec(targetBuilding.type);
      const pos = this.toWorld(
        targetBuilding.x,
        targetBuilding.y,
        grid.width,
        grid.height,
      );
      serviceRange = {
        cellX: targetBuilding.x,
        cellY: targetBuilding.y,
        radiusCells: spec.serviceRadius || 6,
        radiusWorld: (spec.serviceRadius || 6) * this.cellSize,
        worldPos: { x: pos.x, z: pos.z },
      };
    }

    const hasUniversity = allBuildings.some((b) => b.type === "UNIVERSITY");

    return {
      cityBudget: Math.floor(cityBudget),
      householdMoney: Math.floor(householdMoney),
      stats,
      ghost,
      serviceRange,
      inspected,
      research: hasUniversity ? ResearchRules.presentTechList(gameState) : null,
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
      buildings: allBuildings.map((b) => {
        const spec = getBuildingSpec(b.type);
        const pos = this.toWorld(b.x, b.y, grid.width, grid.height);
        return {
          id: b.id,
          type: b.type,
          tier: b.tier,
          color: spec ? spec.color : 0xffffff,
          hasProblem: b.status !== "OK" && b.status !== "IDLE_RESEARCH",
          worldPos: { x: pos.x, y: 0, z: pos.z },
        };
      }),
      carriers: this.presentCarriers(gameState),
    };
  }

  _presentInspected(b, isPinned, upgradeBuilding) {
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

    const outputs = Object.entries(b.outputBuffer)
      .filter(([, amt]) => b.type !== "MARKET" || amt > 0)
      .map(([res, amt]) => ({
        name: RESOURCE_NAMES[res] || res,
        amount: amt.toFixed(2),
        capacity: b.getStorageCapacity(),
      }));

    const upgradeTech = getUpgradeTechForBuilding(b.type);
    let upgrade = null;
    if (upgradeTech && b.tier < 2 && upgradeBuilding) {
      const check = upgradeBuilding.canUpgrade(b);
      const costParts = [`${upgradeTech.upgradeCost.money} ₽`];
      for (const [res, amt] of Object.entries(upgradeTech.upgradeCost)) {
        if (res !== "money") {
          costParts.push(`${amt} т ${RESOURCE_NAMES[res] || res}`);
        }
      }
      upgrade = {
        buildingId: b.id,
        techName: upgradeTech.name,
        costText: costParts.join(" + "),
        canUpgrade: check.ok,
        reason: check.ok ? null : check.reason,
      };
    }

    const showTier = b.tier >= 2 || Boolean(upgradeTech);
    const displayName = showTier ? `${spec.name} (Ур. ${b.tier})` : spec.name;

    return {
      id: b.id,
      name: displayName,
      type: b.type,
      statusText: statusInfo.text,
      isError: statusInfo.isError,
      isPinned,
      workers:
        spec.workersNeeded > 0
          ? `${b.assignedWorkers} / ${spec.workersNeeded}`
          : null,
      residents: b.type === "HOUSE" ? b.getResidents() : null,
      inputs,
      outputs,
      upgrade,
    };
  }
}
