import * as THREE from "three";
import { MATS, ModelPrimitives } from "./ModelPrimitives.js";
import { SmokeEffect } from "../SmokeEffect.js";

export class WeavingMillModel {
  static create(tier = 1) {
    return tier >= 3 ? this._createTier3() : this._createTier1();
  }

  static _createTier1() {
    const group = new THREE.Group();
    group.add(ModelPrimitives.box(1.86, 0.14, 1.66, MATS.stone, 0, 0.07, 0));

    // Длинный кирпичный корпус мануфактуры XIX века
    group.add(
      ModelPrimitives.box(1.54, 0.92, 1.15, MATS.brick, -0.08, 0.6, -0.08),
    );
    group.add(
      ModelPrimitives.createPitchedRoof(
        1.58,
        1.18,
        0.44,
        MATS.roofSlate,
        1.06,
        -0.08,
        -0.08,
      ),
    );

    // Ряд фабричных окон
    for (const wx of [-0.52, -0.1, 0.32]) {
      group.add(
        ModelPrimitives.box(0.24, 0.28, 0.04, MATS.windowWarm, wx, 0.66, 0.5),
      );
    }

    // Паровая труба
    const stack = new THREE.Mesh(
      ModelPrimitives.cylGeo(0.14, 0.2, 1.78, 10),
      MATS.brick,
    );
    stack.position.set(0.68, 0.98, -0.35);
    stack.castShadow = true;
    group.add(stack);

    // Тюки готовой ткани на рампе
    group.add(
      ModelPrimitives.box(0.36, 0.24, 0.28, MATS.clothes, -0.45, 0.26, 0.64),
    );
    group.add(
      ModelPrimitives.box(0.36, 0.24, 0.28, MATS.goldTent, 0.02, 0.26, 0.64),
    );

    const smoke = new SmokeEffect(
      group,
      new THREE.Vector3(0.68, 1.92, -0.35),
      2.1,
    );

    return {
      mesh: group,
      height: 1.95,
      animate: (dt, isWorking) => smoke.update(dt, isWorking),
    };
  }

  static _createTier3() {
    const group = new THREE.Group();
    group.add(ModelPrimitives.box(1.94, 0.16, 1.78, MATS.stone, 0, 0.08, 0));

    // Современная швейно-текстильная фабрика XX века
    group.add(
      ModelPrimitives.box(1.72, 1.28, 1.42, MATS.plaster, 0, 0.8, -0.05),
    );
    group.add(
      ModelPrimitives.box(1.78, 0.08, 1.48, MATS.spireTeal, 0, 1.48, -0.05),
    );
    group.add(
      ModelPrimitives.box(1.48, 0.36, 0.04, MATS.windowWarm, 0, 0.92, 0.67),
    );

    return { mesh: group, height: 1.9, animate: null };
  }
}
