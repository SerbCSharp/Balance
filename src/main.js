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
import { RoadCostBadgeView } from "./presentation/ui/RoadCostBadgeView.js";

// 1. Инициализация состояния и симуляции
const gameState = new GameState(BALANCE_CONFIG, TECH_TREE_CONFIG);
const simulation = new SimulationLoop(gameState);

// 2. Создание canvas и монтирование UI
const canvas = document.createElement("canvas");
canvas.id = "game-canvas";
document.body.appendChild(canvas);

const roadCostBadge = new RoadCostBadgeView(document.body);

let currentTool = { mode: "NONE", id: null };
let buildRotation = 0;
let roadDrag = null;

const hud = new HudController(
  gameState,
  (tool) => {
    currentTool = tool;
    roadDrag = null;
    if (tool.mode !== "BUILDING") {
      buildRotation = 0;
    }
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
    roadCostBadge.hide();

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
    buildRotation = (buildRotation + 1) % 4;
  }
});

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
    renderer.setRoadLinePreview(null);
    roadCostBadge.hide();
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

  if (roadDrag && currentTool.mode === "ROAD") {
    const plan = RoadPlannerService.buildDragPlan(
      gameState,
      currentTool.id,
      roadDrag,
    );
    renderer.setRoadLinePreview(plan.items);
    roadCostBadge.show(renderer.input.pointerScreenPos, plan);
  } else {
    renderer.setRoadLinePreview(null);
    roadCostBadge.hide();
    renderer.setHoverTile(
      hover ? hover.x : null,
      hover ? hover.y : null,
      currentTool,
      canAffordCurrentTool(),
      buildRotation,
    );
  }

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

  autoSaveTimer += dt;
  if (autoSaveTimer >= 15) {
    autoSaveTimer = 0;
    SaveLoadService.save(gameState);
  }

  requestAnimationFrame(gameLoop);
}

requestAnimationFrame(gameLoop);
