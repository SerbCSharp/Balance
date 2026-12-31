import * as THREE from "three";
import { box, cyl, pitchedRoof } from "../../meshPrimitives.js";

export function buildIndustrialPrintingPress() {
  const m = new THREE.Group();
  const stone = 0x475569;
  const brick = 0x991b1b;
  const darkBrick = 0x7f1d1d;
  const steel = 0x334155;
  const iron = 0x1e293b;
  const brass = 0xd97706;
  const paperWhite = 0xffffff;
  const bookBlue = 0x1d4ed8;
  const bookRed = 0xdc2626;

  m.add(box(0.88, 0.03, 0.88, stone, 0, 0.015, 0));

  m.add(box(0.68, 0.52, 0.48, brick, -0.05, 0.28, -0.12));
  for (const dx of Array.of(-0.37, -0.16, 0.06, 0.27)) {
    m.add(box(0.045, 0.54, 0.51, darkBrick, dx, 0.28, -0.12));
  }
  m.add(pitchedRoof(0.74, 0.18, 0.54, steel, -0.05, 0.54, -0.12));

  for (const fy of Array.of(0.22, 0.42)) {
    for (const dx of Array.of(-0.26, -0.05, 0.16)) {
      m.add(box(0.12, 0.11, 0.025, 0xfef08a, dx, fy, 0.125, 0xf59e0b));
    }
  }
  m.add(box(0.16, 0.2, 0.16, darkBrick, 0.34, 0.12, -0.24));
  m.add(cyl(0.048, 0.065, 0.78, 12, brick, 0.34, 0.58, -0.24));
  m.add(cyl(0.068, 0.068, 0.025, 12, iron, 0.34, 0.96, -0.24));
  m.add(box(0.28, 0.14, 0.16, iron, -0.22, 0.1, 0.25));
  for (const [rx, ry] of Array.of(
    Array.of(-0.29, 0.19),
    Array.of(-0.15, 0.19),
  )) {
    const roll = cyl(0.045, 0.045, 0.13, 12, paperWhite, rx, ry, 0.25);
    roll.rotation.x = Math.PI / 2;
    m.add(roll);
    const gear = cyl(0.036, 0.036, 0.015, 12, brass, rx, ry, 0.325);
    gear.rotation.x = Math.PI / 2;
    m.add(gear);
  }
  m.add(box(0.32, 0.06, 0.18, steel, 0.18, 0.06, 0.27));
  for (const [bx, by, col] of Array.of(
    Array.of(0.09, 0.115, bookRed),
    Array.of(0.09, 0.15, bookBlue),
    Array.of(0.24, 0.115, bookBlue),
    Array.of(0.24, 0.15, bookRed),
  )) {
    m.add(box(0.11, 0.032, 0.13, col, bx, by, 0.27));
  }
  return m;
}
