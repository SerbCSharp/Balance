import * as THREE from "three";

export class BoardInput {
  constructor({
    camera,
    domElement,
    groundMesh,
    coordMapper,
    onHoverCell,
    onClickCell,
    onRightClickCell,
    onCancelBuild,
  }) {
    this.camera = camera;
    this.domElement = domElement;
    this.groundMesh = groundMesh;
    this.coordMapper = coordMapper;

    this.onHoverCell = onHoverCell;
    this.onClickCell = onClickCell;
    this.onRightClickCell = onRightClickCell;
    this.onCancelBuild = onCancelBuild;

    this.raycaster = new THREE.Raycaster();
    this.pointer = new THREE.Vector2();
    this.downX = 0;
    this.downY = 0;
    this.lastHovered = null;

    this.domElement.addEventListener("pointermove", this._onPointerMove);
    this.domElement.addEventListener("pointerdown", this._onPointerDown);
    this.domElement.addEventListener("pointerup", this._onPointerUp);
    this.domElement.addEventListener("contextmenu", this._onContextMenu);
    window.addEventListener("keydown", this._onKeyDown);
  }

  destroy() {
    this.domElement.removeEventListener("pointermove", this._onPointerMove);
    this.domElement.removeEventListener("pointerdown", this._onPointerDown);
    this.domElement.removeEventListener("pointerup", this._onPointerUp);
    this.domElement.removeEventListener("contextmenu", this._onContextMenu);
    window.removeEventListener("keydown", this._onKeyDown);
  }

  _getCellFromEvent(e) {
    const rect = this.domElement.getBoundingClientRect();
    this.pointer.x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
    this.pointer.y = -((e.clientY - rect.top) / rect.height) * 2 + 1;

    this.raycaster.setFromCamera(this.pointer, this.camera);
    const hits = this.raycaster.intersectObject(this.groundMesh);
    if (hits.length === 0) return null;

    const { x, z } = hits[0].point;
    return this.coordMapper.toGrid(x, z);
  }

  _onPointerMove = (e) => {
    const cell = this._getCellFromEvent(e);
    const changed =
      cell?.x !== this.lastHovered?.x || cell?.y !== this.lastHovered?.y;

    if (changed) {
      this.lastHovered = cell;
      this.onHoverCell?.(cell);
    }
  };

  _onPointerDown = (e) => {
    this.downX = e.clientX;
    this.downY = e.clientY;
  };

  _onPointerUp = (e) => {
    const moved = Math.hypot(e.clientX - this.downX, e.clientY - this.downY);
    if (moved > 5) return;

    const cell = this._getCellFromEvent(e);
    if (!cell) return;

    if (e.button === 0) {
      this.onClickCell?.(cell.x, cell.y);
    } else if (e.button === 2) {
      this.onRightClickCell?.(cell.x, cell.y);
    }
  };

  _onContextMenu = (e) => {
    e.preventDefault();
  };

  _onKeyDown = (e) => {
    if (e.key === "Escape") {
      this.onCancelBuild?.();
    }
  };
}
