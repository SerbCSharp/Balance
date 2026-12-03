import * as THREE from "three";
import { MATS, ModelPrimitives } from "./ModelPrimitives.js";
import { SmokeEffect } from "../SmokeEffect.js";

export class ClayPitModel {
  static create(tier = 1) {
    return tier >= 2 ? this._createTier2() : this._createTier1();
  }

  static _createTier1() {
    const group = new THREE.Group();
    group.add(
      ModelPrimitives.box(1.82, 0.08, 1.82, MATS.clay, 0, 0.04, 0, false),
    );
    group.add(
      ModelPrimitives.box(0.75, 0.52, 0.65, MATS.wood, -0.42, 0.3, -0.42),
    );
    group.add(
      ModelPrimitives.box(0.85, 0.06, 0.75, MATS.roofRed, -0.42, 0.58, -0.42),
    );
    group.add(
      ModelPrimitives.box(0.55, 0.32, 0.55, MATS.clay, 0.38, 0.2, 0.32),
    );
    group.add(
      ModelPrimitives.box(0.42, 0.24, 0.42, MATS.clay, 0.42, 0.16, -0.35),
    );

    return { mesh: group, height: 0.75, animate: null };
  }

  static _createTier2() {
    const group = new THREE.Group();
    group.add(
      ModelPrimitives.box(1.88, 0.1, 1.88, MATS.clay, 0, 0.05, 0, false),
    );

    // Кирпичная машинная будка парового экскаватора
    group.add(
      ModelPrimitives.box(0.85, 0.65, 0.75, MATS.brick, -0.42, 0.42, -0.38),
    );
    group.add(
      ModelPrimitives.box(0.92, 0.08, 0.82, MATS.roofSlate, -0.42, 0.78, -0.38),
    );

    // Паровой котёл и дымовая труба
    const boiler = new THREE.Mesh(
      ModelPrimitives.cylGeo(0.18, 0.18, 0.55, 10),
      MATS.brass,
    );
    boiler.rotation.z = Math.PI / 2;
    boiler.position.set(-0.42, 0.96, -0.38);
    boiler.castShadow = true;
    group.add(boiler);

    group.add(
      ModelPrimitives.box(0.16, 1.25, 0.16, MATS.ironDark, -0.68, 0.72, -0.58),
    );

    // Стрела и ковш механического землечерпателя
    const boom = ModelPrimitives.box(
      0.1,
      0.1,
      1.1,
      MATS.ironBright,
      0.12,
      0.68,
      0.02,
    );
    boom.rotation.x = -0.45;
    boom.rotation.y = -0.35;
    group.add(boom);

    group.add(
      ModelPrimitives.box(0.32, 0.26, 0.32, MATS.ironDark, 0.42, 0.28, 0.35),
    );
    group.add(
      ModelPrimitives.box(0.55, 0.34, 0.5, MATS.clay, 0.42, 0.22, -0.35),
    );

    const smoke = new SmokeEffect(
      group,
      new THREE.Vector3(-0.68, 1.4, -0.58),
      1.5,
    );

    return {
      mesh: group,
      height: 1.45,
      animate: (dt, isWorking) => smoke.update(dt, isWorking),
    };
  }
}
