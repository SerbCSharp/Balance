import * as THREE from "three";
import { box, cyl, cone, pitchedRoof } from "../../meshPrimitives.js";

export function buildIndustrialFertilizerFactory() {
  const m = new THREE.Group();
  const brick = 0x991b1b;
  const oak = 0x78350f;
  const iron = 0x334155;
  const steel = 0x64748b;
  const roofGreen = 0x15803d;
  const sackWhite = 0xf8fafc;

  m.add(box(0.88, 0.03, 0.88, 0x94a3b8, 0, 0.015, 0));

  m.add(box(0.54, 0.38, 0.48, brick, -0.14, 0.21, -0.12));
  m.add(pitchedRoof(0.6, 0.24, 0.54, roofGreen, -0.14, 0.4, -0.12));
  m.add(box(0.032, 0.032, 0.56, iron, -0.14, 0.64, -0.12));
  m.add(box(0.14, 0.22, 0.028, oak, -0.26, 0.14, 0.125));
  m.add(box(0.12, 0.11, 0.026, 0xfef08a, -0.02, 0.27, 0.125, 0xf59e0b));

  m.add(cyl(0.13, 0.13, 0.64, 14, steel, 0.28, 0.34, -0.16));
  m.add(cone(0.145, 0.16, 14, roofGreen, 0.28, 0.74, -0.16));
  const auger = cyl(0.026, 0.026, 0.34, 8, iron, 0.08, 0.44, -0.14);
  auger.rotation.z = Math.PI / 2 - 0.32;
  m.add(auger);

  m.add(box(0.36, 0.025, 0.18, oak, -0.18, 0.04, 0.31));
  for (const [sx, sy, sz] of Array.of(
    Array.of(-0.27, 0.085, 0.28),
    Array.of(-0.17, 0.085, 0.28),
    Array.of(-0.07, 0.085, 0.28),
    Array.of(-0.22, 0.085, 0.35),
    Array.of(-0.12, 0.085, 0.35),
    Array.of(-0.22, 0.14, 0.31),
    Array.of(-0.12, 0.14, 0.31),
  )) {
    m.add(box(0.085, 0.05, 0.065, sackWhite, sx, sy, sz));
  }

  return m;
}
