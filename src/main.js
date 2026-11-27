import { InitGame } from "./application/InitGame.js";
import { BuildStructure } from "./application/BuildStructure.js";
import { SimulationTick } from "./application/SimulationTick.js";
import { WorldPresenter } from "./adapters/WorldPresenter.js";
import { Scene } from "./presentation/three/Scene.js";
import { TerrainMesh } from "./presentation/three/TerrainMesh.js";
import { BuildingsMesh } from "./presentation/three/BuildingsMesh.js";
import { GhostPreviewMesh } from "./presentation/three/GhostPreviewMesh.js";
import { BoardInput } from "./presentation/three/BoardInput.js";
import { TopBarHud } from "./presentation/ui/TopBarHud.js";
import { BuildMenu } from "./presentation/ui/BuildMenu.js";

const gameState = new InitGame().build();
const buildStructure = new BuildStructure(gameState);
const simulationTick = new SimulationTick(gameState);
const presenter = new WorldPresenter(2);

const app = new Scene();
const terrainMesh = new TerrainMesh();
const buildingsMesh = new BuildingsMesh();
const ghostPreviewMesh = new GhostPreviewMesh();
const topBarHud = new TopBarHud();
const buildMenu = new BuildMenu({
  onSelectBuilding: (type) => {
    gameState.selectBuildingType(type);
    render();
  },
});

function render() {
  const view = presenter.present(gameState);
  topBarHud.sync(view);
  buildMenu.sync(view.catalog);
  buildingsMesh.sync(view.buildings);
  ghostPreviewMesh.sync(view.ghost);
  return view;
}

const initialView = render();
app.add(terrainMesh.build(initialView.grid));
app.add(buildingsMesh.group);
app.add(ghostPreviewMesh.group);

new BoardInput({
  camera: app.camera,
  domElement: app.renderer.domElement,
  groundMesh: terrainMesh.ground,
  gridWidth: initialView.grid.width,
  gridHeight: initialView.grid.height,
  cellSize: initialView.grid.cellSize,
  onHoverCell: (cell) => {
    gameState.setHoveredCell(cell);
    render();
  },
  onClickCell: (x, y) => {
    if (buildStructure.execute(x, y)) {
      render();
    }
  },
  onCancelBuild: () => {
    if (gameState.selectedBuildingType) {
      gameState.selectBuildingType(null);
      render();
    }
  },
});

let lastAffordMask = "";

app.runAnimation((dt) => {
  simulationTick.update(dt);
  const view = presenter.present(gameState);
  topBarHud.sync(view);

  const affordMask = view.catalog.map((c) => (c.canAfford ? "1" : "0")).join("");
  if (affordMask !== lastAffordMask) {
    lastAffordMask = affordMask;
    buildMenu.sync(view.catalog);
  }
});

