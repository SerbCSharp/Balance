import * as THREE from "three";

export class ServiceRadiusOverlay {
  constructor(scene, worldGrid) {
    this.scene = scene;
    this.grid = worldGrid;
    this._lastOverlayKey = "";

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
