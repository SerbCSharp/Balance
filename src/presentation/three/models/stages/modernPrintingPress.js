import * as THREE from "three";
import { box, cyl, pitchedRoof } from "../../meshPrimitives.js";

export function buildModernPrintingPress() {
  const m = new THREE.Group();
  const concrete = 0x64748b;
  const wallLight = 0xf8fafc;
  const accentBlue = 0x0284c7;
  const steel = 0x334155;
  const paperWhite = 0xffffff;
  const bookCyan = 0x0ea5e9;
  const bookOrange = 0xf97316;
  m.add(box(0.88, 0.03, 0.88, concrete, 0, 0.015, 0));
  m.add(box(0.74, 0.48, 0.48, wallLight, -0.03, 0.26, -0.12));
  m.add(box(0.76, 0.045, 0.5, accentBlue, -0.03, 0.48, -0.12));
  m.add(pitchedRoof(0.78, 0.14, 0.52, steel, -0.03, 0.505, -0.12));
  for (const dx of Array.of(-0.24, 0.18)) {
    m.add(box(0.2, 0.13, 0.025, 0xbae6fd, dx, 0.32, 0.125, 0x38bdf8));
  }
  m.add(box(0.36, 0.18, 0.16, steel, -0.18, 0.12, 0.25));
  for (const rx of Array.of(-0.27, -0.18, -0.09)) {
    const cylUnit = cyl(0.035, 0.035, 0.18, 12, accentBlue, rx, 0.22, 0.25);
    cylUnit.rotation.x = Math.PI / 2;
    m.add(cylUnit);
  }
  m.add(box(0.32, 0.03, 0.18, steel, 0.22, 0.045, 0.27));
  for (const [bx, by, col] of Array.of(
    Array.of(0.14, 0.085, bookCyan),
    Array.of(0.14, 0.125, paperWhite),
    Array.of(0.29, 0.085, bookOrange),
    Array.of(0.29, 0.125, bookCyan),
  )) {
    m.add(box(0.11, 0.035, 0.13, col, bx, by, 0.27));
  }
  return m;
}
