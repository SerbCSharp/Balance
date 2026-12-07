import { BALANCE_CONFIG } from "./domain/config/balance.js";
import { TECH_TREE_CONFIG } from "./domain/config/techTree.js";
import { GameState } from "./application/GameState.js";
import { SimulationLoop } from "./application/SimulationLoop.js";
import { SaveLoadService } from "./infrastructure/SaveLoadService.js";
import { BuildCommand } from "./application/commands/BuildCommand.js";
import { DemolishCommand } from "./application/commands/DemolishCommand.js";
import { ThreeRenderer } from "./presentation/three/ThreeRenderer.js";
import { HudController } from "./presentation/ui/HudController.js";

// 1. Инициализация состояния и симуляции
const gameState = new GameState(BALANCE_CONFIG, TECH_TREE_CONFIG);
const simulation = new SimulationLoop(gameState);

// 2. Создание canvas и монтирование UI
const canvas = document.createElement("canvas");
canvas.id = "game-canvas";
document.body.appendChild(canvas);

let currentTool = { mode: "NONE", id: null };

const hud = new HudController(
  gameState,
  (tool) => {
    currentTool = tool;
  },
  {
    onReset: () => {
      SaveLoadService.clearSave();
      window.location.reload();
    },
  },
);

const renderer = new ThreeRenderer(
  canvas,
  gameState,
  (x, y) => handleLeftClick(x, y),
  (x, y) => handleRightClick(x, y),
);

// Автоматически загружаем последнее сохранение при открытии страницы
if (SaveLoadService.hasSave()) {
  const autoLoad = SaveLoadService.load(gameState);
  if (autoLoad.ok) {
    hud.showToast("Прогресс восстановлен", false);
  }
}

function handleLeftClick(x, y) {
  if (currentTool.mode === "NONE") {
    const tile = gameState.grid.getTile(x, y);
    hud.inspectBuilding(tile && tile.buildingId ? tile.buildingId : null);
    return;
  }

  let result = { ok: false };
  if (currentTool.mode === "ROAD") {
    result = BuildCommand.buildRoad(gameState, currentTool.id, x, y);
  } else if (currentTool.mode === "BUILDING") {
    result = BuildCommand.buildBuilding(gameState, currentTool.id, x, y);
  }

  if (result.ok) {
    SaveLoadService.save(gameState);
  } else if (result.error) {
    hud.showToast(result.error, true);
  }
}

function handleRightClick(x, y) {
  if (currentTool.mode !== "NONE") {
    hud.selectTool("NONE", null);
    return;
  }

  const tile = gameState.grid.getTile(x, y);
  const wasInspected = tile && tile.buildingId === hud.inspectedBuildingId;

  const result = DemolishCommand.execute(gameState, x, y);
  if (result.ok) {
    if (wasInspected) hud.inspectBuilding(null);
    SaveLoadService.save(gameState);
    const refundPct = Math.round(
      gameState.balanceConfig.demolishRefundRatio * 100,
    );
    hud.showToast(
      `Постройка снесена (возврат ${refundPct}% и остатков)`,
      false,
    );
  }
}

function canAffordCurrentTool() {
  if (currentTool.mode === "ROAD") {
    const cost = gameState.balanceConfig.roads[currentTool.id]?.buildCost;
    return cost ? gameState.storage.has(cost) : false;
  }
  if (currentTool.mode === "BUILDING") {
    const cost = gameState.balanceConfig.buildings[currentTool.id]?.buildCost;
    return cost ? gameState.storage.has(cost) : false;
  }
  return true;
}

// Первичная отрисовка всего интерфейса
hud.update();

// 3. Главный игровой цикл
let lastTime = performance.now();
let uiUpdateTimer = 0;
let autoSaveTimer = 0;

function gameLoop(now) {
  const dt = Math.min(0.1, (now - lastTime) / 1000);
  lastTime = now;

  simulation.update(dt);

  const hover = renderer.input.hoveredTile;
  renderer.setHoverTile(
    hover ? hover.x : null,
    hover ? hover.y : null,
    currentTool,
    canAffordCurrentTool(),
  );

  // Круговая подсветка зон влияния Рынка (голубая) и Склада (янтарная)
  if (
    currentTool.mode === "BUILDING" &&
    (currentTool.id === "market" || currentTool.id === "warehouse")
  ) {
    const cfg = gameState.balanceConfig.buildings[currentTool.id];
    renderer.setServiceRadiusHighlight(
      hover ? hover.x : null,
      hover ? hover.y : null,
      cfg?.serviceRadius ?? 0,
      cfg?.isMarket ? 0x38bdf8 : 0xf59e0b,
    );
  } else if (hud.inspectedBuildingId) {
    const inspected = gameState.buildings.get(hud.inspectedBuildingId);
    if (
      inspected &&
      (inspected.config.isMarket || inspected.config.isStorage)
    ) {
      renderer.setServiceRadiusHighlight(
        inspected.x,
        inspected.y,
        inspected.config.serviceRadius ?? 0,
        inspected.config.isMarket ? 0x38bdf8 : 0xf59e0b,
      );
    } else {
      renderer.setServiceRadiusHighlight(null, null);
    }
  } else {
    renderer.setServiceRadiusHighlight(null, null);
  }

  renderer.render(dt);

  uiUpdateTimer += dt;
  if (uiUpdateTimer >= 0.25) {
    uiUpdateTimer = 0;
    hud.update();
  }

  // Тихое автосохранение каждые 15 секунд
  autoSaveTimer += dt;
  if (autoSaveTimer >= 15) {
    autoSaveTimer = 0;
    SaveLoadService.save(gameState);
  }

  requestAnimationFrame(gameLoop);
}

requestAnimationFrame(gameLoop);
