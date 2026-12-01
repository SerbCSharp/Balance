import * as THREE from "three";
import { MATS, ModelPrimitives } from "./ModelPrimitives.js";

export class RoadModel {
  static create() {
    const group = new THREE.Group();
    group.add(
      ModelPrimitives.box(1.96, 0.05, 1.96, MATS.roadEdge, 0, 0.025, 0, false),
    );
    group.add(
      ModelPrimitives.box(1.78, 0.07, 1.78, MATS.road, 0, 0.035, 0, false),
    );
    return { mesh: group, height: 0.1, animate: null };
  }
}
