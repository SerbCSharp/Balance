import * as THREE from "three";
import { box, cyl, pitchedRoof } from "../../meshPrimitives.js";

export function buildModernPowderMill() {
  const m = new THREE.Group();
  const concrete = 0x64748b;
  const darkConcrete = 0x475569;
  const wallLight = 0xf8fafc;
  const accentBlue = 0x0284c7;
  const steel = 0x334155;
  const hazardOrange = 0xf97316;

  m.add(box(0.88, 0.03, 0.88, concrete, 0, 0.015, 0));

  m.add(box(0.74, 0.44, 0.48, wallLight, -0.03, 0.24, -0.12));
  m.add(box(0.76, 0.045, 0.5, accentBlue, -0.03, 0.44, -0.12));
  m.add(pitchedRoof(0.78, 0.14, 0.52, steel, -0.03, 0.465, -0.12));

  for (const dx of Array.of(-0.38, 0.32)) {
    m.add(box(0.04, 0.46, 0.52, darkConcrete, dx, 0.24, -0.12));
  }

  m.add(box(0.32, 0.16, 0.16, steel, -0.16, 0.11, 0.26));
  m.add(cyl(0.06, 0.06, 0.26, 14, accentBlue, -0.16, 0.22, 0.26));

  m.add(box(0.26, 0.03, 0.18, steel, 0.24, 0.045, 0.27));
  for (const [bx, bz] of Array.of(
    Array.of(0.18, 0.23),
    Array.of(0.29, 0.23),
    Array.of(0.18, 0.31),
    Array.of(0.29, 0.31),
  )) {
    m.add(cyl(0.036, 0.036, 0.11, 10, hazardOrange, bx, 0.115, bz));
  }

  return m;
}
