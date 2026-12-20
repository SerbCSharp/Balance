import * as THREE from "three";
import { box, cyl } from "../meshPrimitives.js";

export function buildCarbonCapturePlant(g) {
  const concrete = 0x94a3b8;
  const wallWhite = 0xf8fafc;
  const ecoTeal = 0x14b8a6;
  const darkTeal = 0x0f766e;
  const steel = 0x334155;
  const carbonBlack = 0x18181b;

  // 1. Бетонная площадка станции захвата CO2
  g.add(box(0.9, 0.03, 0.9, concrete, 0, 0.015, 0));

  // 2. Секция воздухозаборников с вращающимися турбинами (слева-сзади)
  g.add(box(0.54, 0.44, 0.44, wallWhite, -0.15, 0.24, -0.15));
  g.add(box(0.56, 0.04, 0.46, ecoTeal, -0.15, 0.44, -0.15, darkTeal));

  const rotor = new THREE.Group();
  rotor.position.set(-0.15, 0.25, 0.085);
  const subRotors = [];

  for (const dx of [-0.13, 0.13]) {
    g.add(cyl(0.095, 0.095, 0.03, 14, steel, -0.15 + dx, 0.25, 0.072));
    const fan = new THREE.Group();
    fan.position.set(dx, 0, 0);
    fan.add(box(0.15, 0.016, 0.01, ecoTeal, 0, 0, 0));
    fan.add(box(0.016, 0.15, 0.01, ecoTeal, 0, 0, 0));
    rotor.add(fan);
    subRotors.push(fan);
  }
  rotor.userData.subRotors = subRotors;
  g.add(rotor);
  g.userData.rotor = rotor;
  g.userData.rotorAxis = "z";

  // 3. Абсорбционная колонна синтеза углерода (справа-сзади)
  g.add(cyl(0.11, 0.12, 0.62, 16, steel, 0.29, 0.34, -0.15));
  g.add(cyl(0.122, 0.122, 0.03, 16, ecoTeal, 0.29, 0.52, -0.15));
  g.add(cyl(0.045, 0.11, 0.07, 16, wallWhite, 0.29, 0.685, -0.15));

  // 4. Брикеты синтезированного атмосферного углерода на поддоне (спереди)
  g.add(box(0.56, 0.035, 0.22, steel, 0, 0.042, 0.29));
  for (const bx of [-0.18, 0, 0.18]) {
    g.add(box(0.13, 0.085, 0.14, carbonBlack, bx, 0.1, 0.29));
    g.add(box(0.135, 0.016, 0.145, ecoTeal, bx, 0.115, 0.29));
  }

  return 0.76;
}
