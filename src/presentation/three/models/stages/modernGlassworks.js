import * as THREE from "three";
import { box, pitchedRoof } from "../../meshPrimitives.js";

export function buildModernGlassworks() {
  const m = new THREE.Group();
  const concrete = 0x64748b;
  const wallLight = 0xf8fafc;
  const accentBlue = 0x0284c7;
  const steel = 0x334155;
  const glass = 0xbae6fd;
  const glassCyan = 0x38bdf8;
  const fireOrange = 0xf97316;

  m.add(box(0.88, 0.03, 0.88, concrete, 0, 0.015, 0));

  m.add(box(0.74, 0.44, 0.48, wallLight, -0.03, 0.24, -0.12));
  m.add(box(0.76, 0.045, 0.5, accentBlue, -0.03, 0.44, -0.12));
  m.add(pitchedRoof(0.78, 0.14, 0.52, steel, -0.03, 0.465, -0.12));

  m.add(box(0.18, 0.12, 0.025, fireOrange, -0.22, 0.18, 0.125, 0xfef08a));
  m.add(box(0.26, 0.13, 0.025, glass, 0.15, 0.28, 0.125, glassCyan));

  m.add(box(0.48, 0.03, 0.16, steel, -0.12, 0.11, 0.26));
  m.add(box(0.42, 0.014, 0.13, glass, -0.12, 0.135, 0.26, glassCyan));

  m.add(box(0.22, 0.03, 0.18, steel, 0.28, 0.045, 0.27));
  for (let i = 0; i < 4; i++) {
    m.add(
      box(0.16, 0.13, 0.012, glass, 0.28, 0.125, 0.21 + i * 0.038, glassCyan),
    );
  }

  return m;
}
