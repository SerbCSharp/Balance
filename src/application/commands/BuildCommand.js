import { Building } from "../../domain/entities/Building.js";

export class BuildCommand {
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
    if (!gameState.unlockedBuildings.has(buildingType)) {
      return { ok: false, error: "Это здание еще не изучено" };
    }
    const buildingCfg = gameState.balanceConfig.buildings[buildingType];
    if (!buildingCfg) {
      return { ok: false, error: "Неизвестный тип здания" };
    }
    if (!gameState.grid.isTileEmpty(x, y)) {
      return { ok: false, error: "Клетка уже занята" };
    }
    if (!gameState.storage.has(buildingCfg.buildCost)) {
      return { ok: false, error: "Недостаточно ресурсов для постройки" };
    }

    gameState.storage.consume(buildingCfg.buildCost);

    const id = `bld_${gameState.nextBuildingId++}`;
    const building = new Building({
      id,
      type: buildingType,
      x,
      y,
      rotation,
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
