import { BALANCE_CONFIG } from "./domain/config/balance.js";
import { TECH_TREE_CONFIG } from "./domain/config/techTree.js";
import { GameState } from "./application/GameState.js";
import { SimulationLoop } from "./application/SimulationLoop.js";
import { SaveLoadService } from "./infrastructure/SaveLoadService.js";
import { ThreeRenderer } from "./presentation/three/ThreeRenderer.js";
import { HudController } from "./presentation/ui/HudController.js";
import { ToolController } from "./presentation/ToolController.js";

// 1. Инициализация состояния, загрузка сейва и оффлайн-симуляции
const gameState = new GameState(BALANCE_CONFIG, TECH_TREE_CONFIG);
const loadResult = SaveLoadService.hasSave()
  ? SaveLoadService.load(gameState)
  : { ok: false };
const simulation = new SimulationLoop(gameState);

if (
  loadResult.ok &&
  SaveLoadService.getSettings().offlineProgress &&
  simulation.fastForward(loadResult.offlineSeconds)
) {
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

const hud = new HudController(
  gameState,
  (tool) => tools.selectTool(tool),
  {
    settings: SaveLoadService.getSettings(),
    onUpdateSettings: (patch) => {
      const updated = SaveLoadService.updateSettings(patch);
      SaveLoadService.save(gameState);
      return updated;
    },
    onReset: () => {
      SaveLoadService.clearSave();
      window.location.reload();
    },
    onBuildingChanged: () => {
      SaveLoadService.save(gameState);
      hud.update();
    },
  },
);

const renderer = new ThreeRenderer(
  canvas,
  gameState,
  tools.getInputHandlers(),
);

tools.attach(hud, renderer);

if (loadResult.ok) {
  hud.showToast("Прогресс восстановлен", false);
}

hud.update();

// 3. Главный игровой цикл
let lastTime = performance.now();
let uiUpdateTimer = 0;
let autoSaveTimer = 0;

function gameLoop(now) {
  const dt = Math.min(0.1, (now - lastTime) / 1000);
  lastTime = now;

  simulation.update(dt);
  tools.syncView();
  renderer.render(dt);

  uiUpdateTimer += dt;
  if (uiUpdateTimer >= 0.25) {
    uiUpdateTimer = 0;
    hud.update();
  }

  autoSaveTimer += dt;
  if (autoSaveTimer >= 15) {
    autoSaveTimer = 0;
    SaveLoadService.save(gameState);
  }

  requestAnimationFrame(gameLoop);
}

requestAnimationFrame(gameLoop);
