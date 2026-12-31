import * as THREE from "three";
import { box, cyl, pitchedRoof } from "../../meshPrimitives.js";

export function buildForgeShop() {
  const m = new THREE.Group();
  const brick = 0x991b1b;
  const darkBrick = 0x7f1d1d;
  const stone = 0x64748b;
  const steel = 0x334155;
  const iron = 0x1e293b;
  const brass = 0xd97706;
  const fireOrange = 0xf97316;
  const fireGold = 0xfef08a;

  m.add(box(0.88, 0.03, 0.88, stone, 0, 0.015, 0));
  m.add(box(0.82, 0.06, 0.78, 0x475569, 0, 0.055, -0.02));
  m.add(box(0.62, 0.44, 0.56, brick, -0.1, 0.3, -0.1));
  for (const dx of Array.of(-0.39, -0.1, 0.19)) {
    m.add(box(0.045, 0.46, 0.59, darkBrick, dx, 0.3, -0.1));
  }
  m.add(pitchedRoof(0.68, 0.24, 0.62, steel, -0.1, 0.52, -0.1));
  m.add(box(0.32, 0.06, 0.16, iron, -0.1, 0.76, -0.1));
  m.add(pitchedRoof(0.36, 0.05, 0.18, 0x94a3b8, -0.1, 0.79, -0.1));
  m.add(box(0.24, 0.25, 0.03, iron, -0.22, 0.21, 0.185));
  m.add(box(0.16, 0.17, 0.025, fireOrange, -0.22, 0.19, 0.195, fireGold));
  for (const dx of Array.of(0.02, 0.14)) {
    m.add(box(0.08, 0.12, 0.025, 0xfef08a, dx, 0.34, 0.185, 0xf59e0b));
  }
  m.add(box(0.18, 0.34, 0.18, darkBrick, 0.31, 0.25, -0.24));
  m.add(cyl(0.045, 0.065, 0.72, 10, brick, 0.31, 0.76, -0.24));
  m.add(cyl(0.07, 0.07, 0.03, 10, iron, 0.31, 1.12, -0.24));
  m.add(box(0.04, 0.34, 0.04, steel, 0.26, 0.25, 0.08));
  m.add(box(0.04, 0.34, 0.04, steel, 0.38, 0.25, 0.08));
  m.add(box(0.18, 0.05, 0.08, iron, 0.32, 0.42, 0.08));
  m.add(box(0.11, 0.08, 0.07, steel, 0.32, 0.12, 0.08));
  m.add(box(0.07, 0.08, 0.06, brass, 0.32, 0.26, 0.08));
  m.add(cyl(0.07, 0.075, 0.12, 10, 0x78350f, -0.12, 0.14, 0.3));
  m.add(box(0.15, 0.05, 0.06, iron, -0.12, 0.22, 0.3));
  m.add(box(0.09, 0.015, 0.03, fireOrange, -0.12, 0.25, 0.3, fireGold));

  const indRotor = new THREE.Group();
  indRotor.position.set(0.16, 0.21, 0.31);
  const fly = cyl(0.085, 0.085, 0.02, 14, iron, 0, 0, 0);
  fly.rotation.z = Math.PI / 2;
  indRotor.add(fly);
  indRotor.add(box(0.024, 0.15, 0.02, brass, 0, 0, 0));
  indRotor.add(box(0.024, 0.02, 0.15, brass, 0, 0, 0));
  m.add(indRotor);
  m.add(box(0.05, 0.14, 0.07, steel, 0.12, 0.15, 0.31));

  return { group: m, rotor: indRotor };
}
