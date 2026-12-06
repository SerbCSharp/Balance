import * as THREE from "three";

export class InputController {
  constructor(
    canvas,
    camera,
    groundPlane,
    buildingsView,
    grid,
    onLeftClickTile,
    onRightClickTile,
  ) {
    this.canvas = canvas;
    this.camera = camera;
    this.groundPlane = groundPlane;
    this.buildingsView = buildingsView;
    this.grid = grid;
    this.onLeftClickTile = onLeftClickTile;
    this.onRightClickTile = onRightClickTile;

    this.raycaster = new THREE.Raycaster();
    this.mouse = new THREE.Vector2();
    this.hoveredTile = null;

    this.pointerDownPos = { x: 0, y: 0 };
    this.pointerDownButton = null;

    this.#bindEvents();
  }

  #bindEvents() {
    this.canvas.addEventListener("contextmenu", (e) => e.preventDefault());

    this.canvas.addEventListener("pointerdown", (e) => {
      // Игнорируем клики поверх HTML-интерфейса
      if (e.target !== this.canvas) return;

      if (e.button === 0 || e.button === 2) {
        this.#updateMouseAndRaycast(e);
        this.pointerDownPos = { x: e.clientX, y: e.clientY };
        this.pointerDownButton = e.button;
      }
    });

    window.addEventListener("pointerup", (e) => {
      if (e.button !== this.pointerDownButton) return;
      const button = this.pointerDownButton;
      this.pointerDownButton = null;

      // Если отпустили кнопку над DOM-элементом UI — не кликаем по 3D-карте
      if (e.target !== this.canvas) return;

      this.#updateMouseAndRaycast(e);
      if (!this.hoveredTile) return;

      const dist = Math.hypot(
        e.clientX - this.pointerDownPos.x,
        e.clientY - this.pointerDownPos.y,
      );

      if (dist < 12) {
        if (button === 0 && this.onLeftClickTile) {
          this.onLeftClickTile(this.hoveredTile.x, this.hoveredTile.y);
        } else if (button === 2 && this.onRightClickTile) {
          this.onRightClickTile(this.hoveredTile.x, this.hoveredTile.y);
        }
      }
    });

    this.canvas.addEventListener("pointermove", (e) => {
      if (e.target !== this.canvas) {
        this.hoveredTile = null;
        return;
      }
      this.#updateMouseAndRaycast(e);
    });
  }

  #updateMouseAndRaycast(e) {
    const rect = this.canvas.getBoundingClientRect();
    this.mouse.x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
    this.mouse.y = -((e.clientY - rect.top) / rect.height) * 2 + 1;
    this.#updateRaycast();
  }

  #updateRaycast() {
    this.raycaster.setFromCamera(this.mouse, this.camera);

    // 1. Сначала проверяем попадание курсора в 3D-модели зданий
    if (this.buildingsView) {
      const buildingMeshes = Array.from(this.buildingsView.meshes.values());
      const bHits = this.raycaster.intersectObjects(buildingMeshes, true);
      if (bHits.length > 0) {
        let obj = bHits[0].object;
        while (obj && !obj.userData?.tileCoords) {
          obj = obj.parent;
        }
        if (obj?.userData?.tileCoords) {
          this.hoveredTile = { ...obj.userData.tileCoords };
          return;
        }
      }
    }

    // 2. Иначе проверяем клетку земли под курсором
    const hits = this.raycaster.intersectObject(this.groundPlane);
    if (hits.length > 0) {
      const point = hits[0].point;
      const x = Math.floor(point.x);
      const y = Math.floor(point.z);
      this.hoveredTile = this.grid.isInside(x, y) ? { x, y } : null;
    } else {
      this.hoveredTile = null;
    }
  }
}
