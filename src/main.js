import { BALANCE_CONFIG } from "./domain/config/balance.js";
import { TECH_TREE_CONFIG } from "./domain/config/techTree.js";
import { GameState } from "./application/GameState.js";
import { SimulationLoop } from "./application/SimulationLoop.js";
import { SaveLoadService } from "./infrastructure/SaveLoadService.js";
import { ThreeRenderer } from "./presentation/three/ThreeRenderer.js";
import { HudController } from "./presentation/ui/HudController.js";
import { ToolController } from "./presentation/ToolController.js";
import { t, setActiveUnlockedTechs } from "./infrastructure/i18n.js";

// 1. Инициализация настроек, состояния и загрузка сейва
const initialSettings = SaveLoadService.getSettings();
const gameState = new GameState(BALANCE_CONFIG, TECH_TREE_CONFIG);
setActiveUnlockedTechs(gameState.unlockedTechs);

const loadResult = SaveLoadService.hasSave()
  ? SaveLoadService.load(gameState)
  : { ok: false };
setActiveUnlockedTechs(gameState.unlockedTechs);

const simulation = new SimulationLoop(gameState);

if (
  loadResult.ok &&
  initialSettings.offlineProgress &&
  simulation.fastForward(loadResult.offlineSeconds)
) {
  setActiveUnlockedTechs(gameState.unlockedTechs);
  SaveLoadService.save(gameState);
}

SaveLoadService.bindAutoSaveOnExit(gameState);

// 2. Инициализация слоёв представления и контроллеров
const canvas = document.createElement("canvas");
canvas.id = "game-canvas";
document.body.appendChild(canvas);

const tools = new ToolController(gameState, {
  onStateChanged: () => SaveLoadService.save(gameState),
});

let renderer = null;

const hud = new HudController(
  gameState,
  (tool) => {
    if (tool.mode === "DEMOLISH_ONE") {
      tools.demolishBuildingById(tool.buildingId);
      return;
    }
    tools.selectTool(tool);
  },
  {
    settings: initialSettings,
    onUpdateSettings: (patch) => {
      const updated = SaveLoadService.updateSettings(patch);
      SaveLoadService.save(gameState);
      return updated;
    },
    onExportFile: () => {
      const res = SaveLoadService.exportToFile(gameState);
      if (res.ok) {
        hud.showToast(t("toastFileSaved"), false);
      } else if (res.errorKey) {
        hud.showToast(t(res.errorKey, res.errorParams), true);
      }
    },
    onImportFile: async (file) => {
      const res = await SaveLoadService.importFromFile(gameState, file);
      if (res.ok) {
        window.location.reload();
      } else if (res.errorKey) {
        hud.showToast(t(res.errorKey, res.errorParams), true);
      }
    },
    onReset: () => {
      SaveLoadService.clearSave();
      window.location.reload();
    },
    onBuildingChanged: () => {
      SaveLoadService.save(gameState);
      hud.update();
    },
    onLocateBuilding: (building) => {
      renderer?.focusOnTile(building.x, building.y);
    },
  },
);

renderer = new ThreeRenderer(canvas, gameState, tools.getInputHandlers());

tools.attach(hud, renderer);

if (loadResult.ok) {
  hud.showToast(t("toastRestored"), false);
}

hud.update();

// 3. Главный игровой цикл
let lastTime = performance.now();
let uiUpdateTimer = 0;
let autoSaveTimer = 0;

function gameLoop(now) {
  requestAnimationFrame(gameLoop);

  const rawDt = Math.min(0.1, (now - lastTime) / 1000);
  lastTime = now;

  const simDt = gameState.isPaused ? 0 : rawDt * gameState.gameSpeed;

  if (simDt > 0) {
    let remaining = simDt;
    while (remaining > 0) {
      const step = Math.min(0.05, remaining);
      simulation.update(step);
      remaining -= step;
    }
    setActiveUnlockedTechs(gameState.unlockedTechs);
  }

  tools.syncView();
  renderer.render(simDt, rawDt);

  uiUpdateTimer += rawDt;
  if (uiUpdateTimer >= 0.25) {
    uiUpdateTimer = 0;
    hud.update();
  }
  if (!gameState.isPaused) {
    autoSaveTimer += rawDt;
    if (autoSaveTimer >= 15) {
      autoSaveTimer = 0;
      SaveLoadService.save(gameState);
    }
  }
}

requestAnimationFrame(gameLoop);
