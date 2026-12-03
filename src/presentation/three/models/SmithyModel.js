import * as THREE from "three";
import { MATS, ModelPrimitives } from "./ModelPrimitives.js";
import { SmokeEffect } from "../SmokeEffect.js";

export class SmithyModel {
  static create(tier = 1) {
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

    // Сталелитейный цех из кирпича и металла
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

    // Бессемеровский конвертер (грушевидный стальной сосуд)
    const converter = new THREE.Mesh(
      ModelPrimitives.cylGeo(0.24, 0.34, 0.75, 10),
      MATS.ironBright,
    );
    converter.position.set(0.62, 0.58, 0.15);
    converter.rotation.z = -0.22;
    converter.castShadow = true;
    group.add(converter);

    // Две высокие заводские трубы
    for (const tz of [-0.42, 0.25]) {
      const stack = new THREE.Mesh(
        ModelPrimitives.cylGeo(0.14, 0.2, 1.85, 10),
        MATS.brick,
      );
      stack.position.set(0.65, 1.02, tz);
      stack.castShadow = true;
      group.add(stack);
    }

    // Штабель стальных слитков на площадке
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
}
