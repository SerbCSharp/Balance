import * as THREE from "three";
import { box, cyl, pitchedRoof } from "../../meshPrimitives.js";

export function buildIndustrialFoundry() {
  const m = new THREE.Group();
  const stone = 0x475569;
  const brick = 0x991b1b;
  const darkBrick = 0x7f1d1d;
  const steel = 0x334155;
  const iron = 0x1e293b;
  const fireOrange = 0xf97316;
  const fireGold = 0xfef08a;

  m.add(box(0.88, 0.03, 0.88, stone, 0, 0.015, 0));

  m.add(box(0.68, 0.5, 0.46, brick, -0.04, 0.27, -0.13));
  for (const dx of Array.of(-0.36, -0.14, 0.08, 0.28)) {
    m.add(box(0.045, 0.52, 0.49, darkBrick, dx, 0.27, -0.13));
  }
  m.add(pitchedRoof(0.74, 0.18, 0.52, steel, -0.04, 0.52, -0.13));

  for (const dx of Array.of(-0.22, 0.08)) {
    m.add(box(0.13, 0.13, 0.025, fireOrange, dx, 0.16, 0.105, fireGold));
  }

  m.add(box(0.16, 0.2, 0.16, darkBrick, 0.34, 0.12, -0.24));
  m.add(cyl(0.048, 0.065, 0.78, 12, brick, 0.34, 0.58, -0.24));
  m.add(cyl(0.068, 0.068, 0.025, 12, iron, 0.34, 0.96, -0.24));
  m.add(cyl(0.085, 0.065, 0.14, 14, iron, -0.18, 0.16, 0.25));
  m.add(cyl(0.072, 0.072, 0.012, 14, fireOrange, -0.18, 0.232, 0.25, fireGold));
  m.add(box(0.28, 0.04, 0.18, steel, 0.24, 0.05, 0.26));
  for (const [mx, mz] of Array.of(
    Array.of(0.17, 0.22),
    Array.of(0.3, 0.22),
    Array.of(0.17, 0.3),
    Array.of(0.3, 0.3),
  )) {
    m.add(box(0.09, 0.07, 0.065, iron, mx, 0.105, mz));
  }
  return m;
}
