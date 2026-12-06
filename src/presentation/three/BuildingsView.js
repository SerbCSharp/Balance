import * as THREE from "three";

const BUILDING_COLORS = {
  warehouse: 0xd97706, // Оранжевый (склад)
  market: 0xec4899, // Розовый (рынок)
  peasant_house: 0x3b82f6, // Синий (жилье)
  lumberjack: 0x15803d,
  saw_pit: 0x65a30d,
  quarry: 0x64748b,
  grain_farm: 0xeab308,
  water_mill: 0x0ea5e9,
  bakery: 0xf97316,
  clay_pit: 0xb45309,
  brick_kiln: 0xdc2626,
  charcoal_burners: 0x27272a,
  iron_mine: 0x475569,
  bloomery: 0x991b1b,
  blacksmith: 0x1e293b,
  sheep_farm: 0xf8fafc,
  parchment_maker: 0xfde68a,
  monastery_scriptorium: 0x8b5cf6,
};

export class BuildingsView {
  constructor(scene) {
    this.scene = scene;
    this.meshes = new Map();
  }

  sync(buildings) {
    const activeIds = new Set();

    for (const b of buildings) {
      activeIds.add(b.id);

      let group = this.meshes.get(b.id);
      if (!group) {
        group = this.#createBuildingMesh(b);
        this.scene.add(group);
        this.meshes.set(b.id, group);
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

    // Удаляем со сцены все здания, которых больше нет в GameState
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
    const group = new THREE.Group();
    group.position.set(building.x + 0.5, 0, building.y + 0.5);

    const color = BUILDING_COLORS[building.type] || 0xcbd5e1;
    const height = building.config.isStorage
      ? 1.1
      : building.config.isMarket
        ? 0.5
        : 0.8;

    const bodyGeo = new THREE.BoxGeometry(0.78, height, 0.78);
    const bodyMat = new THREE.MeshStandardMaterial({ color });
    const body = new THREE.Mesh(bodyGeo, bodyMat);
    body.position.y = height / 2;
    body.castShadow = true;
    body.receiveShadow = true;
    group.add(body);

    const dotGeo = new THREE.SphereGeometry(0.12, 8, 8);
    const dotMat = new THREE.MeshBasicMaterial({ color: 0x94a3b8 });
    const dot = new THREE.Mesh(dotGeo, dotMat);
    dot.position.y = height + 0.25;
    group.add(dot);
    group.userData.statusDot = dot;

    return group;
  }
}
