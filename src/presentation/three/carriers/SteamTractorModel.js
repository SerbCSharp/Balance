import * as THREE from "three";
import {
  MATS as SHARED_MATS,
  ModelPrimitives,
} from "../models/ModelPrimitives.js";
import { SmokeEffect } from "../SmokeEffect.js";

const MATS = {
  darkWood: SHARED_MATS.darkWood,
  ironDark: SHARED_MATS.ironDark,
  ironBright: SHARED_MATS.ironBright,
  brass: SHARED_MATS.brass,
  boilerGreen: new THREE.MeshStandardMaterial({
    color: 0x1e3a2f,
    roughness: 0.45,
    metalness: 0.6,
  }),
};

export class SteamTractorModel {
  static create(defaultCargoMat) {
    const root = new THREE.Group();

    const rearWheelGeo = ModelPrimitives.getCachedGeometry(
      "tractor_rear_wheel",
      () => {
        const geo = new THREE.CylinderGeometry(0.22, 0.22, 0.08, 16);
        geo.rotateZ(Math.PI / 2);
        return geo;
      },
    );
    const frontWheelGeo = ModelPrimitives.getCachedGeometry(
      "tractor_front_wheel",
      () => {
        const geo = new THREE.CylinderGeometry(0.14, 0.14, 0.06, 14);
        geo.rotateZ(Math.PI / 2);
        return geo;
      },
    );

    // Тяжёлая стальная рама
    root.add(
      ModelPrimitives.box(0.54, 0.07, 1.38, MATS.ironDark, 0, 0.22, -0.02),
    );

    // Грузовой кузов в задней части
    const bedZ = -0.34;
    root.add(
      ModelPrimitives.box(0.56, 0.05, 0.72, MATS.darkWood, 0, 0.27, bedZ),
    );
    root.add(
      ModelPrimitives.box(0.05, 0.2, 0.72, MATS.ironDark, -0.26, 0.38, bedZ),
    );
    root.add(
      ModelPrimitives.box(0.05, 0.2, 0.72, MATS.ironDark, 0.26, 0.38, bedZ),
    );
    root.add(
      ModelPrimitives.box(
        0.56,
        0.2,
        0.05,
        MATS.ironDark,
        0,
        0.38,
        bedZ - 0.34,
      ),
    );

    // Кабина машиниста
    const cabZ = 0.14;
    root.add(
      ModelPrimitives.box(0.52, 0.38, 0.32, MATS.ironDark, 0, 0.44, cabZ),
    );
    for (const cx of [-0.22, 0.22]) {
      for (const cz of [cabZ - 0.12, cabZ + 0.12]) {
        root.add(
          ModelPrimitives.box(0.04, 0.34, 0.04, MATS.brass, cx, 0.78, cz),
        );
      }
    }
    root.add(
      ModelPrimitives.box(0.58, 0.05, 0.42, MATS.ironDark, 0, 0.96, cabZ),
    );

    // Горизонтальный паровой котёл спереди
    const boiler = new THREE.Mesh(
      ModelPrimitives.cylGeo(0.18, 0.18, 0.56, 12),
      MATS.boilerGreen,
    );
    boiler.rotation.x = Math.PI / 2;
    boiler.position.set(0, 0.46, 0.52);
    boiler.castShadow = true;
    root.add(boiler);

    // Латунный сухопарник
    const dome = new THREE.Mesh(
      ModelPrimitives.cylGeo(0.09, 0.1, 0.14, 10),
      MATS.brass,
    );
    dome.position.set(0, 0.66, 0.42);
    dome.castShadow = true;
    root.add(dome);

    // Дымовая труба
    const stack = new THREE.Mesh(
      ModelPrimitives.cylGeo(0.065, 0.05, 0.36, 10),
      MATS.ironDark,
    );
    stack.position.set(0, 0.76, 0.68);
    stack.castShadow = true;
    root.add(stack);

    // Передний бампер
    root.add(
      ModelPrimitives.box(0.54, 0.1, 0.08, MATS.ironBright, 0, 0.24, 0.8),
    );

    // Колёса
    const wheels = [];
    const addWheel = (geo, wx, wy, wz) => {
      const w = new THREE.Mesh(geo, MATS.ironBright);
      w.position.set(wx, wy, wz);
      w.castShadow = true;
      root.add(w);
      wheels.push(w);
    };

    addWheel(rearWheelGeo, -0.31, 0.22, -0.45);
    addWheel(rearWheelGeo, 0.31, 0.22, -0.45);
    addWheel(rearWheelGeo, -0.31, 0.22, 0.05);
    addWheel(rearWheelGeo, 0.31, 0.22, 0.05);
    addWheel(frontWheelGeo, -0.28, 0.14, 0.62);
    addWheel(frontWheelGeo, 0.28, 0.14, 0.62);

    // Груз в кузове
    const cargoGroup = new THREE.Group();
    const cargoA = ModelPrimitives.box(
      0.42,
      0.24,
      0.3,
      defaultCargoMat,
      0,
      0.41,
      bedZ - 0.16,
    );
    const cargoB = ModelPrimitives.box(
      0.4,
      0.22,
      0.28,
      defaultCargoMat,
      0,
      0.4,
      bedZ + 0.16,
    );
    cargoGroup.add(cargoA, cargoB);
    root.add(cargoGroup);

    const smoke = new SmokeEffect(root, new THREE.Vector3(0, 0.96, 0.68), 3.0);

    return {
      root,
      cargoGroup,
      cargoA,
      cargoB,
      animate: (dt, time) => {
        for (const w of wheels) {
          w.rotation.x += dt * 5.0;
        }
        boiler.position.y = 0.46 + Math.sin(time * 3.5) * 0.008;
        smoke.update(dt, true);
      },
    };
  }
}
