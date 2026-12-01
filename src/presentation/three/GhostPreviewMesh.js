import * as THREE from "three";
import { BuildingModelFactory } from "./BuildingModelFactory.js";

const MAX_CELL_FOOTPRINT = 1.94;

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

    this.defaultGeometry = new THREE.BoxGeometry(1, 1, 1);
    this.mesh = new THREE.Mesh(this.defaultGeometry, this.validMaterial);
    this.mesh.visible = false;
    this.group.add(this.mesh);
  }

  _getEntry(type) {
    if (!this.geometryCache.has(type)) {
      const { mesh } = BuildingModelFactory.create(type, 1);
      const box = new THREE.Box3().setFromObject(mesh);
      const size = new THREE.Vector3();
      box.getSize(size);

      mesh.traverse((obj) => {
        if (obj.isMesh && obj.geometry && !obj.geometry.userData?.sharedGeometry) {
          obj.geometry.dispose();
        }
      });
      mesh.clear();

      const w = Math.min(MAX_CELL_FOOTPRINT, Math.max(0.2, size.x));
      const h = Math.max(0.08, size.y);
      const d = Math.min(MAX_CELL_FOOTPRINT, Math.max(0.2, size.z));

      this.geometryCache.set(type, {
        geometry: new THREE.BoxGeometry(w, h, d),
        height: h,
      });
    }
    return this.geometryCache.get(type);
  }

  sync(ghost) {
    if (!ghost) {
      this.mesh.visible = false;
      return;
    }

    const { geometry, height } = this._getEntry(ghost.type);
    this.mesh.geometry = geometry;
    this.mesh.material = ghost.canBuild
      ? this.validMaterial
      : this.invalidMaterial;

    this.mesh.position.set(
      ghost.worldPos.x,
      height / 2 + 0.01,
      ghost.worldPos.z,
    );
    this.mesh.visible = true;
  }

  dispose() {
    this.defaultGeometry.dispose();
    for (const entry of this.geometryCache.values()) {
      entry.geometry.dispose();
    }
    this.geometryCache.clear();
    this.validMaterial.dispose();
    this.invalidMaterial.dispose();
  }
}
