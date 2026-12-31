import * as THREE from "three";
import { box, cyl, pitchedRoof } from "../../meshPrimitives.js";

export function buildInductionFoundry() {
  const m = new THREE.Group();
  const concrete = 0x64748b;
  const wallLight = 0xf8fafc;
  const accentBlue = 0x0284c7;
  const steel = 0x334155;
  const darkSteel = 0x1e293b;
  const fireOrange = 0xf97316;

  m.add(box(0.88, 0.03, 0.88, concrete, 0, 0.015, 0));
  m.add(box(0.74, 0.46, 0.48, wallLight, -0.03, 0.25, -0.12));
  m.add(box(0.76, 0.045, 0.5, accentBlue, -0.03, 0.46, -0.12));
  m.add(pitchedRoof(0.78, 0.14, 0.52, steel, -0.03, 0.485, -0.12));
  m.add(box(0.22, 0.13, 0.025, fireOrange, -0.2, 0.18, 0.125, 0xfef08a));
  m.add(cyl(0.095, 0.08, 0.16, 16, steel, -0.18, 0.13, 0.26));
  m.add(cyl(0.082, 0.082, 0.014, 16, fireOrange, -0.18, 0.212, 0.26, 0xfef08a));
  m.add(box(0.32, 0.03, 0.18, steel, 0.22, 0.045, 0.26));
  for (let row = 0; row < 2; row++) {
    m.add(box(0.24, 0.055, 0.14, darkSteel, 0.22, 0.088 + row * 0.06, 0.26));
  }
  return m;
}
