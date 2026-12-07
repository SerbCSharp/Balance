import { Building } from "../../domain/entities/Building.js";

export class BuildCommand {
  static buildRoad(gameState, roadType, x, y) {
    if (!gameState.unlockedRoads.has(roadType)) {
      return { ok: false, error: "Этот тип дороги еще не изучен" };
    }
    const roadCfg = gameState.balanceConfig.roads[roadType];
    if (!roadCfg) {
      return { ok: false, error: "Неизвестный тип дороги" };
    }
    if (!gameState.grid.isTileEmpty(x, y)) {
      return { ok: false, error: "Клетка уже занята" };
    }
    if (!gameState.storage.has(roadCfg.buildCost)) {
      return {
        ok: false,
        error: "Недостаточно ресурсов для строительства дороги",
      };
    }

    gameState.storage.consume(roadCfg.buildCost);
    gameState.grid.placeRoad(x, y, roadType);
    gameState.markNetworkDirty();
    return { ok: true };
  }

  static buildBuilding(gameState, buildingType, x, y) {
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
