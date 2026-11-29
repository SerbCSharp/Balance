import { WorldGrid } from "./domain/entities/WorldGrid.js";
import { GameState } from "./domain/entities/GameState.js";
import { BuildStructure } from "./application/BuildStructure.js";
import { DemolishStructure } from "./application/DemolishStructure.js";
import { SimulationTick } from "./application/SimulationTick.js";
import { WorldPresenter } from "./adapters/WorldPresenter.js";
import { Scene } from "./presentation/three/Scene.js";
import { TerrainMesh } from "./presentation/three/TerrainMesh.js";
import { BuildingsMesh } from "./presentation/three/BuildingsMesh.js";
import { CarriersMesh } from "./presentation/three/CarriersMesh.js";
import { GhostPreviewMesh } from "./presentation/three/GhostPreviewMesh.js";
import { BoardInput } from "./presentation/three/BoardInput.js";
import { TopBarHud } from "./presentation/ui/TopBarHud.js";
import { BuildMenu } from "./presentation/ui/BuildMenu.js";
import { BuildingInspector } from "./presentation/ui/BuildingInspector.js";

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
const simulationTick = new SimulationTick(gameState);
const presenter = new WorldPresenter(2);

const app = new Scene();
const terrainMesh = new TerrainMesh();
const buildingsMesh = new BuildingsMesh();
const carriersMesh = new CarriersMesh();
const ghostPreviewMesh = new GhostPreviewMesh();
const topBarHud = new TopBarHud();
const buildMenu = new BuildMenu({
  onSelectBuilding: (type) => gameState.selectBuildingType(type),
});
const buildingInspector = new BuildingInspector();

function render() {
  const view = presenter.present(gameState);
  topBarHud.sync(view);
  buildMenu.sync(view.catalog);
  buildingsMesh.sync(view.buildings);
  carriersMesh.sync(view.carriers);
  ghostPreviewMesh.sync(view.ghost);
  buildingInspector.sync(view.inspected);
  return view;
}

const initialView = render();
app.add(terrainMesh.build(initialView.grid));
terrainMesh.buildDeposits(initialView.deposits);
app.add(buildingsMesh.group);
app.add(carriersMesh.group);
app.add(ghostPreviewMesh.group);

new BoardInput({
  camera: app.camera,
  domElement: app.renderer.domElement,
  groundMesh: terrainMesh.ground,
  gridWidth: initialView.grid.width,
  gridHeight: initialView.grid.height,
  cellSize: initialView.grid.cellSize,
  onHoverCell: (cell) => gameState.setHoveredCell(cell),
  onClickCell: (x, y) => buildStructure.execute(x, y),
  onRightClickCell: (x, y) => {
    if (gameState.selectedBuildingType) {
      gameState.selectBuildingType(null);
    } else {
      demolishStructure.execute(x, y);
    }
  },
  onCancelBuild: () => gameState.selectBuildingType(null),
});

app.runAnimation((dt) => {
  simulationTick.update(dt);
  buildingsMesh.update(dt);
  render();
});
