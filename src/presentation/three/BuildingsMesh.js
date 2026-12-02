import * as THREE from "three";
import { BuildingModelFactory } from "./BuildingModelFactory.js";

const NO_ALERT_TYPES = new Set(["ROAD", "WAREHOUSE", "MARKET"]);

export class BuildingsMesh {
  constructor() {
    this.group = new THREE.Group();
    this.meshes = new Map();
    this.alertGeo = new THREE.SphereGeometry(0.18, 10, 8);
    this.alertGeo.userData.sharedGeometry = true;
    this.alertMat = new THREE.MeshBasicMaterial({ color: 0xff1744 });
  }

  _disposeEntry(entry) {
    this.group.remove(entry.root);
    entry.root.traverse((obj) => {
      if (!obj.isMesh) return;
      if (obj.geometry && !obj.geometry.userData?.sharedGeometry) {
        obj.geometry.dispose();
      }
    });
  }

  sync(buildings) {
    const activeIds = new Set(buildings.map((b) => b.id));
    for (const [id, entry] of this.meshes.entries()) {
      if (!activeIds.has(id)) {
        this._disposeEntry(entry);
        this.meshes.delete(id);
      }
    }

    for (const b of buildings) {
      let entry = this.meshes.get(b.id);
      if (entry && entry.tier !== b.tier) {
        this._disposeEntry(entry);
        entry = null;
      }
      if (!entry) {
        entry = this._createEntry(b);
        this.meshes.set(b.id, entry);
        this.group.add(entry.root);
      }

      entry.isWorking = !b.hasProblem;
      if (entry.alert) {
        entry.alert.visible = b.hasProblem;
      }
    }

    return this.group;
  }

  update(dt) {
    for (const entry of this.meshes.values()) {
      entry.animate?.(dt, entry.isWorking);
    }
  }

  _createEntry(b) {
    const { mesh, height, animate } = BuildingModelFactory.create(
      b.type,
      b.tier,
    );

    const root = new THREE.Group();
    root.position.set(b.worldPos.x, 0, b.worldPos.z);
    root.add(mesh);

    let alert = null;
    if (!NO_ALERT_TYPES.has(b.type)) {
      alert = new THREE.Mesh(this.alertGeo, this.alertMat);
      alert.position.set(0, height + 0.35, 0);
      alert.visible = b.hasProblem;
      root.add(alert);
    }

    return {
      root,
      alert,
      animate,
      tier: b.tier,
      isWorking: !b.hasProblem,
    };
  }
}
