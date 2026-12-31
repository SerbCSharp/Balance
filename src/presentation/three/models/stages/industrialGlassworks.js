import * as THREE from "three";
import { box, cyl, pitchedRoof } from "../../meshPrimitives.js";

export function buildIndustrialGlassworks() {
  const m = new THREE.Group();
  const stone = 0x475569;
  const brick = 0x991b1b;
  const darkBrick = 0x7f1d1d;
  const steel = 0x334155;
  const iron = 0x1e293b;
  const fireOrange = 0xf97316;
  const fireGold = 0xfef08a;
  const glass = 0xbae6fd;
  const glassCyan = 0x38bdf8;

  m.add(box(0.88, 0.03, 0.88, stone, 0, 0.015, 0));

  m.add(box(0.68, 0.44, 0.46, brick, -0.05, 0.24, -0.13));
  for (const dx of Array.of(-0.37, -0.15, 0.07, 0.27)) {
    m.add(box(0.045, 0.46, 0.49, darkBrick, dx, 0.24, -0.13));
  }
  m.add(pitchedRoof(0.74, 0.18, 0.52, steel, -0.05, 0.46, -0.13));

  for (const dx of Array.of(-0.24, 0.04)) {
    m.add(box(0.11, 0.12, 0.025, fireOrange, dx, 0.16, 0.105, fireGold));
  }

  m.add(box(0.16, 0.2, 0.16, darkBrick, 0.34, 0.12, -0.24));
  m.add(cyl(0.048, 0.065, 0.78, 12, brick, 0.34, 0.58, -0.24));
  m.add(cyl(0.068, 0.068, 0.025, 12, iron, 0.34, 0.96, -0.24));

  m.add(box(0.46, 0.025, 0.14, steel, -0.12, 0.11, 0.25));
  for (const rx of Array.of(-0.28, -0.18, -0.08, 0.02)) {
    const roll = cyl(0.014, 0.014, 0.13, 8, iron, rx, 0.132, 0.25);
    roll.rotation.x = Math.PI / 2;
    m.add(roll);
  }
  m.add(box(0.32, 0.012, 0.11, glass, -0.12, 0.15, 0.25, glassCyan));

  m.add(box(0.24, 0.04, 0.18, steel, 0.27, 0.05, 0.27));
  for (const [gx, gz] of Array.of(
    Array.of(0.21, 0.23),
    Array.of(0.32, 0.23),
    Array.of(0.21, 0.31),
    Array.of(0.32, 0.31),
  )) {
    m.add(cyl(0.028, 0.028, 0.11, 10, glass, gx, 0.125, gz, glassCyan));
  }

  return m;
}
