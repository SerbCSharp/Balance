import * as THREE from "three";
import { MATS, ModelPrimitives } from "./ModelPrimitives.js";
import { SmokeEffect } from "../SmokeEffect.js";

export class SmithyModel {
  static create(tier = 1) {
    if (tier >= 3) return this._createTier3();
    return tier >= 2 ? this._createTier2() : this._createTier1();
  }

  static _createTier1() {
    const group = new THREE.Group();
    group.add(ModelPrimitives.box(1.55, 0.12, 1.35, MATS.stone, 0, 0.06, 0));
    group.add(
      ModelPrimitives.box(1.15, 0.68, 0.95, MATS.warmStone, -0.15, 0.46, -0.1),
    );
    group.add(
      ModelPrimitives.createPitchedRoof(
        1.18,
        0.98,
        0.44,
        MATS.roofSlate,
        0.78,
        -0.15,
        -0.1,
      ),
    );

    group.add(
      ModelPrimitives.box(0.46, 1.35, 0.46, MATS.stone, 0.52, 0.72, -0.2),
    );
    group.add(
      ModelPrimitives.box(0.24, 0.26, 0.18, MATS.ironBright, 0.45, 0.25, 0.42),
    );
    group.add(
      ModelPrimitives.box(0.45, 0.2, 0.28, MATS.ironBright, -0.25, 0.22, 0.52),
    );

    const smoke = new SmokeEffect(
      group,
      new THREE.Vector3(0.52, 1.42, -0.2),
      1.8,
    );

    return {
      mesh: group,
      height: 1.45,
      animate: (dt, isWorking) => smoke.update(dt, isWorking),
    };
  }

  static _createTier2() {
    const group = new THREE.Group();
    group.add(ModelPrimitives.box(1.85, 0.14, 1.65, MATS.stone, 0, 0.07, 0));

    group.add(
      ModelPrimitives.box(1.35, 1.05, 1.15, MATS.brick, -0.15, 0.66, -0.1),
    );
    group.add(
      ModelPrimitives.createPitchedRoof(
        1.38,
        1.18,
        0.48,
        MATS.ironDark,
        1.18,
        -0.15,
        -0.1,
      ),
    );

    const converter = new THREE.Mesh(
      ModelPrimitives.cylGeo(0.24, 0.34, 0.75, 10),
      MATS.ironBright,
    );
    converter.position.set(0.62, 0.58, 0.15);
    converter.rotation.z = -0.22;
    converter.castShadow = true;
    group.add(converter);

    for (const tz of [-0.42, 0.25]) {
      const stack = new THREE.Mesh(
        ModelPrimitives.cylGeo(0.14, 0.2, 1.85, 10),
        MATS.brick,
      );
      stack.position.set(0.65, 1.02, tz);
      stack.castShadow = true;
      group.add(stack);
    }

    group.add(
      ModelPrimitives.box(0.55, 0.24, 0.32, MATS.ironBright, -0.35, 0.26, 0.62),
    );

    const smokeA = new SmokeEffect(
      group,
      new THREE.Vector3(0.65, 1.98, -0.42),
      2.2,
    );
    const smokeB = new SmokeEffect(
      group,
      new THREE.Vector3(0.65, 1.98, 0.25),
      2.0,
    );

    return {
      mesh: group,
      height: 2.05,
      animate: (dt, isWorking) => {
        smokeA.update(dt, isWorking);
        smokeB.update(dt, isWorking);
      },
    };
  }

  static _createTier3() {
    const group = new THREE.Group();
    group.add(ModelPrimitives.box(1.94, 0.16, 1.82, MATS.stone, 0, 0.08, 0));

    // Стальной каркасный корпус электрометаллургического комбината
    group.add(
      ModelPrimitives.box(1.68, 1.42, 1.45, MATS.ironDark, 0, 0.86, -0.05),
    );
    group.add(
      ModelPrimitives.box(1.74, 0.1, 1.52, MATS.ironBright, 0, 1.62, -0.05),
    );

    // Трансформаторная подстанция с медными изоляторами
    group.add(
      ModelPrimitives.box(0.45, 0.62, 0.45, MATS.brass, -0.62, 0.46, 0.65),
    );
    group.add(
      ModelPrimitives.box(1.15, 0.32, 0.04, MATS.windowWarm, 0.15, 1.05, 0.69),
    );

    // Высокая вытяжная труба с фильтрами
    const stack = new THREE.Mesh(
      ModelPrimitives.cylGeo(0.16, 0.22, 2.15, 12),
      MATS.ironBright,
    );
    stack.position.set(0.68, 1.15, -0.45);
    stack.castShadow = true;
    group.add(stack);

    const smoke = new SmokeEffect(
      group,
      new THREE.Vector3(0.68, 2.28, -0.45),
      1.6,
    );

    return {
      mesh: group,
      height: 2.35,
      animate: (dt, isWorking) => smoke.update(dt, isWorking),
    };
  }
}
