import * as THREE from "three";
import { OrbitControls } from "three/addons/controls/OrbitControls.js";
import { GridView } from "./GridView.js";
import { BuildingsView } from "./BuildingsView.js";
import { InputController } from "./InputController.js";

export class ThreeRenderer {
  constructor(canvas, gameState, onLeftClickTile, onRightClickTile) {
    this.canvas = canvas;
    this.state = gameState;

    this.scene = new THREE.Scene();
    this.scene.background = new THREE.Color(0xbae6fd);
    this.scene.fog = new THREE.FogExp2(0xbae6fd, 0.008);

    const aspect = window.innerWidth / window.innerHeight;
    this.camera = new THREE.PerspectiveCamera(45, aspect, 0.1, 300);
    this.camera.position.set(38, 14.5, 45);

    this.renderer = new THREE.WebGLRenderer({ canvas, antialias: true });
    this.renderer.setSize(window.innerWidth, window.innerHeight);
    this.renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    this.renderer.shadowMap.enabled = true;

    this.controls = new OrbitControls(this.camera, canvas);
    this.controls.target.set(15.5, -7.5, 15.5);
    this.controls.enableZoom = true;
    this.controls.minDistance = 8;
    this.controls.maxDistance = 65;
    this.controls.enableDamping = true;
    this.controls.dampingFactor = 0.08;
    this.controls.maxPolarAngle = Math.PI / 2.2;
    this.controls.minPolarAngle = 0.2;
    this.controls.update();

    this.#setupLights();

    this.gridView = new GridView(this.scene, gameState.grid);
    this.buildingsView = new BuildingsView(this.scene, gameState.grid);
    this.input = new InputController(
      canvas,
      this.camera,
      this.gridView.groundPlane,
      this.buildingsView,
      gameState.grid,
      onLeftClickTile,
      onRightClickTile,
    );

    window.addEventListener("resize", () => this.#onResize());
  }

  #setupLights() {
    const ambient = new THREE.AmbientLight(0xffffff, 0.65);
    this.scene.add(ambient);

    const dirLight = new THREE.DirectionalLight(0xfff5e4, 0.95);
    dirLight.position.set(25, 45, 20);
    dirLight.castShadow = true;
    dirLight.shadow.mapSize.set(2048, 2048);
    this.scene.add(dirLight);
  }

  #onResize() {
    this.camera.aspect = window.innerWidth / window.innerHeight;
    this.camera.updateProjectionMatrix();
    this.renderer.setSize(window.innerWidth, window.innerHeight);
  }

  setHoverTile(x, y) {
    this.gridView.updateHover(x, y);
  }

  setServiceRadiusHighlight(x, y, radius = 0, colorHex = 0x38bdf8) {
    this.gridView.updateServiceRadius(x, y, radius, colorHex);
  }

  render(dt = 0.016) {
    this.controls.update();
    this.gridView.syncRoads();
    this.buildingsView.sync(this.state.getBuildingsList(), dt);
    this.renderer.render(this.scene, this.camera);
  }
}
