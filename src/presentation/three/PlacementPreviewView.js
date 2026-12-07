import * as THREE from "three";
import { BuildingMeshFactory } from "./BuildingMeshFactory.js";

export class PlacementPreviewView {
  constructor(scene, worldGrid, roadBuilder) {
    this.scene = scene;
    this.grid = worldGrid;
    this.roadBuilder = roadBuilder;

    this.#buildHoverCursor();
    this.#buildRadiusOverlay();
  }

  #buildHoverCursor() {
    const hoverGeo = new THREE.PlaneGeometry(0.96, 0.96);
    hoverGeo.rotateX(-Math.PI / 2);
    this.hoverMat = new THREE.MeshBasicMaterial({
      color: 0xfef08a,
      transparent: true,
      opacity: 0.35,
      depthWrite: false,
    });
    this.hoverMesh = new THREE.Mesh(hoverGeo, this.hoverMat);
    this.hoverMesh.position.y = 0.26;
    this.hoverMesh.visible = false;
    this.scene.add(this.hoverMesh);

    this.ghostGroup = new THREE.Group();
    this.ghostGroup.visible = false;
    this.scene.add(this.ghostGroup);
    this._ghostCacheKey = "";
  }

  #buildRadiusOverlay() {
    const maxTiles = this.grid.width * this.grid.height;
    const tileGeo = new THREE.PlaneGeometry(0.92, 0.92);
    tileGeo.rotateX(-Math.PI / 2);
    this.radiusOverlayMat = new THREE.MeshBasicMaterial({
      color: 0x38bdf8,
      transparent: true,
      opacity: 0.32,
      depthWrite: false,
    });

    this.radiusOverlay = new THREE.InstancedMesh(
      tileGeo,
      this.radiusOverlayMat,
      maxTiles,
    );
    this.radiusOverlay.count = 0;
    this.radiusOverlay.visible = false;
    this.radiusOverlay.frustumCulled = false;
    this.scene.add(this.radiusOverlay);
    this._lastOverlayKey = "";
  }

  updateHover(
    x,
    y,
    selectedTool = { mode: "NONE", id: null },
    canAfford = true,
  ) {
    if (x === null || y === null || !this.grid.isInside(x, y)) {
      this.hoverMesh.visible = false;
      this.ghostGroup.visible = false;
      return;
    }

    const tile = this.grid.getTile(x, y);
    const groundY = tile.isBeach ? 0.22 : 0.25;
    const isTileFree = tile.isLand && !tile.buildingId && !tile.roadType;

    if (!selectedTool || selectedTool.mode === "NONE" || !selectedTool.id) {
      this.ghostGroup.visible = false;
      this.hoverMesh.visible = true;
      this.hoverMesh.position.set(x + 0.5, groundY + 0.008, y + 0.5);
      this.hoverMat.color.setHex(0xffffff);
      this.hoverMat.opacity = 0.22;
      return;
    }

    const isValid = isTileFree && canAfford;

    this.hoverMesh.visible = true;
    this.hoverMesh.position.set(x + 0.5, groundY + 0.006, y + 0.5);
    this.hoverMat.color.setHex(isValid ? 0x4ade80 : 0xef4444);
    this.hoverMat.opacity = 0.38;

    this.#syncGhostMesh(x, y, selectedTool, isValid);
    this.ghostGroup.position.set(x + 0.5, groundY, y + 0.5);
    this.ghostGroup.visible = true;
  }

  #syncGhostMesh(x, y, selectedTool, isValid) {
    let cacheKey = `${selectedTool.mode}:${selectedTool.id}:${isValid ? 1 : 0}`;
    const neighbors = this.#getRoadNeighbors(x, y);

    if (selectedTool.mode === "BUILDING") {
      const seed = x * 7 + y * 13;
      const variant = selectedTool.id === "peasant_house" ? seed % 3 : 0;
      cacheKey += `:v${variant}`;
    } else if (selectedTool.mode === "ROAD") {
      const { hasN, hasS, hasW, hasE } = neighbors;
      cacheKey += `:${hasN ? 1 : 0}${hasS ? 1 : 0}${hasW ? 1 : 0}${hasE ? 1 : 0}`;
    }

    if (this._ghostCacheKey === cacheKey) return;
    this._ghostCacheKey = cacheKey;

    while (this.ghostGroup.children.length > 0) {
      const child = this.ghostGroup.children[0];
      this.ghostGroup.remove(child);
      child.traverse((c) => {
        if (c.geometry) c.geometry.dispose();
        if (c.material) c.material.dispose();
      });
    }

    let previewObj = null;

    if (selectedTool.mode === "BUILDING") {
      const seed = x * 7 + y * 13;
      previewObj = BuildingMeshFactory.create(selectedTool.id, seed).group;
      previewObj.userData = {};
    } else if (selectedTool.mode === "ROAD") {
      const roadMesh = this.roadBuilder.createSegment(
        selectedTool.id,
        neighbors,
      );
      roadMesh.position.set(0, 0.015, 0);
      previewObj = roadMesh;
    }

    if (!previewObj) return;

    previewObj.traverse((child) => {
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

    this.ghostGroup.add(previewObj);
  }

  #getRoadNeighbors(x, y) {
    return {
      hasN: Boolean(this.grid.getTile(x, y - 1)?.roadType),
      hasS: Boolean(this.grid.getTile(x, y + 1)?.roadType),
      hasW: Boolean(this.grid.getTile(x - 1, y)?.roadType),
      hasE: Boolean(this.grid.getTile(x + 1, y)?.roadType),
    };
  }

  updateServiceRadius(centerX, centerY, radius, colorHex = 0x38bdf8) {
    if (
      centerX === null ||
      centerY === null ||
      !radius ||
      !this.grid.isInside(centerX, centerY)
    ) {
      this.radiusOverlay.visible = false;
      this._lastOverlayKey = "";
      return;
    }

    this.radiusOverlayMat.color.setHex(colorHex);

    const key = `${centerX},${centerY},${radius},${colorHex}`;
    if (this._lastOverlayKey === key) {
      this.radiusOverlay.visible = true;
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
          const topY = tile.isBeach ? 0.228 : 0.258;
          dummy.position.set(x + 0.5, topY, y + 0.5);
          dummy.updateMatrix();
          this.radiusOverlay.setMatrixAt(idx++, dummy.matrix);
        }
      }
    }

    this.radiusOverlay.count = idx;
    this.radiusOverlay.instanceMatrix.needsUpdate = true;
    this.radiusOverlay.visible = true;
  }
}
