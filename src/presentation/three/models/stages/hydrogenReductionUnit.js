import * as THREE from "three";
import { box, pitchedRoof } from "../../meshPrimitives.js";

export function buildHydrogenReductionUnit() {
  const m = new THREE.Group();
  const concrete = 0x64748b;
  const wallLight = 0xf8fafc;
  const accentBlue = 0x0284c7;
  const steel = 0x334155;
  const iron = 0x1e293b;
  const fireOrange = 0xf97316;

  m.add(box(0.88, 0.03, 0.88, concrete, 0, 0.015, 0));

  m.add(box(0.74, 0.46, 0.5, wallLight, -0.03, 0.25, -0.12));
  m.add(box(0.76, 0.045, 0.52, accentBlue, -0.03, 0.46, -0.12));
  m.add(pitchedRoof(0.78, 0.14, 0.54, steel, -0.03, 0.485, -0.12));

  m.add(box(0.22, 0.13, 0.025, fireOrange, -0.2, 0.18, 0.135, 0xfef08a));

  m.add(box(0.32, 0.03, 0.18, steel, 0.22, 0.045, 0.27));
  for (let row = 0; row < 3; row++) {
    m.add(box(0.24, 0.025, 0.14, iron, 0.22, 0.075 + row * 0.028, 0.27));
  }

  return m;
}
