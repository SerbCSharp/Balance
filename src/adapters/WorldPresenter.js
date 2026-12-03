import {
  BUILDING_CATALOG,
  getBuildingSpec,
} from "../domain/config/BuildingCatalog.js";
import {
  getUpgradeTechForBuilding,
  hasAnyUpgradeForBuilding,
} from "../domain/config/TechCatalog.js";
import { getResourceName } from "../domain/config/ResourceNames.js";
import { PlacementRules } from "../domain/rules/PlacementRules.js";
import { ResearchRules } from "../domain/rules/ResearchRules.js";
import { MAX_COMMUTE_DISTANCE } from "../domain/rules/LaborRules.js";

const BASE_MARKET_RADIUS = getBuildingSpec("MARKET")?.serviceRadius || 6;

const STATUS_LABELS = {
  OK: { text: "Работает стабильно", isError: false },
  NO_WORKERS: {
    text: `Нет рабочих в радиусе ${MAX_COMMUTE_DISTANCE} кл.`,
    isError: true,
  },
  NO_EDUCATED_WORKERS: {
    text: `Нужны горожане (Ур. 2+) в радиусе ${MAX_COMMUTE_DISTANCE} кл.`,
    isError: true,
  },
  IDLE_RESEARCH: { text: "Ожидает выбора технологии", isError: false },
  NO_INPUT: { text: "Не хватает сырья", isError: true },
  NO_TOOLS: { text: "Нет инструментов (скорость 60%)", isError: true },
  STORAGE_FULL: { text: "Склад продукции переполнен", isError: true },
  NO_BREAD: {
    text: "Нет хлеба на ближайшем рынке",
    isError: true,
  },
  NO_IRON: {
    text: "Нет железа на рынке (жители как Ур. 1)",
    isError: true,
  },
  NO_CLOTHES: {
    text: "Нет одежды на рынке (жители как Ур. 1)",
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
  COAL: {
    name: "Пласт каменного угля",
    statusText: "Постройте здесь Угольную шахту (Эпоха II)",
  },
};

export class WorldPresenter {
  constructor(coordMapper, upgradeBuilding = null) {
    this.coordMapper = coordMapper;
    this.upgradeBuilding = upgradeBuilding;
  }

  presentCarriers(gameState, buildingsById = null) {
    const map =
      buildingsById ||
      new Map(gameState.grid.getAll().map((b) => [b.id, b]));
    const hasMotorTrucks = gameState.unlockedTechs.has("ELECTRIFICATION");
    const hasSteamTractors = gameState.unlockedTechs.has("STEAM_TRACTORS");

    return gameState.carriers
      .filter((c) => c.state !== "IDLE")
      .map((c) => ({
        id: c.id,
        tier: hasMotorTrucks
          ? 4
          : hasSteamTractors
            ? 3
            : map.get(c.homeBuildingId)?.tier || 1,
        resource: c.cargo?.resource || null,
        rotationY: Math.atan2(c.dirX, c.dirZ),
        worldPos: this.coordMapper.toWorld(c.x, c.y),
      }));
  }

  present(gameState) {
    const {
      grid,
      selectedBuildingType,
      selectedBuildingId,
      hoveredCell,
      stats,
    } = gameState;

    const allBuildings = grid.getAll();
    const buildingsById = new Map(allBuildings.map((b) => [b.id, b]));
    const selectedBuilding = selectedBuildingId
      ? buildingsById.get(selectedBuildingId)
      : null;
    const hoveredBuilding = hoveredCell
      ? grid.getAt(hoveredCell.x, hoveredCell.y)
      : null;
    const targetBuilding = selectedBuilding || hoveredBuilding;
    const hasUniversity = allBuildings.some((b) => b.type === "UNIVERSITY");

    const unlockedCatalog = BUILDING_CATALOG.filter((item) =>
      PlacementRules.isUnlocked(gameState, item.type),
    );

    return {
      stats,
      ghost: this._presentGhost(gameState),
      serviceRange: this._presentServiceRange(
        selectedBuildingType,
        hoveredCell,
        targetBuilding,
      ),
      inspected: this._presentInspectionTarget(
        grid,
        targetBuilding,
        Boolean(selectedBuilding),
        hoveredCell,
      ),
      research: hasUniversity ? ResearchRules.presentTechList(gameState) : null,
      catalog: unlockedCatalog.map((item) => {
        const costText = item.buildCost
          ? Object.entries(item.buildCost)
              .map(([res, amt]) => `${amt} т ${getResourceName(res)}`)
              .join(" + ")
          : null;

        return {
          ...item,
          costText,
          canAfford: PlacementRules.canAfford(gameState, item.type),
          isSelected: selectedBuildingType === item.type,
        };
      }),
      grid: {
        width: this.coordMapper.width,
        height: this.coordMapper.height,
        cellSize: this.coordMapper.cellSize,
      },
      deposits: grid.getAllDeposits().map((d) => ({
        type: d.type,
        worldPos: this.coordMapper.toWorld(d.x, d.y),
      })),
      buildings: allBuildings.map((b) => ({
        id: b.id,
        type: b.type,
        tier: b.tier,
        hasProblem: b.status !== "OK" && b.status !== "IDLE_RESEARCH",
        worldPos: this.coordMapper.toWorld(b.x, b.y),
      })),
      carriers: this.presentCarriers(gameState, buildingsById),
    };
  }

  _presentGhost(gameState) {
    const { selectedBuildingType, hoveredCell } = gameState;
    if (!selectedBuildingType || !hoveredCell) return null;

    return {
      type: selectedBuildingType,
      canBuild: PlacementRules.canBuild(
        gameState,
        selectedBuildingType,
        hoveredCell.x,
        hoveredCell.y,
      ),
      worldPos: this.coordMapper.toWorld(hoveredCell.x, hoveredCell.y),
    };
  }

  _presentServiceRange(selectedBuildingType, hoveredCell, targetBuilding) {
    const source =
      selectedBuildingType && hoveredCell
        ? { type: selectedBuildingType, x: hoveredCell.x, y: hoveredCell.y }
        : targetBuilding;

    if (!source) return null;
    const spec = getBuildingSpec(source.type);
    if (!spec) return null;

    const isMarket = source.type === "MARKET";
    const radiusCells = isMarket
      ? source.getServiceRadius
        ? source.getServiceRadius()
        : BASE_MARKET_RADIUS
      : (spec.workersNeeded || 0) > 0
        ? MAX_COMMUTE_DISTANCE
        : null;

    if (!radiusCells) return null;

    return {
      cellX: source.x,
      cellY: source.y,
      radiusCells,
      radiusWorld: radiusCells * this.coordMapper.cellSize,
      color: isMarket ? 0x38bdf8 : 0xf59e0b,
      worldPos: this.coordMapper.toWorld(source.x, source.y),
    };
  }

  _presentInspectionTarget(grid, targetBuilding, isPinned, hoveredCell) {
    if (targetBuilding && targetBuilding.type !== "ROAD") {
      return this._presentBuildingDetails(targetBuilding, isPinned);
    }

    const depositType = hoveredCell
      ? grid.getDepositAt(hoveredCell.x, hoveredCell.y)
      : null;
    if (!depositType) return null;

    const depositInfo = DEPOSIT_INFO[depositType];
    return {
      name: depositInfo.name,
      type: "DEPOSIT",
      statusText: depositInfo.statusText,
      isError: false,
      isPinned: false,
    };
  }

  _presentBuildingDetails(b, isPinned) {
    const spec = getBuildingSpec(b.type);
    const statusInfo = STATUS_LABELS[b.status];

    const activeInputKeys = new Set(Object.keys(b.inputBuffer));
    for (const c of b.getConsumes()) {
      activeInputKeys.add(c.resource);
    }

    const inputs = [...activeInputKeys]
      .filter((res) => b.getInputCapacityFor(res) > 0)
      .map((res) => ({
        name: getResourceName(res),
        amount: (b.inputBuffer[res] || 0).toFixed(2),
        capacity: b.getInputCapacityFor(res),
      }));

    const outputs = Object.entries(b.outputBuffer)
      .filter(([, amt]) => b.type !== "WAREHOUSE" || amt > 0)
      .map(([res, amt]) => ({
        name: getResourceName(res),
        amount: amt.toFixed(2),
        capacity: b.getStorageCapacity(),
      }));

    const nextTier = b.tier + 1;
    const nextUpgradeTech = getUpgradeTechForBuilding(b.type, nextTier);
    let upgrade = null;
    if (nextUpgradeTech && this.upgradeBuilding) {
      const check = this.upgradeBuilding.canUpgrade(b);
      const costText = Object.entries(nextUpgradeTech.upgradeCost)
        .map(([res, amt]) => `${amt} т ${getResourceName(res)}`)
        .join(" + ");

      upgrade = {
        buildingId: b.id,
        targetTier: nextTier,
        techName: nextUpgradeTech.name,
        costText,
        canUpgrade: check.ok,
        reason: check.ok ? null : check.reason,
      };
    }

    const showTier = b.tier >= 2 || hasAnyUpgradeForBuilding(b.type);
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
