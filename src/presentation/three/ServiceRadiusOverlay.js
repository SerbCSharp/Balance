import * as THREE from "three";

export class ServiceRadiusOverlay {
  constructor(scene, worldGrid) {
    this.scene = scene;
    this.grid = worldGrid;
    this._lastOverlayKey = "";
    this._pulseTime = 0;

    const maxTiles = this.grid.width * this.grid.height;
    const tileGeo = new THREE.PlaneGeometry(0.92, 0.92);
    tileGeo.rotateX(-Math.PI / 2);

    this.material = new THREE.MeshBasicMaterial({
      color: 0x38bdf8,
      transparent: true,
      opacity: 0.32,
      depthWrite: false,
      polygonOffset: true,
      polygonOffsetFactor: -1,
      polygonOffsetUnits: -1,
    });

    this.mesh = new THREE.InstancedMesh(tileGeo, this.material, maxTiles);
    this.mesh.count = 0;
    this.mesh.visible = false;
    this.mesh.frustumCulled = false;
    this.scene.add(this.mesh);

    this.#buildSelectionFrame();
  }

  #buildSelectionFrame() {
    this.selectionGroup = new THREE.Group();
    this.selectionGroup.visible = false;
    this.selectionGroup.renderOrder = 5;

    this.selectionMat = new THREE.MeshBasicMaterial({
      color: 0xfacc15,
      transparent: true,
      opacity: 0.95,
      depthWrite: false,
      polygonOffset: true,
      polygonOffsetFactor: -4,
      polygonOffsetUnits: -4,
    });

    const outer = 1.06;
    const border = 0.09;
    const inner = outer - border * 2;
    const offset = (outer - border) / 2;

    const hGeo = new THREE.PlaneGeometry(outer, border);
    hGeo.rotateX(-Math.PI / 2);

    const vGeo = new THREE.PlaneGeometry(border, inner);
    vGeo.rotateX(-Math.PI / 2);

    const topBar = new THREE.Mesh(hGeo, this.selectionMat);
    topBar.position.set(0, 0, -offset);

    const bottomBar = new THREE.Mesh(hGeo, this.selectionMat);
    bottomBar.position.set(0, 0, offset);

    const leftBar = new THREE.Mesh(vGeo, this.selectionMat);
    leftBar.position.set(-offset, 0, 0);

    const rightBar = new THREE.Mesh(vGeo, this.selectionMat);
    rightBar.position.set(offset, 0, 0);

    this.selectionGroup.add(topBar, bottomBar, leftBar, rightBar);
    this.scene.add(this.selectionGroup);
  }

  dispose() {
    this.scene.remove(this.mesh, this.selectionGroup);
    this.mesh.geometry.dispose();
    this.material.dispose();

    const disposedGeos = new Set();
    for (const bar of this.selectionGroup.children) {
      if (bar.geometry && !disposedGeos.has(bar.geometry)) {
        disposedGeos.add(bar.geometry);
        bar.geometry.dispose();
      }
    }
    this.selectionMat.dispose();
  }

  updateSelectedTile(x, y, dt = 0.016, footprint = 1) {
    if (x === null || y === null || !this.grid.isInside(x, y)) {
      this.selectionGroup.visible = false;
      return;
    }

    const tile = this.grid.getTile(x, y);
    if (!tile || !tile.isLand) {
      this.selectionGroup.visible = false;
      return;
    }

    const groundY = tile.isBeach ? 0.22 : 0.25;
    const scale = Math.max(1, footprint);
    this.selectionGroup.scale.set(scale, 1, scale);
    this.selectionGroup.position.set(x + 0.5, groundY + 0.038, y + 0.5);
    this.selectionGroup.visible = true;

    this._pulseTime += dt;
    this.selectionMat.opacity = 0.72 + Math.sin(this._pulseTime * 4.5) * 0.25;
  }

  update(centerX, centerY, radius, colorHex = 0x38bdf8) {
    if (
      centerX === null ||
      centerY === null ||
      !radius ||
      !this.grid.isInside(centerX, centerY)
    ) {
      this.mesh.visible = false;
      this._lastOverlayKey = "";
      return;
    }

    this.material.color.setHex(colorHex);

    const key = `circle:${centerX},${centerY},${radius},${colorHex}`;
    if (this._lastOverlayKey === key) {
      this.mesh.visible = true;
      return;
    }
    this._lastOverlayKey = key;

    const dummy = new THREE.Object3D();
    const radiusSq = radius * radius;
    let idx = 0;

    for (let y = 0; y < this.grid.height; y++) {
      for (let x = 0; x < this.grid.width; x++) {
        const dx = x - centerX;
        const dy = y - centerY;
        if (dx * dx + dy * dy <= radiusSq) {
          const tile = this.grid.getTile(x, y);
          if (!tile.isLand) continue;
          const topY = tile.roadType ? 0.286 : tile.isBeach ? 0.232 : 0.262;
          dummy.position.set(x + 0.5, topY, y + 0.5);
          dummy.updateMatrix();
          this.mesh.setMatrixAt(idx++, dummy.matrix);
        }
      }
    }

    this.mesh.count = idx;
    this.mesh.instanceMatrix.needsUpdate = true;
    this.mesh.visible = true;
  }

  updateTiles(tiles, colorHex = 0x38bdf8) {
    if (!Array.isArray(tiles) || tiles.length === 0) {
      this.mesh.visible = false;
      this._lastOverlayKey = "";
      return;
    }

    this.material.color.setHex(colorHex);

    const key = `tiles:${colorHex}:${tiles.map((t) => `${t.x},${t.y}`).join(";")}`;
    if (this._lastOverlayKey === key) {
      this.mesh.visible = true;
      return;
    }
    this._lastOverlayKey = key;

    const dummy = new THREE.Object3D();
    let idx = 0;

    for (const pt of tiles) {
      const tile = this.grid.getTile(pt.x, pt.y);
      if (!tile || !tile.isLand) continue;
      const topY = tile.roadType ? 0.286 : tile.isBeach ? 0.232 : 0.262;
      dummy.position.set(pt.x + 0.5, topY, pt.y + 0.5);
      dummy.updateMatrix();
      this.mesh.setMatrixAt(idx++, dummy.matrix);
    }

    this.mesh.count = idx;
    this.mesh.instanceMatrix.needsUpdate = true;
    this.mesh.visible = idx > 0;
  }
}
