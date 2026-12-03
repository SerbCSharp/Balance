import * as THREE from "three";
import { MATS, ModelPrimitives } from "./ModelPrimitives.js";
import { SmokeEffect } from "../SmokeEffect.js";

export class MillModel {
  static create(tier = 1) {
    if (tier >= 3) return this._createTier3();
    return tier >= 2 ? this._createTier2() : this._createTier1();
  }

  static _createTier1() {
    const group = new THREE.Group();
    group.add(ModelPrimitives.box(1.2, 0.25, 1.2, MATS.stone, 0, 0.125, 0));

    const tower = new THREE.Mesh(
      ModelPrimitives.cylGeo(0.42, 0.58, 1.15, 8),
      MATS.plaster,
    );
    tower.position.set(0, 0.82, 0);
    tower.castShadow = true;
    tower.receiveShadow = true;
    group.add(tower);

    const cap = new THREE.Mesh(
      ModelPrimitives.coneGeo(0.52, 0.5, 8),
      MATS.roofRed,
    );
    cap.position.set(0, 1.64, 0);
    cap.castShadow = true;
    group.add(cap);

    const rotor = new THREE.Group();
    rotor.position.set(0, 1.25, 0.52);
    rotor.add(ModelPrimitives.box(0.16, 0.16, 0.22, MATS.darkWood, 0, 0, 0));

    const sailGeo = ModelPrimitives.getCachedGeometry(
      "plane_0.24_0.56",
      () => new THREE.PlaneGeometry(0.24, 0.56),
    );
    for (let i = 0; i < 4; i++) {
      const blade = new THREE.Group();
      blade.rotation.z = (i * Math.PI) / 2;
      const beam = ModelPrimitives.box(
        0.06,
        0.82,
        0.06,
        MATS.darkWood,
        0,
        0.42,
        0.04,
      );
      const sail = new THREE.Mesh(sailGeo, MATS.sail);
      sail.position.set(0.12, 0.52, 0.05);
      blade.add(beam, sail);
      rotor.add(blade);
    }
    group.add(rotor);

    return {
      mesh: group,
      height: 1.9,
      animate: (dt, isWorking) => {
        if (isWorking) {
          rotor.rotation.z -= dt * 1.8;
        }
      },
    };
  }

  static _createTier2() {
    const group = new THREE.Group();
    group.add(ModelPrimitives.box(1.55, 0.16, 1.45, MATS.stone, 0, 0.08, 0));
    group.add(ModelPrimitives.box(1.25, 1.05, 1.15, MATS.brick, -0.1, 0.68, 0));
    group.add(
      ModelPrimitives.createPitchedRoof(
        1.28,
        1.18,
        0.48,
        MATS.roofSlate,
        1.2,
        -0.1,
        0,
      ),
    );

    const boiler = new THREE.Mesh(
      ModelPrimitives.cylGeo(0.24, 0.24, 0.7, 10),
      MATS.brass,
    );
    boiler.rotation.x = Math.PI / 2;
    boiler.position.set(0.62, 0.42, 0.1);
    boiler.castShadow = true;
    group.add(boiler);

    group.add(
      ModelPrimitives.box(0.2, 1.45, 0.2, MATS.ironDark, 0.62, 0.88, -0.25),
    );

    const wheel = new THREE.Group();
    wheel.position.set(-0.1, 0.75, 0.62);
    const rimGeo = ModelPrimitives.getCachedGeometry(
      "torus_0.42_0.05",
      () => new THREE.TorusGeometry(0.42, 0.05, 8, 16),
    );
    wheel.add(new THREE.Mesh(rimGeo, MATS.ironDark));

    for (let i = 0; i < 4; i++) {
      const spoke = ModelPrimitives.box(0.06, 0.82, 0.05, MATS.brass, 0, 0, 0);
      spoke.rotation.z = (i * Math.PI) / 4;
      wheel.add(spoke);
    }
    group.add(wheel);

    const smoke = new SmokeEffect(
      group,
      new THREE.Vector3(0.62, 1.65, -0.25),
      1.6,
    );

    return {
      mesh: group,
      height: 1.75,
      animate: (dt, isWorking) => {
        if (isWorking) {
          wheel.rotation.z -= dt * 3.2;
        }
        smoke.update(dt, isWorking);
      },
    };
  }

  static _createTier3() {
    const group = new THREE.Group();
    group.add(ModelPrimitives.box(1.88, 0.16, 1.75, MATS.stone, 0, 0.08, 0));

    // Многоэтажный элеваторный корпус XX века
    group.add(
      ModelPrimitives.box(1.15, 1.55, 1.25, MATS.warmStone, -0.25, 0.92, 0),
    );
    group.add(
      ModelPrimitives.box(1.22, 0.08, 1.32, MATS.ironDark, -0.25, 1.72, 0),
    );

    // Три бетонных силосных башни
    for (const sz of [-0.42, 0, 0.42]) {
      const tower = new THREE.Mesh(
        ModelPrimitives.cylGeo(0.2, 0.2, 1.85, 12),
        MATS.warmStone,
      );
      tower.position.set(0.56, 1.06, sz);
      tower.castShadow = true;
      group.add(tower);
    }
    group.add(
      ModelPrimitives.box(0.42, 0.24, 1.15, MATS.spireTeal, 0.56, 2.08, 0),
    );

    // Заводские окна
    for (const wy of [0.55, 1.05, 1.48]) {
      group.add(
        ModelPrimitives.box(0.85, 0.16, 0.04, MATS.windowWarm, -0.25, wy, 0.64),
      );
    }

    return { mesh: group, height: 2.3, animate: null };
  }
}
