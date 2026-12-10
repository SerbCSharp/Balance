import { BALANCE_CONFIG } from "./domain/config/balance.js";
import { TECH_TREE_CONFIG } from "./domain/config/techTree.js";
import { GameState } from "./application/GameState.js";
import { SimulationLoop } from "./application/SimulationLoop.js";
import { SaveLoadService } from "./infrastructure/SaveLoadService.js";
import { BuildCommand } from "./application/commands/BuildCommand.js";
import { DemolishCommand } from "./application/commands/DemolishCommand.js";
import { RoadPlannerService } from "./domain/services/RoadPlannerService.js";
import { ThreeRenderer } from "./presentation/three/ThreeRenderer.js";
import { HudController } from "./presentation/ui/HudController.js";

// 1. Инициализация состояния, загрузка сейва (до построения 3D-ландшафта) и симуляции
const gameState = new GameState(BALANCE_CONFIG, TECH_TREE_CONFIG);
const loadedSave =
  SaveLoadService.hasSave() && SaveLoadService.load(gameState).ok;
const simulation = new SimulationLoop(gameState);

// 2. Создание canvas и связывание UI с 3D-сценой
const canvas = document.createElement("canvas");
canvas.id = "game-canvas";
document.body.appendChild(canvas);

let currentTool = { mode: "NONE", id: null };
let buildRotation = 0;
let roadDrag = null;

const hud = new HudController(
  gameState,
  (tool) => {
    currentTool = tool;
    roadDrag = null;
    if (tool.mode !== "BUILDING") buildRotation = 0;
    renderer.setCameraRotateEnabled(tool.mode !== "ROAD");
  },
  {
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

const renderer = new ThreeRenderer(canvas, gameState, {
  onLeftClickTile: (x, y) => handleLeftClick(x, y),
  onRightClickTile: (x, y) => handleRightClick(x, y),
  onDragStart: (x, y) => {
    if (currentTool.mode !== "ROAD") return false;
    roadDrag = { startX: x, startY: y, endX: x, endY: y, primaryAxis: null };
    return true;
  },
  onDragMove: (x, y) => {
    if (!roadDrag) return;
    if (
      !roadDrag.primaryAxis &&
      (x !== roadDrag.startX || y !== roadDrag.startY)
    ) {
      const dx = Math.abs(x - roadDrag.startX);
      const dy = Math.abs(y - roadDrag.startY);
      roadDrag.primaryAxis = dx >= dy ? "x" : "y";
    }
    roadDrag.endX = x;
    roadDrag.endY = y;
  },
  onDragEnd: () => {
    if (!roadDrag) return;
    const plan = RoadPlannerService.buildDragPlan(
      gameState,
      currentTool.id,
      roadDrag,
    );
    roadDrag = null;
    hud.hideRoadCostBadge();

    const tilesToBuild = plan.items
      .filter((it) => it.valid)
      .map((it) => ({ x: it.x, y: it.y }));

    if (tilesToBuild.length === 0) {
      if (plan.items.length > 0) {
        hud.showToast("Невозможно проложить дорогу на выбранном участке", true);
      }
      return;
    }

    const result = BuildCommand.buildRoadLine(
      gameState,
      currentTool.id,
      tilesToBuild,
    );
    if (result.ok) {
      SaveLoadService.save(gameState);
    } else if (result.error) {
      hud.showToast(result.error, true);
    }
  },
});

window.addEventListener("keydown", (e) => {
  if (e.code === "KeyR" && currentTool.mode === "BUILDING") {
    const cfg = gameState.balanceConfig.buildings[currentTool.id];
    if (cfg?.requiresBeach) return;
    buildRotation = (buildRotation + 1) % 4;
  }
});

if (loadedSave) {
  hud.showToast("Прогресс восстановлен", false);
}

function handleLeftClick(x, y) {
  if (currentTool.mode === "NONE") {
    const tile = gameState.grid.getTile(x, y);
    hud.inspectBuilding(tile?.buildingId || null);
    return;
  }

  if (currentTool.mode === "BUILDING") {
    const result = BuildCommand.buildBuilding(
      gameState,
      currentTool.id,
      x,
      y,
      buildRotation,
    );
    if (result.ok) {
      SaveLoadService.save(gameState);
    } else if (result.error) {
      hud.showToast(result.error, true);
    }
  }
}

function handleRightClick(x, y) {
  if (roadDrag) {
    roadDrag = null;
    renderer.input.isDragging = false;
    hud.hideRoadCostBadge();
    return;
  }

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

hud.update();

// 3. Главный игровой цикл
let lastTime = performance.now();
let uiUpdateTimer = 0;
let autoSaveTimer = 0;

function gameLoop(now) {
  const dt = Math.min(0.1, (now - lastTime) / 1000);
  lastTime = now;

  simulation.update(dt);

  let roadLineItems = null;
  if (roadDrag && currentTool.mode === "ROAD") {
    const plan = RoadPlannerService.buildDragPlan(
      gameState,
      currentTool.id,
      roadDrag,
    );
    roadLineItems = plan.items;
    hud.showRoadCostBadge(renderer.input.pointerScreenPos, plan);
    hud.updateTileHint(null, null);
  } else {
    hud.hideRoadCostBadge();
    hud.updateTileHint(
      renderer.input.hoveredTile,
      renderer.input.pointerScreenPos,
    );
  }

  renderer.updateOverlays({
    currentTool,
    canAfford: BuildCommand.canAffordTool(gameState, currentTool),
    rotation: buildRotation,
    roadLineItems,
    inspectedBuildingId: hud.inspectedBuildingId,
  });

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
