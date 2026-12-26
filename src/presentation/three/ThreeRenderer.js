import * as THREE from "three";
import { OrbitControls } from "three/addons/controls/OrbitControls.js";
import { RoadMeshBuilder } from "./RoadMeshBuilder.js";
import { GridView } from "./GridView.js";
import { PlacementPreviewView } from "./PlacementPreviewView.js";
import { BuildingsView } from "./BuildingsView.js";
import { CartsView } from "./CartsView.js";
import { NatureView } from "./NatureView.js";
import { SmokeSystemView } from "./SmokeSystemView.js";
import { AtmosphereView } from "./AtmosphereView.js";
import { InputController } from "./InputController.js";
import { resolveHighlightOverlay } from "./overlayResolver.js";

export class ThreeRenderer {
  constructor(canvas, gameState, inputHandlers) {
    this.canvas = canvas;
    this.state = gameState;
    this._lastRawDt = 0.016;
    this._movingBuildingId = null;
    this.abortController = new AbortController();

    const centerX = gameState.grid.width / 2;
    const centerZ = gameState.grid.height / 2;

    this.scene = new THREE.Scene();
    this.scene.background = new THREE.Color(0xc8e1f5);
    this.scene.fog = new THREE.FogExp2(0xc8e1f5, 0.0075);

    const aspect = window.innerWidth / window.innerHeight;
    this.camera = new THREE.PerspectiveCamera(45, aspect, 0.1, 320);
    this.camera.position.set(centerX + 24, 17.5, centerZ + 32);

    this.renderer = new THREE.WebGLRenderer({
      canvas,
      antialias: true,
      powerPreference: "high-performance",
    });
    this.renderer.setSize(window.innerWidth, window.innerHeight);
    this.renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.5));
    this.renderer.shadowMap.enabled = true;
    this.renderer.shadowMap.type = THREE.PCFShadowMap;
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

    this.cameraFocusAnim = null;

    const lights = this.#setupLights(centerX, centerZ);

    const roadBuilder = new RoadMeshBuilder();
    this.gridView = new GridView(this.scene, gameState.grid, roadBuilder);
    this.previewView = new PlacementPreviewView(
      this.scene,
      gameState.grid,
      roadBuilder,
      gameState.balanceConfig,
    );
    this.natureView = new NatureView(this.scene, gameState.grid);
    this.atmosphereView = new AtmosphereView(
      this.scene,
      gameState.grid,
      lights,
    );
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

    this.controls.addEventListener("start", () => {
      this.cameraFocusAnim = null;
    });

    window.addEventListener("resize", () => this.#onResize(), {
      signal: this.abortController.signal,
    });
  }

  dispose() {
    this.abortController.abort();
    this.input?.destroy();
    this.previewView?.dispose();
    this.smokeView?.dispose();
    this.cartsView?.dispose();
    this.buildingsView?.dispose();
    this.atmosphereView?.dispose();
    this.natureView?.dispose();
    this.gridView?.dispose();
    this.controls?.dispose();
    this.renderer?.dispose();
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
    dirLight.shadow.mapSize.set(1024, 1024);
    dirLight.shadow.bias = -0.0005;
    dirLight.shadow.radius = 2;

    const d = Math.max(this.state.grid.width, this.state.grid.height) * 0.72;
    dirLight.shadow.camera.left = -d;
    dirLight.shadow.camera.right = d;
    dirLight.shadow.camera.top = d;
    dirLight.shadow.camera.bottom = -d;
    dirLight.shadow.camera.near = 10;
    dirLight.shadow.camera.far = 130;

    this.scene.add(dirLight, dirLight.target);
    return { dirLight, hemiLight };
  }

  #onResize() {
    this.camera.aspect = window.innerWidth / window.innerHeight;
    this.camera.updateProjectionMatrix();
    this.renderer.setSize(window.innerWidth, window.innerHeight);
  }

  reset() {
    this.cameraFocusAnim = null;
    this._movingBuildingId = null;
    this.smokeView.reset();
    this.previewView.updateServiceRadius(null, null);
    this.previewView.updateSelectedBuilding(null, null, 0, 1);
    this.previewView.updateRoadLinePreview(null);
  }

  setCameraRotateEnabled(enabled) {
    this.controls.enableRotate = enabled;
  }

  focusOnTile(x, y) {
    const targetX = x + 0.5;
    const targetZ = y + 0.5;
    const offset = this.camera.position.clone().sub(this.controls.target);

    if (offset.length() > 26) {
      offset.setLength(22);
    }

    this.cameraFocusAnim = {
      startTarget: this.controls.target.clone(),
      endTarget: new THREE.Vector3(targetX, 0.3, targetZ),
      startCam: this.camera.position.clone(),
      endCam: new THREE.Vector3(
        targetX + offset.x,
        Math.max(8, offset.y + 0.3),
        targetZ + offset.z,
      ),
      progress: 0,
      duration: 0.45,
    };
  }

  #stepCameraFocus(rawDt = 0.016) {
    if (!this.cameraFocusAnim) return;
    const anim = this.cameraFocusAnim;
    anim.progress = Math.min(1, anim.progress + rawDt / anim.duration);
    const t = 1 - Math.pow(1 - anim.progress, 3);

    this.controls.target.lerpVectors(anim.startTarget, anim.endTarget, t);
    this.camera.position.lerpVectors(anim.startCam, anim.endCam, t);

    if (anim.progress >= 1) {
      this.cameraFocusAnim = null;
    }
  }

  updateOverlays({
    currentTool,
    canAfford,
    rotation = 0,
    roadLineItems = null,
    inspectedBuildingId = null,
  }) {
    this._movingBuildingId =
      currentTool?.mode === "MOVE" ? currentTool.movingBuildingId : null;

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
          shipTier: this.state.shipTier,
          unlockedTechs: this.state.unlockedTechs,
          unlockedRoads: this.state.unlockedRoads,
          gameState: this.state,
        },
      );
    }

    const activeSelectedId = this._movingBuildingId || inspectedBuildingId;
    const inspected = activeSelectedId
      ? this.state.buildings.get(activeSelectedId)
      : null;

    if (inspected) {
      this.previewView.updateSelectedBuilding(
        inspected.x,
        inspected.y,
        this._lastRawDt,
        inspected.config?.footprint || 1,
      );
    } else {
      this.previewView.updateSelectedBuilding(null, null, 0, 1);
    }

    const highlight = resolveHighlightOverlay(this.state, {
      currentTool,
      hoverX,
      hoverY,
      inspectedBuildingId,
    });

    if (highlight?.type === "tiles") {
      this.previewView.updateHighlightedTiles(highlight.tiles, highlight.color);
    } else if (highlight?.type === "circle") {
      this.previewView.updateServiceRadius(
        highlight.x,
        highlight.y,
        highlight.radius,
        highlight.color,
      );
    } else {
      this.previewView.updateServiceRadius(null, null);
    }
  }

  render(dt = 0.016, rawDt = 0.016) {
    this._lastRawDt = rawDt;
    const buildings = this.state.getBuildingsList();

    this.#stepCameraFocus(rawDt);
    this.controls.update();
    this.gridView.update(dt);
    this.gridView.syncRoads();
    this.gridView.syncDeposits();
    this.natureView.sync();
    this.natureView.update(dt);
    this.atmosphereView.update(dt, buildings);
    this.buildingsView.sync(buildings, dt, {
      shipTier: this.state.shipTier,
      unlockedTechs: this.state.unlockedTechs,
      movingBuildingId: this._movingBuildingId,
    });
    this.cartsView.sync(this.state.deliveries, buildings, {
      transportTier: this.state.transportTier,
      dt,
    });
    this.smokeView.update(buildings, dt);
    this.renderer.render(this.scene, this.camera);
  }
}
