import * as THREE from "three";
import { MATS, ModelPrimitives } from "./ModelPrimitives.js";

export class ClayPitModel {
  static create() {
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
}
