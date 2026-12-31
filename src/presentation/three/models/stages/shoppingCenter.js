import * as THREE from "three";
import { box, cyl } from "../../meshPrimitives.js";

export function buildShoppingCenter() {
  const m = new THREE.Group();
  const pavement = 0xcbd5e1;
  const concrete = 0x94a3b8;
  const wallWhite = 0xf8fafc;
  const accentTeal = 0x0d9488;
  const steel = 0x334155;
  const iron = 0x1e293b;
  const glass = 0xbae6fd;

  m.add(box(0.9, 0.03, 0.9, pavement, 0, 0.015, 0));
  m.add(box(0.84, 0.05, 0.68, concrete, 0, 0.055, -0.04));
  m.add(box(0.8, 0.44, 0.62, wallWhite, 0, 0.3, -0.04));

  for (const dx of Array.of(-0.38, -0.14, 0.14, 0.38)) {
    m.add(box(0.035, 0.46, 0.64, concrete, dx, 0.3, -0.04));
  }
  for (const fy of Array.of(0.2, 0.39)) {
    for (const dx of Array.of(-0.26, 0.26)) {
      m.add(box(0.18, 0.13, 0.025, 0xfef08a, dx, fy, 0.275, 0xf59e0b));
    }
  }

  m.add(box(0.22, 0.24, 0.028, glass, 0, 0.2, 0.275, 0x38bdf8));
  m.add(box(0.26, 0.026, 0.16, accentTeal, 0, 0.34, 0.33));
  m.add(box(0.46, 0.075, 0.035, accentTeal, 0, 0.56, 0.26));
  m.add(box(0.84, 0.035, 0.66, steel, 0, 0.535, -0.04));
  m.add(box(0.34, 0.08, 0.24, concrete, 0, 0.59, -0.12));

  for (const dx of Array.of(-0.34, 0.34)) {
    m.add(box(0.12, 0.05, 0.1, concrete, dx, 0.055, 0.37));
    m.add(box(0.09, 0.04, 0.07, 0x16a34a, dx, 0.095, 0.37));
    m.add(cyl(0.014, 0.018, 0.4, 8, iron, dx, 0.23, 0.37));
    m.add(box(0.06, 0.02, 0.03, 0xfef08a, dx, 0.43, 0.37, 0xf59e0b));
  }

  return m;
}
