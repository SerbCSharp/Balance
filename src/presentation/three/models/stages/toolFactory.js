import * as THREE from "three";
import { box, cyl, pitchedRoof } from "../../meshPrimitives.js";

export function buildToolFactory() {
  const m = new THREE.Group();
  const concrete = 0x64748b;
  const wallLight = 0xf8fafc;
  const accentBlue = 0x0284c7;
  const steel = 0x334155;
  const iron = 0x1e293b;
  const amber = 0xf59e0b;

  m.add(box(0.88, 0.03, 0.88, concrete, 0, 0.015, 0));
  m.add(box(0.82, 0.05, 0.78, 0x94a3b8, 0, 0.05, -0.02));
  m.add(box(0.64, 0.46, 0.58, wallLight, -0.09, 0.3, -0.1));
  m.add(box(0.66, 0.04, 0.6, accentBlue, -0.09, 0.52, -0.1));
  for (const dx of Array.of(-0.39, -0.09, 0.21)) {
    m.add(box(0.03, 0.48, 0.62, steel, dx, 0.3, -0.1));
  }
  m.add(pitchedRoof(0.7, 0.16, 0.64, steel, -0.09, 0.54, -0.1));
  m.add(box(0.28, 0.12, 0.025, 0xbae6fd, -0.2, 0.36, 0.195, 0x38bdf8));
  m.add(box(0.22, 0.26, 0.03, iron, 0.08, 0.2, 0.195));
  m.add(box(0.24, 0.025, 0.035, amber, 0.08, 0.34, 0.195));
  m.add(cyl(0.05, 0.06, 0.52, 12, steel, 0.32, 0.33, -0.22));
  m.add(cyl(0.058, 0.058, 0.025, 12, accentBlue, 0.32, 0.58, -0.22));
  m.add(box(0.18, 0.24, 0.16, accentBlue, 0.32, 0.19, 0.06));
  m.add(box(0.14, 0.11, 0.02, 0x0f172a, 0.32, 0.23, 0.145));
  m.add(box(0.11, 0.06, 0.024, 0x38bdf8, 0.32, 0.24, 0.15, 0x0284c7));
  m.add(box(0.11, 0.04, 0.11, iron, -0.14, 0.09, 0.31));
  const arm1 = box(0.035, 0.15, 0.035, amber, -0.14, 0.17, 0.31);
  arm1.rotation.z = -0.35;
  m.add(arm1);
  const arm2 = box(0.028, 0.13, 0.028, wallLight, -0.09, 0.26, 0.31);
  arm2.rotation.z = 0.65;
  m.add(arm2);
  m.add(box(0.13, 0.07, 0.11, steel, 0.03, 0.11, 0.31));
  m.add(box(0.07, 0.015, 0.05, 0x38bdf8, 0.03, 0.15, 0.31, 0x0284c7));

  return m;
}
