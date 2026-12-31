import * as THREE from "three";
import { box, cyl, pitchedRoof } from "../../meshPrimitives.js";

export function buildModernCottonMill() {
  const m = new THREE.Group();
  const concrete = 0x64748b;
  const wallLight = 0xf8fafc;
  const accentBlue = 0x0284c7;
  const steel = 0x334155;
  const cottonWhite = 0xffffff;
  const cottonSky = 0xe0f2fe;

  m.add(box(0.88, 0.03, 0.88, concrete, 0, 0.015, 0));
  m.add(box(0.74, 0.46, 0.5, wallLight, -0.03, 0.25, -0.12));
  m.add(box(0.76, 0.045, 0.52, accentBlue, -0.03, 0.46, -0.12));
  m.add(pitchedRoof(0.78, 0.14, 0.54, steel, -0.03, 0.485, -0.12));
  for (const dx of Array.of(-0.24, 0.18)) {
    m.add(box(0.2, 0.13, 0.025, 0xbae6fd, dx, 0.31, 0.135, 0x38bdf8));
  }
  m.add(box(0.32, 0.16, 0.16, steel, -0.18, 0.11, 0.26));
  for (const rx of Array.of(-0.26, -0.18, -0.1)) {
    const spool = cyl(0.032, 0.032, 0.15, 12, cottonWhite, rx, 0.22, 0.26);
    spool.rotation.x = Math.PI / 2;
    m.add(spool);
  }
  m.add(box(0.32, 0.03, 0.18, steel, 0.22, 0.045, 0.27));
  for (const [bx, by, col] of Array.of(
    Array.of(0.14, 0.1, cottonWhite),
    Array.of(0.29, 0.1, cottonSky),
    Array.of(0.215, 0.175, cottonWhite),
  )) {
    m.add(box(0.12, 0.075, 0.13, col, bx, by, 0.27));
  }
  return m;
}
