import * as THREE from "three";
import { box, cyl, pitchedRoof } from "../../meshPrimitives.js";

export function buildIndustrialPowderMill() {
  const m = new THREE.Group();
  const stone = 0x475569;
  const brick = 0x991b1b;
  const darkBrick = 0x7f1d1d;
  const steel = 0x334155;
  const iron = 0x1e293b;
  const waterBlue = 0x0284c7;
  const sulfurYellow = 0xeab308;

  m.add(box(0.88, 0.03, 0.88, stone, 0, 0.015, 0));
  m.add(box(0.22, 0.022, 0.86, waterBlue, -0.3, 0.032, 0));

  m.add(box(0.56, 0.48, 0.48, brick, 0.08, 0.26, -0.12));
  for (const dx of Array.of(-0.18, 0.0, 0.18, 0.34)) {
    m.add(box(0.04, 0.5, 0.51, darkBrick, dx, 0.26, -0.12));
  }
  m.add(pitchedRoof(0.62, 0.18, 0.54, steel, 0.08, 0.5, -0.12));

  const wheel = cyl(0.15, 0.15, 0.1, 16, iron, -0.3, 0.2, -0.12);
  wheel.rotation.z = Math.PI / 2;
  m.add(wheel);

  m.add(box(0.26, 0.08, 0.2, iron, -0.06, 0.07, 0.24));
  for (const rx of Array.of(-0.12, 0.0)) {
    const millStone = cyl(0.065, 0.065, 0.035, 14, stone, rx, 0.16, 0.24);
    millStone.rotation.z = Math.PI / 2;
    m.add(millStone);
  }

  m.add(box(0.24, 0.04, 0.18, steel, 0.26, 0.05, 0.26));
  for (const [bx, bz, col] of Array.of(
    Array.of(0.2, 0.22, iron),
    Array.of(0.31, 0.22, sulfurYellow),
    Array.of(0.2, 0.3, iron),
    Array.of(0.31, 0.3, iron),
  )) {
    m.add(cyl(0.038, 0.038, 0.11, 10, col, bx, 0.125, bz));
  }

  return m;
}
