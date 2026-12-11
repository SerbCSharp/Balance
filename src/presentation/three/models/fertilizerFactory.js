import * as THREE from "three";
import { box, cyl, cone, pitchedRoof } from "../meshPrimitives.js";

export function buildFertilizerFactory(g) {
  const brick = 0x991b1b;
  const oak = 0x78350f;
  const iron = 0x334155;
  const steel = 0x64748b;
  const roofGreen = 0x15803d;
  const sackWhite = 0xf8fafc;

  // 1. Двор тукового завода
  g.add(box(0.88, 0.03, 0.88, 0x94a3b8, 0, 0.015, 0));

  // 2. Цех смешивания и упаковки с зелёной индустриальной крышей (слева-сзади)
  g.add(box(0.54, 0.38, 0.48, brick, -0.14, 0.21, -0.12));
  g.add(pitchedRoof(0.6, 0.24, 0.54, roofGreen, -0.14, 0.4, -0.12));
  g.add(box(0.032, 0.032, 0.56, iron, -0.14, 0.64, -0.12));
  g.add(box(0.14, 0.22, 0.028, oak, -0.26, 0.14, 0.125));
  g.add(box(0.12, 0.11, 0.026, 0xfef08a, -0.02, 0.27, 0.125, 0xf59e0b));

  // 3. Силосная башня для минерального сырья (справа-сзади)
  g.add(cyl(0.13, 0.13, 0.64, 14, steel, 0.28, 0.34, -0.16));
  g.add(cone(0.145, 0.16, 14, roofGreen, 0.28, 0.74, -0.16));
  // Наклонный шнек подачи сырья из силоса в цех
  const auger = cyl(0.026, 0.026, 0.34, 8, iron, 0.08, 0.44, -0.14);
  auger.rotation.z = Math.PI / 2 - 0.32;
  g.add(auger);

  // 4. Барабанный смеситель-гранулятор во дворе (вращается при работе, справа спереди)
  for (const dz of [0.16, 0.36]) {
    g.add(box(0.22, 0.08, 0.04, iron, 0.24, 0.06, dz));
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

  // 5. Поддоны с белыми мешками удобрений (слева спереди)
  g.add(box(0.36, 0.025, 0.18, oak, -0.18, 0.04, 0.31));
  for (const [sx, sy, sz] of [
    [-0.27, 0.085, 0.28],
    [-0.17, 0.085, 0.28],
    [-0.07, 0.085, 0.28],
    [-0.22, 0.085, 0.35],
    [-0.12, 0.085, 0.35],
    [-0.22, 0.14, 0.31],
    [-0.12, 0.14, 0.31],
  ]) {
    g.add(box(0.085, 0.05, 0.065, sackWhite, sx, sy, sz));
  }

  return 0.86;
}
