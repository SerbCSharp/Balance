import { Building } from "../domain/entities/Building.js";

const STORAGE_KEY = "balance_medieval_save_v1";
const SETTINGS_KEY = "balance_medieval_settings_v1";
const MAX_OFFLINE_SECONDS = 86400; // 1 сутки

export class SaveLoadService {
  static isResetting = false;

  static hasSave() {
    try {
      return Boolean(localStorage.getItem(STORAGE_KEY));
    } catch {
      return false;
    }
  }

  static getSettings() {
    try {
      const raw = localStorage.getItem(SETTINGS_KEY);
      const parsed = raw ? JSON.parse(raw) : {};
      return {
        offlineProgress: Boolean(parsed.offlineProgress),
      };
    } catch {
      return { offlineProgress: false };
    }
  }

  static updateSettings(patch) {
    const next = { ...this.getSettings(), ...patch };
    try {
      localStorage.setItem(SETTINGS_KEY, JSON.stringify(next));
    } catch {
      // Игнорируем ошибки квоты localStorage
    }
    return next;
  }

  static bindAutoSaveOnExit(gameState) {
    const saveNow = () => this.save(gameState);

    document.addEventListener("visibilitychange", () => {
      if (document.visibilityState === "hidden") {
        saveNow();
      }
    });

    window.addEventListener("pagehide", saveNow);
  }

  static save(gameState) {
    if (this.isResetting) {
      return { ok: false };
    }

    try {
      const roads = [];
      for (let y = 0; y < gameState.grid.height; y++) {
        for (let x = 0; x < gameState.grid.width; x++) {
          const tile = gameState.grid.tiles[y][x];
          if (tile.roadType) {
            roads.push({
              x: tile.x,
              y: tile.y,
              roadType: tile.roadType,
              roadCondition: tile.roadCondition,
            });
          }
        }
      }

      const buildings = gameState.getBuildingsList().map((b) => ({
        id: b.id,
        type: b.type,
        x: b.x,
        y: b.y,
        rotation: b.rotation ?? 0,
        isPaused: Boolean(b.isPaused),
        condition: b.condition,
        cycleProgress: b.cycleProgress,
        inputBuffer: { ...b.inputBuffer },
        outputBuffer: { ...b.outputBuffer },
        marketStalls: { ...b.marketStalls },
        residents: b.residents,
        consumptionTimer: b.consumptionTimer,
        shipPresent: b.shipPresent,
        shipTimer: b.shipTimer,
        autoTradeOffers: b.autoTradeOffers
          ? Array.from(b.autoTradeOffers)
          : undefined,
        autoTradedThisVisit: b.autoTradedThisVisit,
        stageIndex: b.stageIndex,
        stageDelivered: b.stageDelivered ? { ...b.stageDelivered } : undefined,
      }));

      const payload = {
        version: 1,
        savedAt: Date.now(),
        mapSeed: gameState.grid.mapSeed ?? 1,
        nextBuildingId: gameState.nextBuildingId,
        nextDeliveryId: gameState.nextDeliveryId,
        resources: { ...gameState.storage.resources },
        roads,
        buildings,
        deliveries: gameState.deliveries.map(({ path, ...rest }) => rest),
        totalProduced: { ...gameState.totalProduced },
        unlockedTechs: Array.from(gameState.unlockedTechs),
        unlockedBuildings: Array.from(gameState.unlockedBuildings),
        unlockedRoads: Array.from(gameState.unlockedRoads),
        globalProductionMultiplier: gameState.globalProductionMultiplier,
        activeResearch: gameState.activeResearch
          ? { ...gameState.activeResearch }
          : null,
      };

      localStorage.setItem(STORAGE_KEY, JSON.stringify(payload));
      return { ok: true };
    } catch (err) {
      return { ok: false, error: `Ошибка сохранения: ${err.message}` };
    }
  }

  static load(gameState) {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) {
        return { ok: false, error: "Сохранение не найдено" };
      }

      const data = JSON.parse(raw);
      if (!data || data.version !== 1) {
        return { ok: false, error: "Несовместимый формат сохранения" };
      }

      gameState.grid.generateNaturalZones(data.mapSeed ?? 1);

      for (let y = 0; y < gameState.grid.height; y++) {
        for (let x = 0; x < gameState.grid.width; x++) {
          const tile = gameState.grid.tiles[y][x];
          tile.roadType = null;
          tile.roadCondition = 100;
          tile.buildingId = null;
        }
      }
      gameState.buildings.clear();

      gameState.nextBuildingId = data.nextBuildingId || 1;
      gameState.nextDeliveryId = data.nextDeliveryId || 1;
      gameState.storage.resources = { ...(data.resources || {}) };

      for (const r of data.roads || []) {
        const tile = gameState.grid.getTile(r.x, r.y);
        if (tile) {
          tile.roadType = r.roadType;
          tile.roadCondition = r.roadCondition ?? 100;
        }
      }
      gameState.grid.roadVersion++;

      for (const bData of data.buildings || []) {
        const cfg = gameState.balanceConfig.buildings[bData.type];
        if (!cfg) continue;

        const building = new Building({
          id: bData.id,
          type: bData.type,
          x: bData.x,
          y: bData.y,
          rotation: bData.rotation ?? 0,
          config: cfg,
          maintenanceConfig: gameState.balanceConfig.maintenance,
          logisticsConfig: gameState.balanceConfig.logistics,
        });

        building.isPaused = Boolean(bData.isPaused);
        if (building.isPaused) {
          building.status = "PAUSED";
          building.efficiency = 0;
        }
        building.condition = bData.condition ?? 100;
        building.cycleProgress = bData.cycleProgress ?? 0;
        building.inputBuffer = { ...(bData.inputBuffer || {}) };
        building.outputBuffer = { ...(bData.outputBuffer || {}) };
        building.marketStalls = { ...(bData.marketStalls || {}) };

        if (bData.residents !== undefined) {
          building.residents = bData.residents;
        }
        if (bData.consumptionTimer !== undefined) {
          building.consumptionTimer = bData.consumptionTimer;
        }
        if (bData.shipPresent !== undefined) {
          building.shipPresent = bData.shipPresent;
        }
        if (bData.shipTimer !== undefined) {
          building.shipTimer = bData.shipTimer;
        }
        if (Array.isArray(bData.autoTradeOffers)) {
          building.autoTradeOffers = new Set(bData.autoTradeOffers);
        }
        if (bData.autoTradedThisVisit !== undefined) {
          building.autoTradedThisVisit = Boolean(bData.autoTradedThisVisit);
        }
        if (bData.stageIndex !== undefined) {
          building.stageIndex = bData.stageIndex;
        }
        if (bData.stageDelivered !== undefined) {
          building.stageDelivered = { ...(bData.stageDelivered || {}) };
        }

        gameState.buildings.set(building.id, building);
        gameState.grid.placeBuilding(building.x, building.y, building.id);
      }

      gameState.syncWarehouseCount();

      gameState.deliveries = (data.deliveries || []).map((d) => ({ ...d }));
      gameState.totalProduced = { ...(data.totalProduced || {}) };
      gameState.unlockedTechs = new Set(data.unlockedTechs || []);
      gameState.unlockedBuildings = new Set(data.unlockedBuildings || []);
      gameState.unlockedRoads = new Set(data.unlockedRoads || []);
      gameState.syncTechModifiers();
      gameState.activeResearch = data.activeResearch
        ? { ...data.activeResearch }
        : null;

      gameState.markNetworkDirty();

      const elapsedSeconds = data.savedAt
        ? Math.max(0, (Date.now() - data.savedAt) / 1000)
        : 0;
      const offlineSeconds = Math.min(MAX_OFFLINE_SECONDS, elapsedSeconds);

      return { ok: true, savedAt: data.savedAt, offlineSeconds };
    } catch (err) {
      return { ok: false, error: `Ошибка загрузки: ${err.message}` };
    }
  }

  static clearSave() {
    this.isResetting = true;
    try {
      localStorage.removeItem(STORAGE_KEY);
      localStorage.removeItem(SETTINGS_KEY);
      return { ok: true };
    } catch {
      return { ok: false };
    }
  }
}
