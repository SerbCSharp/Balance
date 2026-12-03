import * as THREE from "three";
import { MATS, ModelPrimitives } from "./ModelPrimitives.js";

export class FarmModel {
  static create(tier = 1) {
    if (tier >= 3) return this._createTier3();
    return tier >= 2 ? this._createTier2() : this._createTier1();
  }

  static _createTier1() {
    const group = new THREE.Group();
    group.add(
      ModelPrimitives.box(1.88, 0.06, 1.88, MATS.soil, 0, 0.03, 0, false),
    );
    group.add(
      ModelPrimitives.box(0.65, 0.55, 0.65, MATS.wood, -0.52, 0.33, -0.52),
    );
    const barnRoof = new THREE.Mesh(
      ModelPrimitives.coneGeo(0.55, 0.38, 4),
      MATS.roofRed,
    );
    barnRoof.position.set(-0.52, 0.79, -0.52);
    barnRoof.rotation.y = Math.PI / 4;
    barnRoof.castShadow = true;
    group.add(barnRoof);

    const rows = [
      { x: 0.35, z: -0.45, w: 0.85, d: 0.32 },
      { x: 0.35, z: 0.05, w: 0.85, d: 0.32 },
      { x: 0.05, z: 0.55, w: 1.45, d: 0.34 },
    ];
    for (const r of rows) {
      group.add(
        ModelPrimitives.box(r.w, 0.24, r.d, MATS.wheat, r.x, 0.18, r.z),
      );
    }

    return { mesh: group, height: 1.0, animate: null };
  }

  static _createTier2() {
    const group = new THREE.Group();
    group.add(
      ModelPrimitives.box(1.92, 0.06, 1.92, MATS.soil, 0, 0.03, 0, false),
    );
    group.add(
      ModelPrimitives.box(0.85, 0.68, 0.72, MATS.brick, -0.45, 0.4, -0.48),
    );
    group.add(
      ModelPrimitives.createPitchedRoof(
        0.88,
        0.75,
        0.36,
        MATS.roofSlate,
        0.74,
        -0.45,
        -0.48,
      ),
    );

    const silo = new THREE.Mesh(
      ModelPrimitives.cylGeo(0.24, 0.24, 1.05, 10),
      MATS.warmStone,
    );
    silo.position.set(0.22, 0.58, -0.52);
    silo.castShadow = true;

    const siloCap = new THREE.Mesh(
      ModelPrimitives.coneGeo(0.26, 0.25, 10),
      MATS.roofRed,
    );
    siloCap.position.set(0.22, 1.22, -0.52);
    group.add(silo, siloCap);

    const rows = [
      { x: 0.62, z: -0.35, w: 0.42, d: 0.65 },
      { x: -0.1, z: 0.32, w: 1.55, d: 0.36 },
      { x: -0.1, z: 0.74, w: 1.55, d: 0.36 },
    ];
    for (const r of rows) {
      group.add(
        ModelPrimitives.box(r.w, 0.32, r.d, MATS.wheat, r.x, 0.22, r.z),
      );
    }

    return { mesh: group, height: 1.4, animate: null };
  }

  static _createTier3() {
    const group = new THREE.Group();
    group.add(
      ModelPrimitives.box(1.96, 0.08, 1.96, MATS.soil, 0, 0.04, 0, false),
    );

    // Стальные элеваторные башни
    for (const sx of [-0.62, -0.16]) {
      const silo = new THREE.Mesh(
        ModelPrimitives.cylGeo(0.22, 0.22, 1.35, 12),
        MATS.ironBright,
      );
      silo.position.set(sx, 0.74, -0.56);
      silo.castShadow = true;

      const cap = new THREE.Mesh(
        ModelPrimitives.coneGeo(0.24, 0.22, 12),
        MATS.spireTeal,
      );
      cap.position.set(sx, 1.52, -0.56);
      group.add(silo, cap);
    }

    // Две стеклянно-стальные теплицы
    for (const gz of [0.05, 0.58]) {
      group.add(
        ModelPrimitives.box(1.65, 0.38, 0.38, MATS.spireTeal, 0.05, 0.26, gz),
      );
      group.add(
        ModelPrimitives.box(1.68, 0.05, 0.42, MATS.ironBright, 0.05, 0.46, gz),
      );
    }

    // Склад удобрений
    group.add(
      ModelPrimitives.box(0.55, 0.56, 0.56, MATS.brick, 0.56, 0.35, -0.54),
    );

    return { mesh: group, height: 1.65, animate: null };
  }
}
