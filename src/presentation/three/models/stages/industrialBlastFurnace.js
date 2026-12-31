import * as THREE from "three";
import { box, cyl, cone } from "../../meshPrimitives.js";

export function buildIndustrialBlastFurnace() {
  const m = new THREE.Group();
  const stone = 0x475569;
  const brick = 0x991b1b;
  const darkBrick = 0x7f1d1d;
  const steel = 0x334155;
  const iron = 0x1e293b;
  const fireOrange = 0xf97316;
  const fireGold = 0xfef08a;

  m.add(box(0.88, 0.03, 0.88, stone, 0, 0.015, 0));

  m.add(box(0.38, 0.16, 0.38, darkBrick, -0.12, 0.11, -0.12));
  m.add(cyl(0.14, 0.18, 0.62, 16, brick, -0.12, 0.48, -0.12));
  for (const hy of Array.of(0.28, 0.46, 0.64)) {
    m.add(cyl(0.175, 0.175, 0.018, 16, iron, -0.12, hy, -0.12));
  }
  m.add(cyl(0.17, 0.17, 0.04, 16, steel, -0.12, 0.8, -0.12));
  m.add(cyl(0.065, 0.085, 0.22, 12, iron, -0.12, 0.92, -0.12));

  m.add(box(0.14, 0.12, 0.03, fireOrange, -0.12, 0.11, 0.075, fireGold));

  for (const cx of Array.of(0.22, 0.34)) {
    m.add(cyl(0.055, 0.055, 0.56, 14, steel, cx, 0.31, -0.18));
    m.add(cone(0.055, 0.06, 14, iron, cx, 0.62, -0.18));
  }

  m.add(box(0.28, 0.025, 0.22, stone, -0.12, 0.042, 0.24));
  m.add(box(0.05, 0.014, 0.2, fireOrange, -0.12, 0.058, 0.23, fireGold));

  m.add(box(0.26, 0.04, 0.18, steel, 0.25, 0.05, 0.26));
  for (let row = 0; row < 3; row++) {
    m.add(box(0.2, 0.024, 0.13, iron, 0.25, 0.082 + row * 0.026, 0.26));
  }

  return m;
}
