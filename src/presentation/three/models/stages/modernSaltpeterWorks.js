import * as THREE from "three";
import { box, cyl, pitchedRoof } from "../../meshPrimitives.js";

export function buildModernSaltpeterWorks() {
  const m = new THREE.Group();
  const concrete = 0x64748b;
  const wallLight = 0xf8fafc;
  const accentBlue = 0x0284c7;
  const steel = 0x334155;
  const saltWhite = 0xffffff;
  const saltSky = 0xe0f2fe;

  m.add(box(0.88, 0.03, 0.88, concrete, 0, 0.015, 0));

  m.add(box(0.74, 0.44, 0.46, wallLight, -0.03, 0.24, -0.14));
  m.add(box(0.76, 0.045, 0.48, accentBlue, -0.03, 0.44, -0.14));
  m.add(pitchedRoof(0.78, 0.14, 0.5, steel, -0.03, 0.465, -0.14));

  for (const rx of Array.of(-0.26, -0.08)) {
    m.add(cyl(0.075, 0.075, 0.26, 16, steel, rx, 0.16, 0.22));
    m.add(cyl(0.078, 0.078, 0.025, 16, accentBlue, rx, 0.29, 0.22));
  }

  m.add(box(0.32, 0.03, 0.18, steel, 0.22, 0.045, 0.26));
  for (const [bx, by, col] of Array.of(
    Array.of(0.14, 0.09, saltWhite),
    Array.of(0.29, 0.09, saltSky),
    Array.of(0.215, 0.15, saltWhite),
  )) {
    m.add(box(0.11, 0.055, 0.11, col, bx, by, 0.26));
  }

  return m;
}
