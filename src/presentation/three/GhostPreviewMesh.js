import * as THREE from "three";
import { getBuildingDimensions } from "./BuildingDimensions.js";

export class GhostPreviewMesh {
  constructor() {
    this.group = new THREE.Group();
    this.geometryCache = new Map();

    this.validMaterial = new THREE.MeshBasicMaterial({
      color: 0x2ecc71,
      transparent: true,
      opacity: 0.55,
      depthWrite: false,
    });

    this.invalidMaterial = new THREE.MeshBasicMaterial({
      color: 0xe74c3c,
      transparent: true,
      opacity: 0.55,
      depthWrite: false,
    });

    this.mesh = new THREE.Mesh(
      new THREE.BoxGeometry(1, 1, 1),
      this.validMaterial,
    );
    this.mesh.visible = false;
    this.group.add(this.mesh);
  }

  _getGeometry(type) {
    if (!this.geometryCache.has(type)) {
      const { w, h, d } = getBuildingDimensions(type);
      this.geometryCache.set(type, new THREE.BoxGeometry(w, h, d));
    }
    return this.geometryCache.get(type);
  }

  sync(ghost) {
    if (!ghost) {
      this.mesh.visible = false;
      return;
    }

    const { h } = getBuildingDimensions(ghost.type);
    this.mesh.geometry = this._getGeometry(ghost.type);
    this.mesh.material = ghost.canBuild
      ? this.validMaterial
      : this.invalidMaterial;

    this.mesh.position.set(ghost.worldPos.x, h / 2 + 0.01, ghost.worldPos.z);
    this.mesh.visible = true;
  }
}
