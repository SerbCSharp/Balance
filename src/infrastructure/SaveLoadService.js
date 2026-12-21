import { Building } from "../domain/entities/Building.js";
import { getLanguage, setLanguage } from "./i18n.js";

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
      const language =
        parsed.language === "ru" || parsed.language === "en"
          ? parsed.language
          : getLanguage();
      setLanguage(language);
      return {
        offlineProgress: Boolean(parsed.offlineProgress),
        language,
      };
    } catch {
      return { offlineProgress: false, language: getLanguage() };
    }
  }

  static updateSettings(patch) {
    const next = { ...this.getSettings(), ...patch };
    if (next.language) {
      setLanguage(next.language);
    }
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

  static #serialize(gameState) {
    const roads = Array.of();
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

    const buildings = gameState.getBuildingsList().map((b) => b.toJSON());

    return {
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
      activeResearch: gameState.activeResearch
        ? { ...gameState.activeResearch }
        : null,
    };
  }

  static #deserialize(gameState, data) {
    if (!data || data.version !== 1 || !Array.isArray(data.buildings)) {
      return { ok: false, errorKey: "errSaveIncompatible" };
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

    for (const r of data.roads || Array.of()) {
      const tile = gameState.grid.getTile(r.x, r.y);
      if (tile) {
        tile.roadType = r.roadType;
        tile.roadCondition = r.roadCondition ?? 100;
      }
    }
    gameState.grid.rebuildRoadIndex();
    gameState.grid.roadVersion++;

    for (const bData of data.buildings || Array.of()) {
      const building = Building.fromJSON(bData, gameState.balanceConfig);
      if (!building) continue;

      gameState.buildings.set(building.id, building);
      gameState.grid.placeBuilding(
        building.x,
        building.y,
        building.id,
        building.config.footprint || 1,
      );
    }

    gameState.syncWarehouseCount();

    gameState.deliveries = (data.deliveries || Array.of()).map((d) => ({
      ...d,
    }));
    gameState.totalProduced = { ...(data.totalProduced || {}) };
    gameState.unlockedTechs = new Set(data.unlockedTechs || Array.of());
    gameState.unlockedBuildings = new Set(data.unlockedBuildings || Array.of());
    gameState.unlockedRoads = new Set(data.unlockedRoads || Array.of());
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
  }

  static save(gameState) {
    if (this.isResetting) {
      return { ok: false };
    }

    try {
      const payload = this.#serialize(gameState);
      localStorage.setItem(STORAGE_KEY, JSON.stringify(payload));
      return { ok: true };
    } catch (err) {
      return {
        ok: false,
        errorKey: "errSaveFailed",
        errorParams: { msg: err.message },
      };
    }
  }

  static load(gameState) {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) {
        return { ok: false, errorKey: "errSaveNotFound" };
      }

      const data = JSON.parse(raw);
      return this.#deserialize(gameState, data);
    } catch (err) {
      return {
        ok: false,
        errorKey: "errLoadFailed",
        errorParams: { msg: err.message },
      };
    }
  }

  static exportToFile(gameState) {
    try {
      const payload = this.#serialize(gameState);
      const json = JSON.stringify(payload, null, 2);
      const blob = new Blob(Array.of(json), { type: "application/json" });
      const url = URL.createObjectURL(blob);

      const now = new Date();
      const stamp = `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, "0")}-${String(now.getDate()).padStart(2, "0")}_${String(now.getHours()).padStart(2, "0")}-${String(now.getMinutes()).padStart(2, "0")}`;

      const link = document.createElement("a");
      link.href = url;
      link.download = `balance-save-${stamp}.json`;
      document.body.appendChild(link);
      link.click();
      link.remove();

      setTimeout(() => URL.revokeObjectURL(url), 1000);
      return { ok: true };
    } catch (err) {
      return {
        ok: false,
        errorKey: "errExportFailed",
        errorParams: { msg: err.message },
      };
    }
  }

  static async importFromFile(gameState, file) {
    if (!file) {
      return { ok: false, errorKey: "errNoFile" };
    }

    try {
      const text = await file.text();
      const data = JSON.parse(text);
      const res = this.#deserialize(gameState, data);
      if (res.ok) {
        this.save(gameState);
      }
      return res;
    } catch (err) {
      return {
        ok: false,
        errorKey: "errImportFailed",
        errorParams: { msg: err.message },
      };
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
