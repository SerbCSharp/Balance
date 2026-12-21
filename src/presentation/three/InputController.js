import * as THREE from "three";

const BUILDING_RAYCAST_RADIUS = 5;

export class InputController {
  constructor(
    canvas,
    camera,
    groundPlane,
    buildingsView,
    grid,
    { onLeftClickTile, onRightClickTile, onDragStart, onDragMove, onDragEnd } = {},
  ) {
    this.canvas = canvas;
    this.camera = camera;
    this.groundPlane = groundPlane;
    this.buildingsView = buildingsView;
    this.grid = grid;

    this.onLeftClickTile = onLeftClickTile;
    this.onRightClickTile = onRightClickTile;
    this.onDragStart = onDragStart;
    this.onDragMove = onDragMove;
    this.onDragEnd = onDragEnd;

    this.raycaster = new THREE.Raycaster();
    this.mouse = new THREE.Vector2();
    this.hoveredTile = null;
    this.pointerScreenPos = { x: 0, y: 0 };

    this.pointerDownPos = { x: 0, y: 0 };
    this.pointerDownButton = null;
    this.isDragging = false;
    this.abortController = new AbortController();

    this.#bindEvents();
  }

  destroy() {
    this.abortController.abort();
  }

  #bindEvents() {
    const { signal } = this.abortController;

    this.canvas.addEventListener("contextmenu", (e) => e.preventDefault(), {
      signal,
    });

    this.canvas.addEventListener(
      "pointerdown",
      (e) => {
        if (e.target !== this.canvas) return;

        if (e.button === 0 || e.button === 2) {
          this.#updateMouseAndRaycast(e);
          this.pointerDownPos = { x: e.clientX, y: e.clientY };
          this.pointerDownButton = e.button;

          if (e.button === 0 && this.hoveredTile && this.onDragStart) {
            this.isDragging = Boolean(
              this.onDragStart(this.hoveredTile.x, this.hoveredTile.y),
            );
          }
        }
      },
      { signal },
    );

    window.addEventListener(
      "pointermove",
      (e) => {
        this.pointerScreenPos = { x: e.clientX, y: e.clientY };

        if (e.target !== this.canvas && !this.isDragging) {
          this.hoveredTile = null;
          return;
        }

        this.#updateMouseAndRaycast(e);

        if (this.isDragging && this.hoveredTile && this.onDragMove) {
          this.onDragMove(this.hoveredTile.x, this.hoveredTile.y);
        }
      },
      { signal },
    );

    window.addEventListener(
      "pointerup",
      (e) => {
        if (e.button !== this.pointerDownButton) return;
        const button = this.pointerDownButton;
        const wasDragging = this.isDragging;
        this.pointerDownButton = null;
        this.isDragging = false;

        if (button === 0 && wasDragging) {
          if (this.onDragEnd) {
            this.onDragEnd(
              this.hoveredTile ? this.hoveredTile.x : null,
              this.hoveredTile ? this.hoveredTile.y : null,
            );
          }
          return;
        }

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
      },
      { signal },
    );
  }

  #updateMouseAndRaycast(e) {
    const rect = this.canvas.getBoundingClientRect();
    this.mouse.x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
    this.mouse.y = -((e.clientY - rect.top) / rect.height) * 2 + 1;
    this.#updateRaycast();
  }

  #updateRaycast() {
    this.raycaster.setFromCamera(this.mouse, this.camera);

    let groundTile = null;
    const hits = this.raycaster.intersectObject(this.groundPlane);
    if (hits.length > 0) {
      const point = hits[0].point;
      const gx = Math.floor(point.x);
      const gy = Math.floor(point.z);
      if (this.grid.isInside(gx, gy)) {
        groundTile = { x: gx, y: gy };
      }
    }

    // Во время протяжки дороги или при прямом попадании в занятый тайл 3D-raycast не нужен
    if (this.isDragging || !this.buildingsView) {
      this.hoveredTile = groundTile;
      return;
    }

    if (groundTile) {
      const tile = this.grid.getTile(groundTile.x, groundTile.y);
      if (tile && tile.buildingId !== null) {
        this.hoveredTile = groundTile;
        return;
      }
    }

    // Проверяем только здания вблизи курсора (для кликов по высоким крышам, перекрывающим соседний тайл)
    const nearbyMeshes = [];
    for (const mesh of this.buildingsView.meshes.values()) {
      const coords = mesh.userData?.tileCoords;
      if (
        groundTile &&
        coords &&
        (Math.abs(coords.x - groundTile.x) > BUILDING_RAYCAST_RADIUS ||
          Math.abs(coords.y - groundTile.y) > BUILDING_RAYCAST_RADIUS)
      ) {
        continue;
      }
      nearbyMeshes.push(mesh);
    }

    if (nearbyMeshes.length > 0) {
      const bHits = this.raycaster.intersectObjects(nearbyMeshes, true);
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

    this.hoveredTile = groundTile;
  }
}
