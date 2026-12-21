import * as THREE from "three";
import { box, cyl, cone, pitchedRoof } from "../meshPrimitives.js";

function buildIndustrialFertilizerFactory() {
  const m = new THREE.Group();
  const brick = 0x991b1b;
  const oak = 0x78350f;
  const iron = 0x334155;
  const steel = 0x64748b;
  const roofGreen = 0x15803d;
  const sackWhite = 0xf8fafc;

  m.add(box(0.88, 0.03, 0.88, 0x94a3b8, 0, 0.015, 0));

  m.add(box(0.54, 0.38, 0.48, brick, -0.14, 0.21, -0.12));
  m.add(pitchedRoof(0.6, 0.24, 0.54, roofGreen, -0.14, 0.4, -0.12));
  m.add(box(0.032, 0.032, 0.56, iron, -0.14, 0.64, -0.12));
  m.add(box(0.14, 0.22, 0.028, oak, -0.26, 0.14, 0.125));
  m.add(box(0.12, 0.11, 0.026, 0xfef08a, -0.02, 0.27, 0.125, 0xf59e0b));

  m.add(cyl(0.13, 0.13, 0.64, 14, steel, 0.28, 0.34, -0.16));
  m.add(cone(0.145, 0.16, 14, roofGreen, 0.28, 0.74, -0.16));
  const auger = cyl(0.026, 0.026, 0.34, 8, iron, 0.08, 0.44, -0.14);
  auger.rotation.z = Math.PI / 2 - 0.32;
  m.add(auger);

  m.add(box(0.36, 0.025, 0.18, oak, -0.18, 0.04, 0.31));
  for (const [sx, sy, sz] of [
    [-0.27, 0.085, 0.28],
    [-0.17, 0.085, 0.28],
    [-0.07, 0.085, 0.28],
    [-0.22, 0.085, 0.35],
    [-0.12, 0.085, 0.35],
    [-0.22, 0.14, 0.31],
    [-0.12, 0.14, 0.31],
  ]) {
    m.add(box(0.085, 0.05, 0.065, sackWhite, sx, sy, sz));
  }

  return m;
}

function buildModernFertilizerFactory() {
  const m = new THREE.Group();
  const concrete = 0x94a3b8;
  const wallWhite = 0xf8fafc;
  const agroGreen = 0x16a34a;
  const steel = 0x334155;
  const zinc = 0xcbd5e1;

  // 1. Бетонный двор современного агрохимкомплекса
  m.add(box(0.9, 0.03, 0.9, concrete, 0, 0.015, 0));

  // 2. Цех грануляции и фасовки (слева-сзади)
  m.add(box(0.54, 0.4, 0.48, wallWhite, -0.14, 0.22, -0.12));
  m.add(box(0.56, 0.045, 0.5, agroGreen, -0.14, 0.4, -0.12));
  m.add(pitchedRoof(0.58, 0.14, 0.52, steel, -0.14, 0.425, -0.12));
  m.add(box(0.34, 0.14, 0.025, 0xbae6fd, -0.14, 0.26, 0.125, 0x38bdf8));

  // 3. Два высоких оцинкованных силоса с верхней галереей (справа-сзади)
  for (const sz of [-0.26, -0.02]) {
    m.add(cyl(0.095, 0.095, 0.68, 16, zinc, 0.29, 0.37, sz));
    m.add(cone(0.108, 0.11, 16, agroGreen, 0.29, 0.765, sz));
  }
  m.add(box(0.42, 0.06, 0.12, steel, 0.08, 0.68, -0.14));

  // 4. Паллеты с герметичными мешками удобрений (слева спереди)
  m.add(box(0.38, 0.03, 0.18, concrete, -0.18, 0.04, 0.31));
  for (const [sx, sy] of [
    [-0.28, 0.085],
    [-0.18, 0.085],
    [-0.08, 0.085],
    [-0.23, 0.135],
    [-0.13, 0.135],
  ]) {
    m.add(box(0.085, 0.045, 0.13, wallWhite, sx, sy, 0.31));
    m.add(box(0.088, 0.012, 0.133, agroGreen, sx, sy, 0.31));
  }

  return m;
}

export function buildFertilizerFactory(g) {
  const industrial = buildIndustrialFertilizerFactory();
  const modern = buildModernFertilizerFactory();
  modern.visible = false;

  // Общий вращающийся барабанный гранулятор во дворе (работает в обеих стадиях)
  for (const dz of [0.16, 0.36]) {
    g.add(box(0.22, 0.08, 0.04, 0x334155, 0.24, 0.06, dz));
  }
  const rotor = new THREE.Group();
  rotor.position.set(0.24, 0.17, 0.26);
  const drum = cyl(0.095, 0.095, 0.24, 14, 0x475569, 0, 0, 0);
  drum.rotation.x = Math.PI / 2;
  rotor.add(drum);
  const band = cyl(0.102, 0.102, 0.025, 14, 0xf59e0b, 0, 0, 0);
  band.rotation.x = Math.PI / 2;
  rotor.add(band);
  g.add(rotor);
  g.userData.rotor = rotor;
  g.userData.rotorAxis = "z";

  g.add(industrial, modern);
  g.userData.eraModels = {
    medieval: industrial,
    industrial,
    modern,
  };

  return 0.86;
}
