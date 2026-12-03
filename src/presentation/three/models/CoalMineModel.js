import * as THREE from "three";
import { MATS, ModelPrimitives } from "./ModelPrimitives.js";
import { SmokeEffect } from "../SmokeEffect.js";

export class CoalMineModel {
  static create() {
    const group = new THREE.Group();
    group.add(ModelPrimitives.box(1.86, 0.12, 1.86, MATS.stone, 0, 0.06, 0));

    // Паровая насосная будка
    group.add(
      ModelPrimitives.box(0.82, 0.68, 0.75, MATS.brick, -0.4, 0.46, -0.35),
    );
    group.add(
      ModelPrimitives.createPitchedRoof(
        0.86,
        0.78,
        0.34,
        MATS.roofSlate,
        0.8,
        -0.4,
        -0.35,
      ),
    );

    // Шахтный копёр со шкивом
    group.add(
      ModelPrimitives.box(0.54, 1.45, 0.54, MATS.ironDark, 0.36, 0.82, -0.22),
    );
    const wheel = new THREE.Group();
    wheel.position.set(0.36, 1.54, 0.07);
    const rimGeo = ModelPrimitives.getCachedGeometry(
      "torus_0.28_0.04",
      () => new THREE.TorusGeometry(0.28, 0.04, 8, 16),
    );
    wheel.add(new THREE.Mesh(rimGeo, MATS.brass));
    wheel.add(ModelPrimitives.box(0.05, 0.54, 0.04, MATS.ironBright, 0, 0, 0));
    wheel.add(ModelPrimitives.box(0.54, 0.05, 0.04, MATS.ironBright, 0, 0, 0));
    group.add(wheel);

    // Дымовая труба и кучи чёрного угля
    group.add(
      ModelPrimitives.box(0.18, 1.4, 0.18, MATS.ironDark, -0.68, 0.82, -0.56),
    );
    group.add(
      ModelPrimitives.box(0.65, 0.34, 0.54, MATS.coal, 0.36, 0.28, 0.45),
    );
    group.add(
      ModelPrimitives.box(0.45, 0.24, 0.42, MATS.coal, -0.35, 0.24, 0.48),
    );

    const smoke = new SmokeEffect(
      group,
      new THREE.Vector3(-0.68, 1.58, -0.56),
      1.7,
    );

    return {
      mesh: group,
      height: 1.85,
      animate: (dt, isWorking) => {
        if (isWorking) {
          wheel.rotation.z -= dt * 2.8;
        }
        smoke.update(dt, isWorking);
      },
    };
  }
}
