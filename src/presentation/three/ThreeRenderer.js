import * as THREE from "three";
import { OrbitControls } from "three/addons/controls/OrbitControls.js";
import { RoadMeshBuilder } from "./RoadMeshBuilder.js";
import { GridView } from "./GridView.js";
import { PlacementPreviewView } from "./PlacementPreviewView.js";
import { BuildingsView } from "./BuildingsView.js";
import { CartsView } from "./CartsView.js";
import { NatureView } from "./NatureView.js";
import { SmokeSystemView } from "./SmokeSystemView.js";
import { InputController } from "./InputController.js";
import { CLUSTER_RADIUS } from "../../domain/services/clusterRules.js";
import { getBuildingKind } from "../../domain/services/buildingKind.js";

export class ThreeRenderer {
  constructor(canvas, gameState, inputHandlers) {
    this.canvas = canvas;
    this.state = gameState;

    const centerX = gameState.grid.width / 2;
    const centerZ = gameState.grid.height / 2;

    this.scene = new THREE.Scene();
    this.scene.background = new THREE.Color(0xc8e1f5);
    this.scene.fog = new THREE.FogExp2(0xc8e1f5, 0.0075);

    const aspect = window.innerWidth / window.innerHeight;
    this.camera = new THREE.PerspectiveCamera(45, aspect, 0.1, 320);
    this.camera.position.set(centerX + 24, 17.5, centerZ + 32);

    this.renderer = new THREE.WebGLRenderer({ canvas, antialias: true });
    this.renderer.setSize(window.innerWidth, window.innerHeight);
    this.renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    this.renderer.shadowMap.enabled = true;
    this.renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    this.renderer.toneMapping = THREE.ACESFilmicToneMapping;
    this.renderer.toneMappingExposure = 0.96;

    this.controls = new OrbitControls(this.camera, canvas);
    this.controls.target.set(centerX, 0.3, centerZ);
    this.controls.enableZoom = true;
    this.controls.minDistance = 4;
    this.controls.maxDistance = 98;
    this.controls.enableDamping = true;
    this.controls.dampingFactor = 0.08;
    this.controls.maxPolarAngle = Math.PI / 2.2;
    this.controls.minPolarAngle = 0.2;
    this.controls.update();

    this.#setupLights(centerX, centerZ);

    const roadBuilder = new RoadMeshBuilder();
    this.gridView = new GridView(this.scene, gameState.grid, roadBuilder);
    this.previewView = new PlacementPreviewView(
      this.scene,
      gameState.grid,
      roadBuilder,
      gameState.balanceConfig,
    );
    this.natureView = new NatureView(this.scene, gameState.grid);
    this.buildingsView = new BuildingsView(this.scene, gameState.grid);
    this.cartsView = new CartsView(this.scene, gameState.grid);
    this.smokeView = new SmokeSystemView(
      this.scene,
      this.buildingsView,
      this.cartsView,
    );
    this.input = new InputController(
      canvas,
      this.camera,
      this.gridView.groundPlane,
      this.buildingsView,
      gameState.grid,
      inputHandlers,
    );

    window.addEventListener("resize", () => this.#onResize());
  }

  #setupLights(centerX, centerZ) {
    const hemiLight = new THREE.HemisphereLight(0xf8fafc, 0x94a382, 0.95);
    hemiLight.position.set(centerX, 44, centerZ);
    this.scene.add(hemiLight);

    const ambient = new THREE.AmbientLight(0xfff7ed, 0.35);
    this.scene.add(ambient);

    const dirLight = new THREE.DirectionalLight(0xfff1d6, 0.82);
    dirLight.position.set(centerX + 28, 52, centerZ + 22);
    dirLight.target.position.set(centerX, 0, centerZ);
    dirLight.castShadow = true;
    dirLight.shadow.mapSize.set(2048, 2048);
    dirLight.shadow.bias = -0.0005;
    dirLight.shadow.radius = 3;

    const d = Math.max(this.state.grid.width, this.state.grid.height) * 0.72;
    dirLight.shadow.camera.left = -d;
    dirLight.shadow.camera.right = d;
    dirLight.shadow.camera.top = d;
    dirLight.shadow.camera.bottom = -d;
    dirLight.shadow.camera.near = 10;
    dirLight.shadow.camera.far = 130;

    this.scene.add(dirLight, dirLight.target);
  }

  #onResize() {
    this.camera.aspect = window.innerWidth / window.innerHeight;
    this.camera.updateProjectionMatrix();
    this.renderer.setSize(window.innerWidth, window.innerHeight);
  }

  setCameraRotateEnabled(enabled) {
    this.controls.enableRotate = enabled;
  }

  updateOverlays({
    currentTool,
    canAfford,
    rotation = 0,
    roadLineItems = null,
    inspectedBuildingId = null,
  }) {
    const hover = this.input.hoveredTile;
    const hoverX = hover ? hover.x : null;
    const hoverY = hover ? hover.y : null;

    if (roadLineItems) {
      this.previewView.updateRoadLinePreview(roadLineItems);
    } else {
      this.previewView.updateRoadLinePreview(null);
      this.previewView.updateHover(
        hoverX,
        hoverY,
        currentTool,
        canAfford,
        rotation,
        {
          visualEra: this.#resolveVisualEra(),
          shipTier: this.state.shipTier,
          unlockedTechs: this.state.unlockedTechs,
        },
      );
    }

    if (currentTool?.mode === "BUILDING") {
      const cfg = this.state.balanceConfig.buildings[currentTool.id];
      const kind = getBuildingKind(cfg);
      if (
        cfg &&
        (kind === "market" || kind === "storage" || cfg.serviceRadius)
      ) {
        const color =
          kind === "market"
            ? 0x38bdf8
            : kind === "storage"
              ? 0xf59e0b
              : 0x4ade80;
        this.previewView.updateServiceRadius(
          hoverX,
          hoverY,
          cfg.serviceRadius ?? 0,
          color,
        );
        return;
      }

      if (cfg && hoverX !== null && hoverY !== null) {
        const supplier = this.state.findNearbySupplier(cfg, hoverX, hoverY);
        if (supplier) {
          this.previewView.updateServiceRadius(
            supplier.x,
            supplier.y,
            CLUSTER_RADIUS,
            0x4ade80,
          );
          return;
        }
      }
    }

    if (inspectedBuildingId) {
      const inspected = this.state.buildings.get(inspectedBuildingId);
      if (
        inspected &&
        (inspected.kind === "market" ||
          inspected.kind === "storage" ||
          inspected.config?.serviceRadius)
      ) {
        const color =
          inspected.kind === "market"
            ? 0x38bdf8
            : inspected.kind === "storage"
              ? 0xf59e0b
              : 0x4ade80;
        this.previewView.updateServiceRadius(
          inspected.x,
          inspected.y,
          inspected.config.serviceRadius ?? 0,
          color,
        );
        return;
      }
    }

    this.previewView.updateServiceRadius(null, null);
  }

  #resolveTransportTier() {
    if (this.state.unlockedTechs.has("petrochemistry")) {
      return "diesel_truck";
    }
    if (this.state.unlockedTechs.has("steam_power")) {
      return "steam_truck";
    }
    if (this.state.unlockedTechs.has("stone_roads")) {
      return "wagon";
    }
    return "handcart";
  }

  #resolveVisualEra() {
    if (this.state.unlockedTechs.has("steam_power")) {
      return "industrial";
    }
    return "medieval";
  }

  render(dt = 0.016) {
    const buildings = this.state.getBuildingsList();
    const transportTier = this.#resolveTransportTier();
    const visualEra = this.#resolveVisualEra();

    this.controls.update();
    this.gridView.syncRoads();
    this.gridView.syncDeposits();
    this.natureView.sync();
    this.buildingsView.sync(buildings, dt, {
      shipTier: this.state.shipTier,
      visualEra,
      unlockedTechs: this.state.unlockedTechs,
    });
    this.cartsView.sync(this.state.deliveries, buildings, { transportTier });
    this.smokeView.update(buildings, dt);
    this.renderer.render(this.scene, this.camera);
  }
}
