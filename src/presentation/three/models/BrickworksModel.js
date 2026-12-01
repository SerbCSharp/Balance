import * as THREE from "three";
import { MATS, ModelPrimitives } from "./ModelPrimitives.js";
import { SmokeEffect } from "../SmokeEffect.js";

export class BrickworksModel {
  static create() {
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
}
