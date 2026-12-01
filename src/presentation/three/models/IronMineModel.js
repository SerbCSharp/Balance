import * as THREE from "three";
import { MATS, ModelPrimitives } from "./ModelPrimitives.js";

export class IronMineModel {
  static create() {
    const group = new THREE.Group();
    const rockGeo = ModelPrimitives.getCachedGeometry(
      "rock_0.75",
      () => new THREE.DodecahedronGeometry(0.75, 0),
    );
    const rock = new THREE.Mesh(rockGeo, MATS.ore);
    rock.position.set(-0.15, 0.55, -0.2);
    rock.castShadow = true;
    group.add(rock);

    group.add(
      ModelPrimitives.box(0.58, 0.56, 0.52, MATS.darkWood, 0.25, 0.28, 0.25),
    );
    group.add(
      ModelPrimitives.box(0.42, 0.38, 0.08, MATS.roofSlate, 0.25, 0.22, 0.52),
    );
    group.add(
      ModelPrimitives.box(0.34, 0.24, 0.42, MATS.ore, -0.45, 0.16, 0.48),
    );

    return { mesh: group, height: 1.35, animate: null };
  }
}
