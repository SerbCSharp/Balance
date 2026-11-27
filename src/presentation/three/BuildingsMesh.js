import * as THREE from "three";

export class BuildingsMesh {
  constructor() {
    this.group = new THREE.Group();
    this.meshes = new Map();
  }

  sync(buildings) {
    const activeIds = new Set(buildings.map((b) => b.id));
    for (const [id, mesh] of this.meshes.entries()) {
      if (!activeIds.has(id)) {
        this.group.remove(mesh);
        this.meshes.delete(id);
      }
    }

    buildings.forEach((b) => {
      if (this.meshes.has(b.id)) return;

      const mesh = this._createBuildingMesh(b);
      this.meshes.set(b.id, mesh);
      this.group.add(mesh);
    });

    return this.group;
  }

  _createBuildingMesh(b) {
    let w = 1.4;
    let h = 0.9;
    let d = 1.4;

    if (b.type === "ROAD") {
      w = 1.95;
      h = 0.06;
      d = 1.95;
    } else if (b.type === "MARKET") {
      w = 1.75;
      h = 1.25;
      d = 1.75;
    }

    const mesh = new THREE.Mesh(
      new THREE.BoxGeometry(w, h, d),
      new THREE.MeshStandardMaterial({ color: b.color, roughness: 0.55 }),
    );
    mesh.position.set(b.worldPos.x, h / 2, b.worldPos.z);
    mesh.castShadow = b.type !== "ROAD";
    mesh.receiveShadow = true;

    return mesh;
  }
}
