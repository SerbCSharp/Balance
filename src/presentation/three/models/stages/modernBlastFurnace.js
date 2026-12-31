import * as THREE from "three";
import { box, cyl } from "../../meshPrimitives.js";

export function buildModernBlastFurnace() {
  const m = new THREE.Group();
  const concrete = 0x64748b;
  const steel = 0x334155;
  const darkSteel = 0x1e293b;
  const accentBlue = 0x0284c7;
  const fireOrange = 0xf97316;

  m.add(box(0.88, 0.03, 0.88, concrete, 0, 0.015, 0));

  m.add(cyl(0.15, 0.19, 0.72, 18, steel, -0.12, 0.39, -0.12));
  for (const hy of Array.of(0.24, 0.44, 0.64)) {
    m.add(cyl(0.195, 0.195, 0.02, 18, accentBlue, -0.12, hy, -0.12));
  }
  m.add(cyl(0.1, 0.12, 0.2, 14, darkSteel, -0.12, 0.84, -0.12));

  const hoist = box(0.07, 0.78, 0.06, steel, 0.12, 0.44, -0.12);
  hoist.rotation.z = 0.28;
  m.add(hoist);

  m.add(box(0.16, 0.11, 0.03, fireOrange, -0.12, 0.12, 0.075, 0xfef08a));

  m.add(box(0.32, 0.03, 0.18, steel, 0.22, 0.045, 0.26));
  for (let row = 0; row < 3; row++) {
    m.add(box(0.24, 0.026, 0.14, darkSteel, 0.22, 0.075 + row * 0.028, 0.26));
  }

  return m;
}
