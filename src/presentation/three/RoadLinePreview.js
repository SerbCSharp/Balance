import * as THREE from "three";

export function applyGhostMaterial(obj, isValid) {
  obj.traverse((child) => {
    if (!child.isMesh) return;
    child.castShadow = false;
    child.receiveShadow = false;

    const clonedMat = child.material.clone();
    clonedMat.transparent = true;
    clonedMat.opacity = isValid ? 0.65 : 0.55;
    clonedMat.depthWrite = false;

    if (!isValid) {
      clonedMat.color.setHex(0xef4444);
      if (clonedMat.emissive) {
        clonedMat.emissive.setHex(0x991b1b);
        clonedMat.emissiveIntensity = 0.45;
      }
    }

    child.material = clonedMat;
  });
}

export class RoadLinePreview {
  constructor(scene, worldGrid, roadBuilder) {
    this.scene = scene;
    this.grid = worldGrid;
    this.roadBuilder = roadBuilder;
    this._lastLineKey = "";

    const maxTiles = this.grid.width * this.grid.height;
    const tileGeo = new THREE.PlaneGeometry(0.94, 0.94);
    tileGeo.rotateX(-Math.PI / 2);

    const tileMat = new THREE.MeshBasicMaterial({
      color: 0xffffff,
      transparent: true,
      opacity: 0.42,
      depthWrite: false,
      polygonOffset: true,
      polygonOffsetFactor: -2,
      polygonOffsetUnits: -2,
    });

    this.tilesMesh = new THREE.InstancedMesh(tileGeo, tileMat, maxTiles);
    this.tilesMesh.count = 0;
    this.tilesMesh.visible = false;
    this.tilesMesh.frustumCulled = false;

    const initColor = new THREE.Color(0x4ade80);
    for (let i = 0; i < maxTiles; i++) {
      this.tilesMesh.setColorAt(i, initColor);
    }
    if (this.tilesMesh.instanceColor) {
      this.tilesMesh.instanceColor.needsUpdate = true;
    }

    this.ghostsGroup = new THREE.Group();
    this.ghostsGroup.visible = false;

    this.scene.add(this.tilesMesh, this.ghostsGroup);
  }

  #clearGhosts() {
    while (this.ghostsGroup.children.length > 0) {
      const child = this.ghostsGroup.children[0];
      this.ghostsGroup.remove(child);
      child.traverse((c) => {
        if (c.geometry && !c.geometry.userData?.shared) c.geometry.dispose();
        if (c.material) c.material.dispose();
      });
    }
    this._lastLineKey = "";
  }

  hide() {
    this.#clearGhosts();
    this.tilesMesh.visible = false;
    this.ghostsGroup.visible = false;
  }

  dispose() {
    this.#clearGhosts();
    this.scene.remove(this.tilesMesh, this.ghostsGroup);
    this.tilesMesh.geometry.dispose();
    this.tilesMesh.material.dispose();
  }

  update(items) {
    if (!items || items.length === 0) {
      this.hide();
      return false;
    }

    const key = items
      .map((it) => `${it.x},${it.y}:${it.roadType}:${it.valid ? 1 : 0}`)
      .join("|");

    if (this._lastLineKey === key) {
      this.tilesMesh.visible = true;
      this.ghostsGroup.visible = true;
      return true;
    }

    this.#clearGhosts();
    this._lastLineKey = key;

    const previewSet = new Set(
      items.filter((it) => it.valid).map((it) => `${it.x},${it.y}`),
    );
    const hasRoadAt = (tx, ty) =>
      Boolean(this.grid.getTile(tx, ty)?.roadType) ||
      previewSet.has(`${tx},${ty}`);

    const dummy = new THREE.Object3D();
    const colorObj = new THREE.Color();

    items.forEach((item, idx) => {
      const tile = this.grid.getTile(item.x, item.y);
      const groundY = tile && tile.isBeach ? 0.22 : 0.25;

      dummy.position.set(item.x + 0.5, groundY + 0.015, item.y + 0.5);
      dummy.rotation.set(0, 0, 0);
      dummy.scale.setScalar(1);
      dummy.updateMatrix();
      this.tilesMesh.setMatrixAt(idx, dummy.matrix);

      colorObj.setHex(item.valid ? 0x4ade80 : 0xef4444);
      this.tilesMesh.setColorAt(idx, colorObj);

      const neighbors = {
        hasN: hasRoadAt(item.x, item.y - 1),
        hasS: hasRoadAt(item.x, item.y + 1),
        hasW: hasRoadAt(item.x - 1, item.y),
        hasE: hasRoadAt(item.x + 1, item.y),
      };

      const seg = this.roadBuilder.createSegment(item.roadType, neighbors);
      seg.position.set(item.x + 0.5, groundY + 0.024, item.y + 0.5);
      applyGhostMaterial(seg, item.valid);
      this.ghostsGroup.add(seg);
    });

    this.tilesMesh.count = items.length;
    this.tilesMesh.instanceMatrix.needsUpdate = true;
    if (this.tilesMesh.instanceColor) {
      this.tilesMesh.instanceColor.needsUpdate = true;
    }

    this.tilesMesh.visible = true;
    this.ghostsGroup.visible = true;
    return true;
  }
}
