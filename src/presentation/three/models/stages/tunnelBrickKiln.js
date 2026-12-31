import * as THREE from "three";
import { box, cyl } from "../../meshPrimitives.js";

export function buildTunnelBrickKiln() {
  const m = new THREE.Group();
  const concrete = 0x64748b;
  const darkConcrete = 0x475569;
  const steel = 0x334155;
  const brickWall = 0x991b1b;
  const freshBrick = 0xdc2626;
  const fireOrange = 0xf97316;
  const fireGold = 0xfef08a;
  const palletWood = 0x92400e;

  m.add(box(0.88, 0.03, 0.88, concrete, 0, 0.015, 0));
  m.add(box(0.76, 0.34, 0.42, brickWall, -0.02, 0.2, -0.14));
  m.add(box(0.78, 0.04, 0.44, steel, -0.02, 0.38, -0.14));
  for (const dx of Array.of(-0.28, -0.11, 0.07, 0.24)) {
    m.add(box(0.035, 0.36, 0.45, darkConcrete, dx, 0.2, -0.14));
  }
  for (const dx of Array.of(-0.19, 0.15)) {
    m.add(box(0.11, 0.13, 0.025, fireOrange, dx, 0.13, 0.075, fireGold));
  }
  m.add(cyl(0.045, 0.062, 0.62, 12, steel, 0.28, 0.68, -0.22));
  m.add(cyl(0.068, 0.068, 0.024, 12, darkConcrete, 0.28, 0.98, -0.22));
  m.add(box(0.72, 0.02, 0.14, steel, -0.02, 0.07, 0.18));
  for (let i = 0; i < 4; i++) {
    m.add(box(0.09, 0.055, 0.1, freshBrick, -0.28 + i * 0.16, 0.11, 0.18));
  }
  for (const px of Array.of(-0.18, 0.14)) {
    m.add(box(0.18, 0.018, 0.16, palletWood, px, 0.04, 0.34));
    m.add(box(0.15, 0.12, 0.13, freshBrick, px, 0.11, 0.34));
  }

  return m;
}
