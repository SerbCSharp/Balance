import * as THREE from "three";
import { box, cyl, pitchedRoof } from "../../meshPrimitives.js";

export function buildIndustrialCottonMill() {
  const m = new THREE.Group();
  const stone = 0x475569;
  const brick = 0x991b1b;
  const darkBrick = 0x7f1d1d;
  const steel = 0x334155;
  const iron = 0x1e293b;
  const cottonWhite = 0xffffff;
  const cottonCream = 0xfef3c7;

  m.add(box(0.88, 0.03, 0.88, stone, 0, 0.015, 0));

  m.add(box(0.7, 0.56, 0.48, brick, -0.05, 0.3, -0.12));
  for (const dx of Array.of(-0.38, -0.16, 0.06, 0.28)) {
    m.add(box(0.045, 0.58, 0.51, darkBrick, dx, 0.3, -0.12));
  }
  m.add(pitchedRoof(0.76, 0.18, 0.54, steel, -0.05, 0.58, -0.12));

  for (const fy of Array.of(0.24, 0.44)) {
    for (const dx of Array.of(-0.27, -0.05, 0.17)) {
      m.add(box(0.12, 0.11, 0.025, 0xfef08a, dx, fy, 0.125, 0xf59e0b));
    }
  }

  m.add(box(0.16, 0.2, 0.16, darkBrick, 0.34, 0.12, -0.24));
  m.add(cyl(0.048, 0.065, 0.78, 12, brick, 0.34, 0.58, -0.24));
  m.add(cyl(0.068, 0.068, 0.025, 12, iron, 0.34, 0.96, -0.24));

  m.add(box(0.28, 0.14, 0.16, iron, -0.2, 0.1, 0.25));
  for (const rx of Array.of(-0.26, -0.14)) {
    const roller = cyl(0.038, 0.038, 0.14, 12, cottonWhite, rx, 0.19, 0.25);
    roller.rotation.x = Math.PI / 2;
    m.add(roller);
  }

  m.add(box(0.3, 0.04, 0.18, steel, 0.22, 0.05, 0.27));
  for (const [bx, by, col] of Array.of(
    Array.of(0.14, 0.11, cottonWhite),
    Array.of(0.29, 0.11, cottonCream),
    Array.of(0.215, 0.185, cottonWhite),
  )) {
    m.add(box(0.12, 0.075, 0.13, col, bx, by, 0.27));
  }

  return m;
}
