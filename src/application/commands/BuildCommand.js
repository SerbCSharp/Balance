import { Building } from "../../domain/entities/Building.js";

const PIER_DIRS = [
  { dx: 0, dy: 1, rot: 0 }, // Юг (+Z)
  { dx: -1, dy: 0, rot: 1 }, // Запад (-X)
  { dx: 0, dy: -1, rot: 2 }, // Север (-Z)
  { dx: 1, dy: 0, rot: 3 }, // Восток (+X)
];

export class BuildCommand {
  static canAffordTool(gameState, tool) {
    if (!tool || tool.mode === "NONE" || !tool.id) return true;
    if (tool.mode === "ROAD") {
      const cost = gameState.balanceConfig.roads[tool.id]?.buildCost;
      return cost ? gameState.storage.has(cost) : false;
    }
    if (tool.mode === "BUILDING") {
      const cost = gameState.balanceConfig.buildings[tool.id]?.buildCost;
      return cost ? gameState.storage.has(cost) : false;
    }
    return true;
  }

  static isValidPierOrientation(grid, x, y, rot) {
    const dir = PIER_DIRS[((rot % 4) + 4) % 4];
    const { dx, dy } = dir;
    const rx = -dy;
    const ry = dx;

    const isLand = (tx, ty) => Boolean(grid.getTile(tx, ty)?.isLand);

    if (!isLand(x - dx, y - dy)) return false;
    if (!isLand(x + rx, y + ry) && !isLand(x - rx, y - ry)) return false;

    if (isLand(x + dx, y + dy)) return false;
    if (isLand(x + dx * 2, y + dy * 2)) return false;

    if (isLand(x + dx + rx, y + dy + ry)) return false;
    if (isLand(x + dx * 2 + rx, y + dy * 2 + ry)) return false;

    return true;
  }

  static getBeachSeaRotation(grid, x, y) {
    let bestRot = 0;
    let bestScore = -1;

    for (const { dx, dy, rot } of PIER_DIRS) {
      const t1 = grid.getTile(x + dx, y + dy);
      if (t1?.isLand) continue;

      const t2 = grid.getTile(x + dx * 2, y + dy * 2);
      const right = grid.getTile(x + dx - dy, y + dy + dx);
      const left = grid.getTile(x + dx + dy, y + dy - dx);

      let score = 2;
      if (this.isValidPierOrientation(grid, x, y, rot)) score += 10;
      if (!t2?.isLand) score += 3;
      if (!right?.isLand) score += 1;
      if (!left?.isLand) score += 1;

      if (score > bestScore) {
        bestScore = score;
        bestRot = rot;
      }
    }

    return bestRot;
  }

  static resolveBuildingRotation(grid, buildingCfg, x, y, rotation = 0) {
    if (buildingCfg?.requiresBeach) {
      return this.getBeachSeaRotation(grid, x, y);
    }
    return ((rotation % 4) + 4) % 4;
  }

  static hasOpenWaterForPier(grid, x, y) {
    const rot = this.getBeachSeaRotation(grid, x, y);
    return this.isValidPierOrientation(grid, x, y, rot);
  }

  static canPlaceBuilding(gameState, buildingType, x, y) {
    if (!gameState.unlockedBuildings.has(buildingType)) {
      return { ok: false, error: "Это здание еще не изучено" };
    }
    const buildingCfg = gameState.balanceConfig.buildings[buildingType];
    if (!buildingCfg) {
      return { ok: false, error: "Неизвестный тип здания" };
    }
    if (
      buildingCfg.obsoleteAfterTech &&
      gameState.unlockedTechs.has(buildingCfg.obsoleteAfterTech)
    ) {
      return { ok: false, error: "Это здание устарело" };
    }
    const tile = gameState.grid.getTile(x, y);
    if (!tile || !gameState.grid.isTileEmpty(x, y)) {
      return { ok: false, error: "Клетка уже занята" };
    }
    if (buildingCfg.requiresBeach && !tile.isBeach) {
      return {
        ok: false,
        error: "Это здание можно построить только на песчаном берегу (пляже)",
      };
    }
    if (
      buildingCfg.requiresBeach &&
      !this.hasOpenWaterForPier(gameState.grid, x, y)
    ) {
      return {
        ok: false,
        error: "Неровный берег — выберите более прямой пляж с чистой водой",
      };
    }
    if (
      buildingCfg.requiresDeposit &&
      tile.deposit !== buildingCfg.requiresDeposit
    ) {
      const label =
        buildingCfg.requiresDeposit === "iron"
          ? "железной жиле"
          : "серной жиле";
      return { ok: false, error: `Строится только на ${label}` };
    }
    return { ok: true, buildingCfg, tile };
  }

  static canPlaceOrUpgradeRoad(gameState, roadType, x, y) {
    if (!gameState.unlockedRoads.has(roadType)) {
      return { ok: false, error: "Этот тип дороги еще не изучен" };
    }
    const roadCfg = gameState.balanceConfig.roads[roadType];
    if (!roadCfg) {
      return { ok: false, error: "Неизвестный тип дороги" };
    }

    const tile = gameState.grid.getTile(x, y);
    if (!tile || !tile.isLand || tile.buildingId !== null) {
      return { ok: false, error: "Клетка уже занята" };
    }

    const isUpgrade =
      tile.roadType === "dirt_road" && roadType === "cobblestone_road";

    if (tile.roadType !== null && !isUpgrade) {
      return {
        ok: false,
        error:
          tile.roadType === roadType
            ? "Здесь уже проложена такая дорога"
            : "Клетка уже занята",
      };
    }

    return { ok: true, isUpgrade, roadCfg };
  }

  static buildRoad(gameState, roadType, x, y) {
    const check = this.canPlaceOrUpgradeRoad(gameState, roadType, x, y);
    if (!check.ok) return check;

    if (!gameState.storage.has(check.roadCfg.buildCost)) {
      return {
        ok: false,
        error: "Недостаточно ресурсов для строительства дороги",
      };
    }

    gameState.storage.consume(check.roadCfg.buildCost);

    const tile = gameState.grid.getTile(x, y);
    if (check.isUpgrade) {
      tile.roadType = roadType;
      tile.roadCondition = 100;
    } else {
      gameState.grid.placeRoad(x, y, roadType);
    }

    gameState.markNetworkDirty();
    return { ok: true, upgraded: check.isUpgrade };
  }

  static buildRoadLine(gameState, roadType, tiles) {
    if (!Array.isArray(tiles) || tiles.length === 0) {
      return { ok: false };
    }

    const validTiles = [];
    for (const pt of tiles) {
      const check = this.canPlaceOrUpgradeRoad(gameState, roadType, pt.x, pt.y);
      if (check.ok) {
        validTiles.push({ ...pt, isUpgrade: check.isUpgrade });
      }
    }

    if (validTiles.length === 0) {
      return { ok: false, error: "На выбранном участке нельзя проложить дорогу" };
    }

    const roadCfg = gameState.balanceConfig.roads[roadType];
    let builtCount = 0;

    for (const item of validTiles) {
      if (!gameState.storage.has(roadCfg.buildCost)) {
        break;
      }
      gameState.storage.consume(roadCfg.buildCost);

      const tile = gameState.grid.getTile(item.x, item.y);
      if (item.isUpgrade) {
        tile.roadType = roadType;
        tile.roadCondition = 100;
      } else {
        gameState.grid.placeRoad(item.x, item.y, roadType);
      }
      builtCount++;
    }

    if (builtCount === 0) {
      return {
        ok: false,
        error: "Недостаточно ресурсов для строительства дороги",
      };
    }

    gameState.markNetworkDirty();
    return {
      ok: true,
      builtCount,
      partial: builtCount < validTiles.length,
    };
  }

  static buildBuilding(gameState, buildingType, x, y, rotation = 0) {
    const check = this.canPlaceBuilding(gameState, buildingType, x, y);
    if (!check.ok) return check;

    const { buildingCfg } = check;
    if (!gameState.storage.has(buildingCfg.buildCost)) {
      return { ok: false, error: "Недостаточно ресурсов для постройки" };
    }

    gameState.storage.consume(buildingCfg.buildCost);

    const finalRotation = this.resolveBuildingRotation(
      gameState.grid,
      buildingCfg,
      x,
      y,
      rotation,
    );

    const id = `bld_${gameState.nextBuildingId++}`;
    const building = new Building({
      id,
      type: buildingType,
      x,
      y,
      rotation: finalRotation,
      config: buildingCfg,
      maintenanceConfig: gameState.balanceConfig.maintenance,
      logisticsConfig: gameState.balanceConfig.logistics,
    });

    gameState.buildings.set(id, building);
    gameState.grid.placeBuilding(x, y, id);
    gameState.markNetworkDirty();

    if (buildingCfg.isStorage) {
      gameState.syncWarehouseCount();
    }

    return { ok: true, building };
  }
}
