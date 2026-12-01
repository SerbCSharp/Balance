import * as THREE from "three";
import { MATS, ModelPrimitives } from "./ModelPrimitives.js";
import { SmokeEffect } from "../SmokeEffect.js";

export class SmithyModel {
  static create() {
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
}
