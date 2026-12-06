import { BALANCE_CONFIG } from "./domain/config/balance.js";
import { TECH_TREE_CONFIG } from "./domain/config/techTree.js";
import { GameState } from "./application/GameState.js";
import { SimulationLoop } from "./application/SimulationLoop.js";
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

const hud = new HudController(gameState, (tool) => {
  currentTool = tool;
});

const renderer = new ThreeRenderer(
  canvas,
  gameState,
  (x, y) => handleLeftClick(x, y),
  (x, y) => handleRightClick(x, y),
);

function handleLeftClick(x, y) {
  // Если инструмент строительства не выбран — открываем инспектор здания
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

  if (!result.ok && result.error) {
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
    hud.showToast("Постройка снесена (возврат 50%)", false);
  }
}

hud.renderBuildMenu();

// 3. Главный игровой цикл
let lastTime = performance.now();
let uiUpdateTimer = 0;
let lastUnlockedCount =
  gameState.unlockedBuildings.size + gameState.unlockedRoads.size;

function gameLoop(now) {
  const dt = Math.min(0.1, (now - lastTime) / 1000);
  lastTime = now;

  simulation.update(dt);

  const hover = renderer.input.hoveredTile;
  renderer.setHoverTile(hover ? hover.x : null, hover ? hover.y : null);
  renderer.render();

  uiUpdateTimer += dt;
  if (uiUpdateTimer >= 0.25) {
    uiUpdateTimer = 0;
    hud.update();

    const currentUnlockedCount =
      gameState.unlockedBuildings.size + gameState.unlockedRoads.size;
    if (currentUnlockedCount !== lastUnlockedCount) {
      lastUnlockedCount = currentUnlockedCount;
      hud.renderBuildMenu();
    }
  }

  requestAnimationFrame(gameLoop);
}

requestAnimationFrame(gameLoop);
