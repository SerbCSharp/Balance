import * as THREE from "three";
import { box, cyl, pitchedRoof } from "../../meshPrimitives.js";

export function buildIndustrialChemicalPlant() {
  const m = new THREE.Group();
  const brick = 0x991b1b;
  const darkBrick = 0x7f1d1d;
  const steel = 0x334155;
  const iron = 0x1e293b;
  const copper = 0xd97706;
  const brightSteel = 0x94a3b8;
  const acidGreen = 0x65a30d;

  m.add(box(0.88, 0.03, 0.88, 0x475569, 0, 0.015, 0));

  m.add(box(0.46, 0.44, 0.52, brick, -0.19, 0.24, -0.1));
  for (const dx of Array.of(-0.4, -0.19, 0.02)) {
    m.add(box(0.045, 0.46, 0.55, darkBrick, dx, 0.24, -0.1));
  }
  m.add(pitchedRoof(0.52, 0.22, 0.58, steel, -0.19, 0.46, -0.1));

  m.add(box(0.14, 0.22, 0.025, iron, -0.27, 0.14, 0.165));
  m.add(box(0.14, 0.13, 0.025, 0xfef08a, -0.09, 0.28, 0.165, 0xf59e0b));

  m.add(cyl(0.075, 0.085, 0.74, 14, steel, 0.18, 0.4, -0.16));
  m.add(cyl(0.115, 0.115, 0.02, 14, iron, 0.18, 0.55, -0.16));
  m.add(cyl(0.09, 0.09, 0.62, 14, copper, 0.35, 0.34, -0.12));

  const pipe1 = cyl(0.022, 0.022, 0.24, 8, brightSteel, 0.08, 0.44, -0.14);
  pipe1.rotation.z = Math.PI / 2;
  m.add(pipe1);

  const pipe2 = cyl(0.022, 0.022, 0.2, 8, copper, 0.26, 0.52, -0.14);
  pipe2.rotation.z = Math.PI / 2;
  m.add(pipe2);

  m.add(cyl(0.055, 0.075, 0.64, 12, darkBrick, 0.29, 0.68, -0.28));
  m.add(cyl(0.075, 0.075, 0.03, 12, iron, 0.29, 1.0, -0.28));

  m.add(box(0.24, 0.09, 0.18, steel, -0.28, 0.065, 0.3));
  m.add(box(0.2, 0.06, 0.14, 0x18181b, -0.28, 0.12, 0.3));

  for (const [cx, cz] of Array.of(
    Array.of(0.14, 0.28),
    Array.of(0.27, 0.26),
    Array.of(0.2, 0.37),
  )) {
    m.add(cyl(0.048, 0.042, 0.11, 10, acidGreen, cx, 0.085, cz));
    m.add(cyl(0.02, 0.024, 0.03, 8, 0x78350f, cx, 0.15, cz));
  }

  return m;
}
