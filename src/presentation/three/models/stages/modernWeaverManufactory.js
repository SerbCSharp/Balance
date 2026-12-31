import * as THREE from "three";
import { box, cyl, pitchedRoof } from "../../meshPrimitives.js";

export function buildModernWeaverManufactory() {
  const m = new THREE.Group();
  const concrete = 0x64748b;
  const wallLight = 0xf8fafc;
  const accentBlue = 0x0284c7;
  const steel = 0x334155;
  const clothBlue = 0x0284c7;
  const clothGold = 0xf59e0b;
  const clothWhite = 0xf1f5f9;

  m.add(box(0.88, 0.03, 0.88, concrete, 0, 0.015, 0));
  m.add(box(0.74, 0.46, 0.5, wallLight, -0.03, 0.25, -0.12));
  m.add(box(0.76, 0.045, 0.52, accentBlue, -0.03, 0.46, -0.12));
  m.add(pitchedRoof(0.78, 0.14, 0.54, steel, -0.03, 0.485, -0.12));
  for (const dx of Array.of(-0.24, 0.18)) {
    m.add(box(0.2, 0.13, 0.025, 0xbae6fd, dx, 0.31, 0.135, 0x38bdf8));
  }
  for (const lx of Array.of(-0.24, -0.02)) {
    m.add(box(0.18, 0.13, 0.16, steel, lx, 0.095, 0.26));
    m.add(box(0.16, 0.025, 0.14, accentBlue, lx, 0.165, 0.26));
  }
  m.add(box(0.26, 0.03, 0.18, steel, 0.25, 0.045, 0.27));
  for (const [rx, ry, col] of Array.of(
    Array.of(0.19, 0.09, clothBlue),
    Array.of(0.31, 0.09, clothGold),
    Array.of(0.25, 0.145, clothWhite),
  )) {
    const roll = cyl(0.028, 0.028, 0.15, 12, col, rx, ry, 0.27);
    roll.rotation.x = Math.PI / 2;
    m.add(roll);
  }
  return m;
}
