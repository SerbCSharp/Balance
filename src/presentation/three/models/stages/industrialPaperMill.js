import * as THREE from "three";
import { box, cyl, pitchedRoof } from "../../meshPrimitives.js";

export function buildIndustrialPaperMill() {
  const m = new THREE.Group();
  const stone = 0x475569;
  const brick = 0x991b1b;
  const darkBrick = 0x7f1d1d;
  const steel = 0x334155;
  const iron = 0x1e293b;
  const waterBlue = 0x0284c7;
  const paperWhite = 0xffffff;
  const paperCream = 0xfef3c7;

  m.add(box(0.88, 0.03, 0.88, stone, 0, 0.015, 0));
  m.add(box(0.22, 0.022, 0.86, waterBlue, -0.3, 0.032, 0));

  m.add(box(0.56, 0.52, 0.48, brick, 0.08, 0.28, -0.12));
  for (const dx of Array.of(-0.18, 0.0, 0.18, 0.34)) {
    m.add(box(0.04, 0.54, 0.51, darkBrick, dx, 0.28, -0.12));
  }
  m.add(pitchedRoof(0.62, 0.18, 0.54, steel, 0.08, 0.54, -0.12));

  for (const fy of Array.of(0.22, 0.42)) {
    for (const dx of Array.of(-0.08, 0.1, 0.26)) {
      m.add(box(0.11, 0.1, 0.025, 0xfef08a, dx, fy, 0.125, 0xf59e0b));
    }
  }

  m.add(box(0.16, 0.2, 0.16, darkBrick, 0.34, 0.12, -0.24));
  m.add(cyl(0.048, 0.065, 0.78, 12, brick, 0.34, 0.58, -0.24));
  m.add(cyl(0.068, 0.068, 0.025, 12, iron, 0.34, 0.96, -0.24));

  const wheel = cyl(0.15, 0.15, 0.1, 16, iron, -0.3, 0.2, -0.12);
  wheel.rotation.z = Math.PI / 2;
  m.add(wheel);

  m.add(box(0.28, 0.14, 0.16, iron, -0.06, 0.1, 0.25));
  for (const rx of Array.of(-0.13, 0.01)) {
    const roll = cyl(0.042, 0.042, 0.14, 12, paperWhite, rx, 0.19, 0.25);
    roll.rotation.x = Math.PI / 2;
    m.add(roll);
  }

  m.add(box(0.24, 0.06, 0.16, steel, 0.26, 0.06, 0.27));
  for (const [rx, ry, col] of Array.of(
    Array.of(0.2, 0.12, paperWhite),
    Array.of(0.31, 0.12, paperCream),
  )) {
    const roll = cyl(0.032, 0.032, 0.14, 12, col, rx, ry, 0.27);
    roll.rotation.x = Math.PI / 2;
    m.add(roll);
  }

  return m;
}
