import * as THREE from "three";
import {
  MATS as SHARED_MATS,
  ModelPrimitives,
} from "../models/ModelPrimitives.js";

const MATS = {
  chassis: SHARED_MATS.ironDark,
  cab: new THREE.MeshStandardMaterial({
    color: 0x2563eb,
    roughness: 0.4,
    metalness: 0.3,
  }),
  hood: new THREE.MeshStandardMaterial({
    color: 0x1d4ed8,
    roughness: 0.4,
    metalness: 0.35,
  }),
  glass: new THREE.MeshStandardMaterial({
    color: 0xbae6fd,
    roughness: 0.15,
    metalness: 0.8,
  }),
  tire: new THREE.MeshStandardMaterial({
    color: 0x1e293b,
    roughness: 0.9,
  }),
  rim: SHARED_MATS.ironBright,
  bed: SHARED_MATS.warmStone,
  headlight: SHARED_MATS.windowWarm,
};

export class MotorTruckModel {
  static create(defaultCargoMat) {
    const root = new THREE.Group();

    const tireGeo = ModelPrimitives.getCachedGeometry("truck_tire", () => {
      const geo = new THREE.CylinderGeometry(0.18, 0.18, 0.08, 16);
      geo.rotateZ(Math.PI / 2);
      return geo;
    });
    const rimGeo = ModelPrimitives.getCachedGeometry("truck_rim", () => {
      const geo = new THREE.CylinderGeometry(0.09, 0.09, 0.09, 12);
      geo.rotateZ(Math.PI / 2);
      return geo;
    });

    // Шасси грузовика
    root.add(
      ModelPrimitives.box(0.5, 0.06, 1.48, MATS.chassis, 0, 0.2, 0),
    );

    // Грузовая платформа
    const bedZ = -0.32;
    root.add(
      ModelPrimitives.box(0.62, 0.05, 0.84, MATS.bed, 0, 0.26, bedZ),
    );
    root.add(
      ModelPrimitives.box(0.05, 0.22, 0.84, MATS.cab, -0.29, 0.39, bedZ),
    );
    root.add(
      ModelPrimitives.box(0.05, 0.22, 0.84, MATS.cab, 0.29, 0.39, bedZ),
    );
    root.add(
      ModelPrimitives.box(0.62, 0.22, 0.05, MATS.cab, 0, 0.39, bedZ - 0.4),
    );

    // Кабина водителя и капот
    root.add(
      ModelPrimitives.box(0.56, 0.48, 0.36, MATS.cab, 0, 0.47, 0.28),
    );
    root.add(
      ModelPrimitives.box(0.48, 0.18, 0.04, MATS.glass, 0, 0.56, 0.465),
    );
    root.add(
      ModelPrimitives.box(0.5, 0.28, 0.34, MATS.hood, 0, 0.37, 0.62),
    );

    // Фары и решётка радиатора
    root.add(
      ModelPrimitives.box(0.36, 0.2, 0.04, MATS.rim, 0, 0.36, 0.79),
    );
    root.add(
      ModelPrimitives.box(0.08, 0.08, 0.04, MATS.headlight, -0.2, 0.34, 0.8),
    );
    root.add(
      ModelPrimitives.box(0.08, 0.08, 0.04, MATS.headlight, 0.2, 0.34, 0.8),
    );

    // Колёса с резиновыми шинами
    const wheels = [];
    const addWheel = (wx, wz) => {
      const wGroup = new THREE.Group();
      wGroup.position.set(wx, 0.18, wz);
      const tire = new THREE.Mesh(tireGeo, MATS.tire);
      tire.castShadow = true;
      const rim = new THREE.Mesh(rimGeo, MATS.rim);
      wGroup.add(tire, rim);
      root.add(wGroup);
      wheels.push(wGroup);
    };

    addWheel(-0.31, -0.5);
    addWheel(0.31, -0.5);
    addWheel(-0.31, -0.12);
    addWheel(0.31, -0.12);
    addWheel(-0.3, 0.54);
    addWheel(0.3, 0.54);

    // Контейнерный груз
    const cargoGroup = new THREE.Group();
    const cargoA = ModelPrimitives.box(
      0.48,
      0.28,
      0.36,
      defaultCargoMat,
      0,
      0.43,
      bedZ - 0.18,
    );
    const cargoB = ModelPrimitives.box(
      0.48,
      0.26,
      0.34,
      defaultCargoMat,
      0,
      0.42,
      bedZ + 0.18,
    );
    cargoGroup.add(cargoA, cargoB);
    root.add(cargoGroup);

    return {
      root,
      cargoGroup,
      cargoA,
      cargoB,
      animate: (dt) => {
        for (const w of wheels) {
          w.rotation.x += dt * 6.5;
        }
      },
    };
  }
}
