import * as THREE from "three";
import { MATS, ModelPrimitives } from "./ModelPrimitives.js";
import { SmokeEffect } from "../SmokeEffect.js";

export class BrickworksModel {
  static create(tier = 1) {
    if (tier >= 3) return this._createTier3();
    return tier >= 2 ? this._createTier2() : this._createTier1();
  }

  static _createTier1() {
    const group = new THREE.Group();
    group.add(ModelPrimitives.box(1.6, 0.12, 1.4, MATS.stone, 0, 0.06, 0));
    group.add(
      ModelPrimitives.box(1.25, 0.68, 0.95, MATS.brick, -0.1, 0.46, -0.1),
    );
    group.add(
      ModelPrimitives.createPitchedRoof(
        1.28,
        0.98,
        0.4,
        MATS.roofSlate,
        0.78,
        -0.1,
        -0.1,
      ),
    );

    const stack = new THREE.Mesh(
      ModelPrimitives.cylGeo(0.14, 0.2, 1.45, 10),
      MATS.brick,
    );
    stack.position.set(0.55, 0.82, -0.25);
    stack.castShadow = true;
    group.add(stack);

    group.add(
      ModelPrimitives.box(0.38, 0.28, 0.28, MATS.brick, -0.35, 0.26, 0.55),
    );
    group.add(
      ModelPrimitives.box(0.38, 0.24, 0.28, MATS.brick, 0.12, 0.24, 0.55),
    );

    const smoke = new SmokeEffect(
      group,
      new THREE.Vector3(0.55, 1.58, -0.25),
      2.0,
    );

    return {
      mesh: group,
      height: 1.6,
      animate: (dt, isWorking) => smoke.update(dt, isWorking),
    };
  }

  static _createTier2() {
    const group = new THREE.Group();
    group.add(ModelPrimitives.box(1.88, 0.14, 1.72, MATS.stone, 0, 0.07, 0));

    const kiln = new THREE.Mesh(
      ModelPrimitives.cylGeo(0.68, 0.76, 0.65, 12),
      MATS.brick,
    );
    kiln.position.set(-0.18, 0.46, -0.15);
    kiln.castShadow = true;
    group.add(kiln);

    group.add(
      ModelPrimitives.box(1.45, 0.35, 1.15, MATS.warmStone, -0.18, 0.92, -0.15),
    );
    group.add(
      ModelPrimitives.createPitchedRoof(
        1.48,
        1.18,
        0.42,
        MATS.roofTile,
        1.09,
        -0.18,
        -0.15,
      ),
    );

    const stack = new THREE.Mesh(
      ModelPrimitives.cylGeo(0.16, 0.24, 1.95, 12),
      MATS.brick,
    );
    stack.position.set(0.66, 1.05, -0.35);
    stack.castShadow = true;
    group.add(stack);

    for (const px of [-0.55, -0.05, 0.45]) {
      group.add(
        ModelPrimitives.box(0.36, 0.28, 0.28, MATS.brick, px, 0.28, 0.65),
      );
    }

    const smoke = new SmokeEffect(
      group,
      new THREE.Vector3(0.66, 2.08, -0.35),
      2.4,
    );

    return {
      mesh: group,
      height: 2.1,
      animate: (dt, isWorking) => smoke.update(dt, isWorking),
    };
  }

  static _createTier3() {
    const group = new THREE.Group();
    group.add(ModelPrimitives.box(1.94, 0.16, 1.82, MATS.stone, 0, 0.08, 0));

    // Туннельная печь непрерывного цикла XX века
    group.add(
      ModelPrimitives.box(1.72, 1.15, 1.38, MATS.brick, 0, 0.74, -0.08),
    );
    group.add(
      ModelPrimitives.box(1.78, 0.1, 1.44, MATS.ironDark, 0, 1.35, -0.08),
    );

    // Вентиляционные шахты и остекление
    for (const vx of [-0.45, 0, 0.45]) {
      group.add(
        ModelPrimitives.box(0.24, 0.32, 0.24, MATS.ironBright, vx, 1.54, -0.15),
      );
    }
    group.add(
      ModelPrimitives.box(1.42, 0.28, 0.04, MATS.windowWarm, 0, 0.92, 0.62),
    );

    const stack = new THREE.Mesh(
      ModelPrimitives.cylGeo(0.15, 0.2, 2.1, 12),
      MATS.warmStone,
    );
    stack.position.set(0.72, 1.12, -0.52);
    stack.castShadow = true;
    group.add(stack);

    const smoke = new SmokeEffect(
      group,
      new THREE.Vector3(0.72, 2.22, -0.52),
      1.8,
    );

    return {
      mesh: group,
      height: 2.3,
      animate: (dt, isWorking) => smoke.update(dt, isWorking),
    };
  }
}
