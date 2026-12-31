import * as THREE from "three";
import { box, cyl, pitchedRoof } from "../../meshPrimitives.js";

export function buildIndustrialSaltpeterWorks() {
  const m = new THREE.Group();
  const stone = 0x475569;
  const brick = 0x991b1b;
  const darkBrick = 0x7f1d1d;
  const steel = 0x334155;
  const iron = 0x1e293b;
  const saltWhite = 0xffffff;
  const saltCrystal = 0xfef3c7;

  m.add(box(0.88, 0.03, 0.88, stone, 0, 0.015, 0));

  m.add(box(0.64, 0.44, 0.44, brick, -0.05, 0.24, -0.14));
  for (const dx of Array.of(-0.35, -0.14, 0.07, 0.25)) {
    m.add(box(0.045, 0.46, 0.47, darkBrick, dx, 0.24, -0.14));
  }
  m.add(pitchedRoof(0.7, 0.18, 0.5, steel, -0.05, 0.46, -0.14));

  for (const dx of Array.of(-0.24, 0.06)) {
    m.add(box(0.11, 0.1, 0.025, 0xfef08a, dx, 0.28, 0.085, 0xf59e0b));
  }

  m.add(box(0.16, 0.2, 0.16, darkBrick, 0.34, 0.12, -0.24));
  m.add(cyl(0.048, 0.065, 0.78, 12, brick, 0.34, 0.58, -0.24));
  m.add(cyl(0.068, 0.068, 0.025, 12, iron, 0.34, 0.96, -0.24));

  for (const vx of Array.of(-0.24, -0.04)) {
    m.add(cyl(0.085, 0.085, 0.16, 14, iron, vx, 0.11, 0.23));
    m.add(cyl(0.075, 0.075, 0.012, 14, saltWhite, vx, 0.192, 0.23));
  }

  m.add(box(0.28, 0.04, 0.18, steel, 0.24, 0.05, 0.26));
  for (const [bx, bz, col] of Array.of(
    Array.of(0.17, 0.22, saltWhite),
    Array.of(0.29, 0.22, saltCrystal),
    Array.of(0.17, 0.3, saltCrystal),
    Array.of(0.29, 0.3, saltWhite),
  )) {
    m.add(box(0.09, 0.055, 0.07, col, bx, 0.098, bz));
  }

  return m;
}
