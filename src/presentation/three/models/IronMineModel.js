import * as THREE from "three";
import { MATS, ModelPrimitives } from "./ModelPrimitives.js";
import { SmokeEffect } from "../SmokeEffect.js";

export class IronMineModel {
  static create(tier = 1) {
    return tier >= 2 ? this._createTier2() : this._createTier1();
  }

  static _createTier1() {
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

  static _createTier2() {
    const group = new THREE.Group();
    group.add(ModelPrimitives.box(1.85, 0.12, 1.85, MATS.stone, 0, 0.06, 0));

    // Паровая насосная и подъёмная станция (копёр)
    group.add(
      ModelPrimitives.box(0.85, 0.72, 0.78, MATS.brick, -0.38, 0.48, -0.35),
    );
    group.add(
      ModelPrimitives.createPitchedRoof(
        0.88,
        0.82,
        0.34,
        MATS.roofSlate,
        0.84,
        -0.38,
        -0.35,
      ),
    );

    // Шахтная вышка (копёр) со шкивом
    group.add(
      ModelPrimitives.box(0.52, 1.48, 0.52, MATS.ironDark, 0.35, 0.84, -0.25),
    );
    const wheel = new THREE.Group();
    wheel.position.set(0.35, 1.56, 0.04);
    const rimGeo = ModelPrimitives.getCachedGeometry(
      "torus_0.28_0.04",
      () => new THREE.TorusGeometry(0.28, 0.04, 8, 16),
    );
    wheel.add(new THREE.Mesh(rimGeo, MATS.brass));
    wheel.add(ModelPrimitives.box(0.05, 0.54, 0.04, MATS.ironBright, 0, 0, 0));
    wheel.add(ModelPrimitives.box(0.54, 0.05, 0.04, MATS.ironBright, 0, 0, 0));
    group.add(wheel);

    // Дымовая труба паровой машины и отвал руды
    group.add(
      ModelPrimitives.box(0.18, 1.45, 0.18, MATS.ironDark, -0.68, 0.84, -0.58),
    );
    group.add(
      ModelPrimitives.box(0.62, 0.32, 0.52, MATS.ore, 0.38, 0.28, 0.45),
    );

    const smoke = new SmokeEffect(
      group,
      new THREE.Vector3(-0.68, 1.62, -0.58),
      1.6,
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
