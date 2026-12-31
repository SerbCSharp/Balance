import * as THREE from "three";
import { box, cyl, cone, pitchedRoof } from "../../meshPrimitives.js";

export function buildCoveredMarketHall() {
  const m = new THREE.Group();
  const brick = 0x991b1b;
  const darkBrick = 0x7f1d1d;
  const stone = 0x64748b;
  const trim = 0xe2e8f0;
  const steel = 0x334155;
  const iron = 0x1e293b;
  const glass = 0xbae6fd;

  m.add(box(0.9, 0.03, 0.9, 0x94a3b8, 0, 0.015, 0));
  m.add(box(0.82, 0.07, 0.68, stone, 0, 0.065, -0.04));
  m.add(box(0.76, 0.38, 0.6, brick, 0, 0.29, -0.04));

  for (const dx of Array.of(-0.36, -0.14, 0.14, 0.36)) {
    m.add(box(0.045, 0.4, 0.63, darkBrick, dx, 0.29, -0.04));
  }
  m.add(box(0.8, 0.03, 0.64, trim, 0, 0.49, -0.04));

  for (const dx of Array.of(-0.25, 0.25)) {
    m.add(box(0.14, 0.22, 0.025, 0xfef08a, dx, 0.27, 0.265, 0xf59e0b));
    m.add(box(0.15, 0.02, 0.03, trim, dx, 0.39, 0.265));
  }
  for (const dz of Array.of(-0.18, 0.1)) {
    m.add(box(0.025, 0.2, 0.14, 0xfef08a, -0.385, 0.28, dz, 0xf59e0b));
    m.add(box(0.025, 0.2, 0.14, 0xfef08a, 0.385, 0.28, dz, 0xf59e0b));
  }

  m.add(box(0.18, 0.26, 0.03, iron, 0, 0.23, 0.265));
  const awning = box(0.24, 0.025, 0.14, 0xdc2626, 0, 0.37, 0.32);
  awning.rotation.x = 0.25;
  m.add(awning);

  m.add(pitchedRoof(0.82, 0.22, 0.66, steel, 0, 0.5, -0.04));
  m.add(box(0.46, 0.07, 0.22, glass, 0, 0.69, -0.08, 0x38bdf8));
  m.add(pitchedRoof(0.5, 0.07, 0.24, iron, 0, 0.725, -0.08));

  m.add(box(0.18, 0.22, 0.18, brick, 0, 0.72, 0.16));
  m.add(box(0.21, 0.025, 0.21, trim, 0, 0.83, 0.16));
  const clock = cyl(0.055, 0.055, 0.02, 12, 0xfef08a, 0, 0.73, 0.252);
  clock.rotation.x = Math.PI / 2;
  m.add(clock);

  const cupola = cone(0.13, 0.18, 4, steel, 0, 0.93, 0.16);
  cupola.rotation.y = Math.PI / 4;
  m.add(cupola);

  m.add(box(0.2, 0.09, 0.12, 0x78350f, -0.25, 0.075, 0.37));
  m.add(box(0.07, 0.04, 0.09, 0xf59e0b, -0.3, 0.14, 0.37));
  m.add(box(0.07, 0.04, 0.09, 0xef4444, -0.2, 0.14, 0.37));
  m.add(cyl(0.015, 0.022, 0.36, 8, iron, 0.34, 0.21, 0.37));
  m.add(box(0.05, 0.065, 0.05, 0xfef08a, 0.34, 0.41, 0.37, 0xf59e0b));

  return m;
}
