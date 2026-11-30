import * as THREE from "three";

export class BoardInput {
  constructor({
    camera,
    domElement,
    groundMesh,
    gridWidth,
    gridHeight,
    cellSize,
    onHoverCell,
    onClickCell,
    onRightClickCell,
    onCancelBuild,
  }) {
    this.camera = camera;
    this.domElement = domElement;
    this.groundMesh = groundMesh;
    this.gridWidth = gridWidth;
    this.gridHeight = gridHeight;
    this.cellSize = cellSize;

    this.onHoverCell = onHoverCell;
    this.onClickCell = onClickCell;
    this.onRightClickCell = onRightClickCell;
    this.onCancelBuild = onCancelBuild;

    this.raycaster = new THREE.Raycaster();
    this.pointer = new THREE.Vector2();
    this.downPos = { x: 0, y: 0 };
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

    const hit = hits.at(0);
    const x = Math.round(
      hit.point.x / this.cellSize + (this.gridWidth - 1) / 2,
    );
    const y = Math.round(
      hit.point.z / this.cellSize + (this.gridHeight - 1) / 2,
    );

    if (x < 0 || x >= this.gridWidth || y < 0 || y >= this.gridHeight) {
      return null;
    }

    return { x, y };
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
    this.downPos = { x: e.clientX, y: e.clientY };
  };

  _onPointerUp = (e) => {
    const moved = Math.hypot(
      e.clientX - this.downPos.x,
      e.clientY - this.downPos.y,
    );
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
