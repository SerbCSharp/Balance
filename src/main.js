import { WorldGrid } from "./domain/entities/WorldGrid.js";
import { GameState } from "./domain/entities/GameState.js";
import { BuildStructure } from "./application/BuildStructure.js";
import { DemolishStructure } from "./application/DemolishStructure.js";
import { UpgradeBuilding } from "./application/UpgradeBuilding.js";
import { SimulationTick } from "./application/SimulationTick.js";
import { WorldPresenter } from "./adapters/WorldPresenter.js";
import { Scene } from "./presentation/three/Scene.js";
import { TerrainMesh } from "./presentation/three/TerrainMesh.js";
import { BuildingsMesh } from "./presentation/three/BuildingsMesh.js";
import { CarriersMesh } from "./presentation/three/CarriersMesh.js";
import { GhostPreviewMesh } from "./presentation/three/GhostPreviewMesh.js";
import { ServiceRangeMesh } from "./presentation/three/ServiceRangeMesh.js";
import { BoardInput } from "./presentation/three/BoardInput.js";
import { TopBarHud } from "./presentation/ui/TopBarHud.js";
import { BuildMenu } from "./presentation/ui/BuildMenu.js";
import { BuildingInspector } from "./presentation/ui/BuildingInspector.js";
import { ResearchPanel } from "./presentation/ui/ResearchPanel.js";

const grid = new WorldGrid(30, 30);
grid.generateDeposits();

const gameState = new GameState({ grid });
gameState.placeBuilding(
  "MARKET",
  Math.floor(grid.width / 2),
  Math.floor(grid.height / 2),
);

const buildStructure = new BuildStructure(gameState);
const demolishStructure = new DemolishStructure(gameState);
const upgradeBuilding = new UpgradeBuilding(gameState);
const simulationTick = new SimulationTick(gameState);
const presenter = new WorldPresenter(2);

let needsFullRender = true;
const markDirty = () => {
  needsFullRender = true;
};

const app = new Scene();
const terrainMesh = new TerrainMesh();
const buildingsMesh = new BuildingsMesh();
const carriersMesh = new CarriersMesh();
const ghostPreviewMesh = new GhostPreviewMesh();
const serviceRangeMesh = new ServiceRangeMesh(
  grid.width,
  grid.height,
  presenter.cellSize,
);
const topBarHud = new TopBarHud();
const buildMenu = new BuildMenu({
  onSelectBuilding: (type) => {
    gameState.selectBuildingType(type);
    markDirty();
  },
});
const researchPanel = new ResearchPanel({
  onStartResearch: (techId) => {
    gameState.startResearch(techId);
    markDirty();
  },
});
const buildingInspector = new BuildingInspector({
  onUpgradeBuilding: (buildingId) => {
    upgradeBuilding.execute(buildingId);
    markDirty();
  },
  onClose: () => {
    gameState.selectBuilding(null);
    markDirty();
  },
});

function renderCarriersOnly() {
  const activeCarriers = gameState.carriers
    .filter((c) => c.state !== "IDLE")
    .map((c) => {
      const pos = presenter.toWorld(c.x, c.y, grid.width, grid.height);
      return {
        id: c.id,
        resource: c.cargo?.resource || null,
        rotationY: Math.atan2(c.dirX, c.dirZ),
        worldPos: { x: pos.x, y: 0, z: pos.z },
      };
    });
  carriersMesh.sync(activeCarriers);
}

function renderFull() {
  const view = presenter.present(gameState, upgradeBuilding);
  topBarHud.sync(view);
  buildMenu.sync(view.catalog);
  buildingsMesh.sync(view.buildings);
  carriersMesh.sync(view.carriers);
  ghostPreviewMesh.sync(view.ghost);
  serviceRangeMesh.sync(view.serviceRange);
  buildingInspector.sync(view.inspected);
  researchPanel.sync(view.research);
  needsFullRender = false;
  return view;
}

const initialView = renderFull();
app.add(terrainMesh.build(initialView.grid));
terrainMesh.buildDeposits(initialView.deposits);
app.add(buildingsMesh.group);
app.add(carriersMesh.group);
app.add(ghostPreviewMesh.group);
app.add(serviceRangeMesh.group);

new BoardInput({
  camera: app.camera,
  domElement: app.renderer.domElement,
  groundMesh: terrainMesh.ground,
  gridWidth: initialView.grid.width,
  gridHeight: initialView.grid.height,
  cellSize: initialView.grid.cellSize,
  onHoverCell: (cell) => {
    gameState.setHoveredCell(cell);
    markDirty();
  },
  onClickCell: (x, y) => {
    if (gameState.selectedBuildingType) {
      buildStructure.execute(x, y);
    } else {
      const clicked = gameState.grid.getAt(x, y);
      gameState.selectBuilding(clicked ? clicked.id : null);
    }
    markDirty();
  },
  onRightClickCell: (x, y) => {
    if (gameState.selectedBuildingType) {
      gameState.selectBuildingType(null);
    } else if (gameState.selectedBuildingId) {
      gameState.selectBuilding(null);
    } else {
      demolishStructure.execute(x, y);
    }
    markDirty();
  },
  onCancelBuild: () => {
    gameState.selectBuildingType(null);
    gameState.selectBuilding(null);
    markDirty();
  },
});

app.runAnimation((dt) => {
  const stateChanged = simulationTick.update(dt);
  buildingsMesh.update(dt);

  if (stateChanged || needsFullRender) {
    renderFull();
  } else {
    renderCarriersOnly();
  }
});
