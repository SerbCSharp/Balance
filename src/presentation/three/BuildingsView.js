import * as THREE from "three";
import { BuildingMeshFactory } from "./BuildingMeshFactory.js";

export class BuildingsView {
  constructor(scene, worldGrid) {
    this.scene = scene;
    this.grid = worldGrid;
    this.meshes = new Map();
    this.statusDotGeo = new THREE.SphereGeometry(0.09, 8, 8);
    this._waveTime = 0;
  }

  sync(buildings, dt = 0.016, { useCarrack = false } = {}) {
    this._waveTime += dt;
    const activeIds = new Set();

    for (const b of buildings) {
      activeIds.add(b.id);

      let group = this.meshes.get(b.id);
      if (!group) {
        group = this.#createBuildingMesh(b);
        this.scene.add(group);
        this.meshes.set(b.id, group);
      }

      if (group.userData.rotor && b.status === "WORKING") {
        const axis = group.userData.rotorAxis || "z";
        group.userData.rotor.rotation[axis] +=
          dt * 1.8 * Math.max(0.3, b.efficiency);
      }

      if (group.userData.shipGroup) {
        const ship = group.userData.shipGroup;
        ship.visible = Boolean(b.shipPresent);
        if (group.userData.cogGroup && group.userData.carrackGroup) {
          group.userData.cogGroup.visible = !useCarrack;
          group.userData.carrackGroup.visible = useCarrack;
        }
        if (ship.visible) {
          ship.position.y = -0.18 + Math.sin(this._waveTime * 2.0) * 0.012;
          ship.rotation.z = Math.sin(this._waveTime * 1.6) * 0.028;
          ship.rotation.x = Math.cos(this._waveTime * 1.4) * 0.018;
        }
      }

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

        const statusDot = group.userData.statusDot;
        if (statusDot?.material) {
          statusDot.material.dispose();
        }

        group.traverse((child) => {
          if (child.geometry && child.geometry !== this.statusDotGeo) {
            child.geometry.dispose();
          }
        });

        this.meshes.delete(id);
      }
    }
  }

  #createBuildingMesh(building) {
    const tile = this.grid.getTile(building.x, building.y);
    const groundY = tile && tile.isBeach ? 0.22 : 0.25;

    const seed = building.x * 7 + building.y * 13;
    const { group, topHeight } = BuildingMeshFactory.create(
      building.type,
      seed,
    );
    group.position.set(building.x + 0.5, groundY, building.y + 0.5);
    group.rotation.y = -(building.rotation ?? 0) * (Math.PI / 2);
    group.userData.tileCoords = { x: building.x, y: building.y };

    const dot = new THREE.Mesh(
      this.statusDotGeo,
      new THREE.MeshBasicMaterial({ color: 0x94a3b8 }),
    );
    dot.position.y = topHeight + 0.16;
    group.add(dot);
    group.userData.statusDot = dot;

    return group;
  }
}
