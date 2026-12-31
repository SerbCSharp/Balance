import * as THREE from "three";
import {
  box,
  cyl,
  cone,
  pitchedRoof,
  windowBox,
} from "../../meshPrimitives.js";

export function buildIndustrialWarehouse() {
  const m = new THREE.Group();
  const brick = 0x991b1b;
  const darkBrick = 0x7f1d1d;
  const stone = 0x64748b;
  const trim = 0xcbd5e1;
  const steel = 0x334155;
  const iron = 0x1e293b;
  const timber = 0x78350f;
  const brass = 0xd97706;

  m.add(box(0.92, 0.03, 0.92, 0x94a3b8, 0, 0.015, 0));
  m.add(box(0.86, 0.12, 0.74, stone, 0, 0.08, -0.04));
  m.add(box(0.88, 0.025, 0.76, trim, 0, 0.145, -0.04));

  m.add(box(0.62, 0.48, 0.6, brick, -0.1, 0.39, -0.06));
  for (const dx of Array.of(-0.4, -0.18, 0.04, 0.2)) {
    m.add(box(0.045, 0.5, 0.64, darkBrick, dx, 0.39, -0.06));
  }
  m.add(box(0.66, 0.03, 0.64, trim, -0.1, 0.64, -0.06));
  for (const dx of Array.of(-0.28, 0.08)) {
    m.add(windowBox(0.12, 0.12, dx, 0.5, 0.245, iron));
  }
  m.add(pitchedRoof(0.68, 0.24, 0.66, steel, -0.1, 0.65, -0.06));
  m.add(box(0.32, 0.07, 0.4, iron, -0.1, 0.88, -0.06));
  m.add(box(0.28, 0.038, 0.42, 0xbae6fd, -0.1, 0.87, -0.06, 0x38bdf8));
  m.add(pitchedRoof(0.36, 0.065, 0.44, steel, -0.1, 0.915, -0.06));

  m.add(box(0.22, 0.56, 0.46, darkBrick, 0.31, 0.43, -0.1));
  m.add(box(0.25, 0.03, 0.49, trim, 0.31, 0.72, -0.1));
  const clock = cyl(0.055, 0.055, 0.02, 14, 0xfef08a, 0.31, 0.58, 0.135);
  clock.rotation.x = Math.PI / 2;
  m.add(clock);
  const towerCap = cone(0.16, 0.2, 4, steel, 0.31, 0.83, -0.1);
  towerCap.rotation.y = Math.PI / 4;
  m.add(towerCap);

  m.add(cyl(0.045, 0.055, 0.08, 12, iron, -0.26, 0.99, -0.18));
  const indRotor = new THREE.Group();
  indRotor.position.set(-0.26, 1.05, -0.18);
  indRotor.add(cyl(0.065, 0.065, 0.055, 12, brass, 0, 0, 0));
  indRotor.add(box(0.15, 0.014, 0.024, trim, 0, 0.01, 0));
  indRotor.add(box(0.024, 0.014, 0.15, trim, 0, 0.01, 0));
  m.add(indRotor);

  m.add(box(0.28, 0.31, 0.024, iron, -0.1, 0.31, 0.245));
  m.add(box(0.24, 0.27, 0.02, steel, -0.1, 0.31, 0.26));
  m.add(box(0.04, 0.05, 0.24, brass, -0.1, 0.55, 0.32));
  m.add(box(0.014, 0.14, 0.014, iron, -0.1, 0.47, 0.42));
  m.add(box(0.12, 0.1, 0.12, timber, -0.1, 0.36, 0.42));
  const canopy = box(0.62, 0.025, 0.18, steel, -0.1, 0.48, 0.32);
  canopy.rotation.x = 0.14;
  m.add(canopy);

  m.add(box(0.13, 0.12, 0.13, timber, -0.32, 0.21, 0.3));
  m.add(box(0.11, 0.1, 0.11, brass, -0.32, 0.32, 0.3));
  m.add(cyl(0.045, 0.045, 0.13, 10, iron, 0.24, 0.22, 0.28));
  m.add(cyl(0.045, 0.045, 0.13, 10, 0x1d4ed8, 0.34, 0.22, 0.28));

  return { group: m, rotor: indRotor };
}
