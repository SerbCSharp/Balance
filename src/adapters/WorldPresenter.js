import {
  BUILDING_CATALOG,
  getBuildingSpec,
} from "../domain/config/BuildingCatalog.js";
import { getUpgradeTechForBuilding } from "../domain/config/TechCatalog.js";
import { getResourceName } from "../domain/config/ResourceNames.js";
import { PlacementRules } from "../domain/rules/PlacementRules.js";
import { ResearchRules } from "../domain/rules/ResearchRules.js";
import { MAX_COMMUTE_DISTANCE } from "../domain/rules/LaborRules.js";

const MARKET_RADIUS = getBuildingSpec("MARKET")?.serviceRadius || 6;

const STATUS_LABELS = {
  OK: { text: "Работает стабильно", isError: false },
  NO_WORKERS: {
    text: `Нет рабочих в радиусе ${MAX_COMMUTE_DISTANCE} кл.`,
    isError: true,
  },
  NO_EDUCATED_WORKERS: {
    text: `Нужны горожане (Ур. 2) в радиусе ${MAX_COMMUTE_DISTANCE} кл.`,
    isError: true,
  },
  IDLE_RESEARCH: { text: "Ожидает выбора технологии", isError: false },
  NO_INPUT: { text: "Не хватает сырья", isError: true },
  STORAGE_FULL: { text: "Склад продукции переполнен", isError: true },
  NO_BREAD: {
    text: `Нет хлеба на рынке в радиусе ${MARKET_RADIUS} кл.`,
    isError: true,
  },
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
    } = gameState;

    const allBuildings = grid.getAll();
    const selectedBuilding = selectedBuildingId
      ? allBuildings.find((b) => b.id === selectedBuildingId)
      : null;
    const hoveredBuilding = hoveredCell
      ? grid.getAt(hoveredCell.x, hoveredCell.y)
      : null;
    const targetBuilding = selectedBuilding || hoveredBuilding;
    const hasUniversity = allBuildings.some((b) => b.type === "UNIVERSITY");

    return {
      stats,
      ghost: this._presentGhost(gameState),
      serviceRange: this._presentServiceRange(
        grid,
        selectedBuildingType,
        hoveredCell,
        targetBuilding,
      ),
      inspected: this._presentInspectionTarget(
        grid,
        targetBuilding,
        Boolean(selectedBuilding),
        hoveredCell,
        upgradeBuilding,
      ),
      research: hasUniversity ? ResearchRules.presentTechList(gameState) : null,
      catalog: BUILDING_CATALOG.map((item) => ({
        ...item,
        isSelected: selectedBuildingType === item.type,
      })),
      grid: {
        width: grid.width,
        height: grid.height,
        cellSize: this.cellSize,
      },
      deposits: grid.getAllDeposits().map((d) => ({
        type: d.type,
        worldPos: { ...this.toWorld(d.x, d.y, grid.width, grid.height), y: 0 },
      })),
      buildings: allBuildings.map((b) => ({
        id: b.id,
        type: b.type,
        tier: b.tier,
        hasProblem: b.status !== "OK" && b.status !== "IDLE_RESEARCH",
        worldPos: { ...this.toWorld(b.x, b.y, grid.width, grid.height), y: 0 },
      })),
      carriers: this.presentCarriers(gameState),
    };
  }

  _presentGhost(gameState) {
    const { grid, selectedBuildingType, hoveredCell } = gameState;
    if (!selectedBuildingType || !hoveredCell) return null;

    const pos = this.toWorld(
      hoveredCell.x,
      hoveredCell.y,
      grid.width,
      grid.height,
    );
    return {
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

  _presentServiceRange(
    grid,
    selectedBuildingType,
    hoveredCell,
    targetBuilding,
  ) {
    const source =
      selectedBuildingType && hoveredCell
        ? { type: selectedBuildingType, x: hoveredCell.x, y: hoveredCell.y }
        : targetBuilding;

    if (!source) return null;
    const spec = getBuildingSpec(source.type);
    if (!spec) return null;

    const isMarket = source.type === "MARKET";
    const radiusCells = isMarket
      ? MARKET_RADIUS
      : (spec.workersNeeded || 0) > 0
        ? MAX_COMMUTE_DISTANCE
        : null;

    if (!radiusCells) return null;

    return {
      cellX: source.x,
      cellY: source.y,
      radiusCells,
      radiusWorld: radiusCells * this.cellSize,
      color: isMarket ? 0x38bdf8 : 0xf59e0b,
      worldPos: this.toWorld(source.x, source.y, grid.width, grid.height),
    };
  }

  _presentInspectionTarget(
    grid,
    targetBuilding,
    isPinned,
    hoveredCell,
    upgradeBuilding,
  ) {
    if (targetBuilding) {
      return this._presentBuildingDetails(
        targetBuilding,
        isPinned,
        upgradeBuilding,
      );
    }

    const depositType = hoveredCell
      ? grid.getDepositAt(hoveredCell.x, hoveredCell.y)
      : null;
    const depositInfo = depositType ? DEPOSIT_INFO[depositType] : null;
    if (!depositInfo) return null;

    return {
      name: depositInfo.name,
      type: "DEPOSIT",
      statusText: depositInfo.statusText,
      isError: false,
      isPinned: false,
      workers: null,
      residents: null,
      inputs: [],
      outputs: [],
      upgrade: null,
    };
  }

  _presentBuildingDetails(b, isPinned, upgradeBuilding) {
    const spec = getBuildingSpec(b.type);
    const statusInfo = STATUS_LABELS[b.status] || {
      text: b.status,
      isError: false,
    };

    const inputs = Object.entries(b.inputBuffer).map(([res, amt]) => ({
      name: getResourceName(res),
      amount: amt.toFixed(2),
      capacity: spec.inputCapacity,
    }));

    const outputs = Object.entries(b.outputBuffer)
      .filter(([, amt]) => b.type !== "WAREHOUSE" || amt > 0)
      .map(([res, amt]) => ({
        name: getResourceName(res),
        amount: amt.toFixed(2),
        capacity: b.getStorageCapacity(),
      }));

    const upgradeTech = getUpgradeTechForBuilding(b.type);
    let upgrade = null;
    if (upgradeTech && b.tier < 2 && upgradeBuilding) {
      const check = upgradeBuilding.canUpgrade(b);
      const costText = Object.entries(upgradeTech.upgradeCost)
        .map(([res, amt]) => `${amt} т ${getResourceName(res)}`)
        .join(" + ");

      upgrade = {
        buildingId: b.id,
        techName: upgradeTech.name,
        costText,
        canUpgrade: check.ok,
        reason: check.ok ? null : check.reason,
      };
    }

    const showTier = b.tier >= 2 || Boolean(upgradeTech);
    return {
      id: b.id,
      name: showTier ? `${spec.name} (Ур. ${b.tier})` : spec.name,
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

