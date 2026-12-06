import * as THREE from "three";
import { BuildingMeshFactory } from "./BuildingMeshFactory.js";

export class BuildingsView {
  constructor(scene, worldGrid) {
    this.scene = scene;
    this.grid = worldGrid;
    this.meshes = new Map();
    this.statusDotGeo = new THREE.SphereGeometry(0.11, 8, 8);
  }

  sync(buildings, dt = 0.016) {
    const activeIds = new Set();

    for (const b of buildings) {
      activeIds.add(b.id);

      let group = this.meshes.get(b.id);
      if (!group) {
        group = this.#createBuildingMesh(b);
        this.scene.add(group);
        this.meshes.set(b.id, group);
      }

      // Анимация вращения лопастей мельницы, когда здание работает
      if (group.userData.rotor && b.status === "WORKING") {
        group.userData.rotor.rotation.z +=
          dt * 1.8 * Math.max(0.3, b.efficiency);
      }

      // Обновляем цвет индикатора статуса над крышей
      const statusDot = group.userData.statusDot;
      if (statusDot) {
        if (b.status === "WORKING") statusDot.material.color.setHex(0x22c55e);
        else if (b.status === "NO_ROAD")
          statusDot.material.color.setHex(0xef4444);
        else if (b.status === "NO_INPUTS")
          statusDot.material.color.setHex(0xf59e0b);
        else statusDot.material.color.setHex(0x94a3b8);
      }
    }

    for (const [id, group] of Array.from(this.meshes.entries())) {
      if (!activeIds.has(id)) {
        this.scene.remove(group);
        group.traverse((child) => {
          if (child.geometry) child.geometry.dispose();
          if (child.material) child.material.dispose();
        });
        this.meshes.delete(id);
      }
    }
  }

  #createBuildingMesh(building) {
    const tile = this.grid.getTile(building.x, building.y);
    const groundY = tile && tile.isBeach ? 0.22 : 0.25;

    const { group, topHeight } = BuildingMeshFactory.create(building.type);
    group.position.set(building.x + 0.5, groundY, building.y + 0.5);
    group.userData.tileCoords = { x: building.x, y: building.y };

    // Шарик статуса над коньком крыши
    const dot = new THREE.Mesh(
      this.statusDotGeo,
      new THREE.MeshBasicMaterial({ color: 0x94a3b8 }),
    );
    dot.position.y = topHeight + 0.18;
    group.add(dot);
    group.userData.statusDot = dot;

    return group;
  }
}
