import * as THREE from "three";
import { box, cyl } from "../../meshPrimitives.js";

export function buildIndustrialBakery() {
  const m = new THREE.Group();
  const asphalt = 0x64748b;
  const concrete = 0xcbd5e1;
  const wallWhite = 0xf8fafc;
  const accentOrange = 0xea580c;
  const steel = 0x334155;
  const breadGold = 0xd97706;
  const breadCrust = 0xf59e0b;

  m.add(box(0.88, 0.03, 0.88, asphalt, 0, 0.015, 0));
  m.add(box(0.62, 0.46, 0.5, wallWhite, -0.1, 0.25, -0.1));
  m.add(box(0.64, 0.045, 0.52, accentOrange, -0.1, 0.46, -0.1));
  m.add(box(0.66, 0.03, 0.54, steel, -0.1, 0.495, -0.1));
  for (const dx of Array.of(-0.25, 0.05)) {
    m.add(box(0.18, 0.14, 0.025, 0xfef08a, dx, 0.35, 0.155, 0xf59e0b));
  }
  m.add(box(0.28, 0.07, 0.2, concrete, -0.1, 0.545, -0.12));
  for (const [sx, sz] of Array.of(
    Array.of(0.31, -0.22),
    Array.of(0.31, -0.02),
  )) {
    m.add(cyl(0.075, 0.075, 0.56, 14, concrete, sx, 0.3, sz));
    m.add(cyl(0.08, 0.08, 0.025, 14, accentOrange, sx, 0.58, sz));
  }
  m.add(box(0.56, 0.07, 0.2, concrete, -0.1, 0.065, 0.27));
  m.add(box(0.58, 0.024, 0.2, accentOrange, -0.1, 0.32, 0.27));
  for (const [lx, ly] of Array.of(
    Array.of(-0.24, 0.125),
    Array.of(-0.08, 0.125),
    Array.of(-0.16, 0.185),
    Array.of(0.12, 0.125),
  )) {
    m.add(box(0.13, 0.042, 0.11, 0x0284c7, lx, ly, 0.29));
    m.add(box(0.1, 0.022, 0.08, breadGold, lx, ly + 0.032, 0.29));
    m.add(box(0.08, 0.014, 0.06, breadCrust, lx, ly + 0.048, 0.29));
  }

  return m;
}
