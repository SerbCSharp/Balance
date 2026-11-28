import * as THREE from "three";
import { getBuildingDimensions } from "./BuildingDimensions.js";

export class BuildingsMesh {
  constructor() {
    this.group = new THREE.Group();
    this.meshes = new Map();
    this.alertGeo = new THREE.SphereGeometry(0.18, 10, 8);
    this.alertMat = new THREE.MeshBasicMaterial({ color: 0xff1744 });
  }

  sync(buildings) {
    const activeIds = new Set(buildings.map((b) => b.id));
    for (const [id, entry] of this.meshes.entries()) {
      if (!activeIds.has(id)) {
        this.group.remove(entry.root);
        this.meshes.delete(id);
      }
    }

    buildings.forEach((b) => {
      let entry = this.meshes.get(b.id);
      if (!entry) {
        entry = this._createBuildingMesh(b);
        this.meshes.set(b.id, entry);
        this.group.add(entry.root);
      }

      if (entry.alert) {
        entry.alert.visible = b.hasProblem;
      }
    });

    return this.group;
  }

  _createBuildingMesh(b) {
    const { w, h, d } = getBuildingDimensions(b.type);

    const root = new THREE.Group();
    const mesh = new THREE.Mesh(
      new THREE.BoxGeometry(w, h, d),
      new THREE.MeshStandardMaterial({ color: b.color, roughness: 0.55 }),
    );
    mesh.position.set(b.worldPos.x, h / 2, b.worldPos.z);
    mesh.castShadow = b.type !== "ROAD";
    mesh.receiveShadow = true;
    root.add(mesh);

    let alert = null;
    if (b.type !== "ROAD" && b.type !== "MARKET") {
      alert = new THREE.Mesh(this.alertGeo, this.alertMat);
      alert.position.set(b.worldPos.x, h + 0.35, b.worldPos.z);
      alert.visible = b.hasProblem;
      root.add(alert);
    }

    return { root, alert };
  }
}
