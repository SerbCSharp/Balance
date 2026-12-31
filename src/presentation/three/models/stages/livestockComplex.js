import * as THREE from "three";
import { box, cyl, cone, pitchedRoof, fenceBox } from "../../meshPrimitives.js";
import {
  SHEEP_FENCE_POSTS,
  SHEEP_FENCE_RAILS,
  addSheepFlock,
} from "./sheepFarmFlock.js";

export function buildLivestockComplex() {
  const m = new THREE.Group();
  const concrete = 0x94a3b8;
  const wallWhite = 0xf8fafc;
  const accentBlue = 0x0284c7;
  const zinc = 0xcbd5e1;
  const steel = 0x334155;
  const hayGold = 0xfacc15;
  const woolWhite = 0xf8fafc;
  const meadowGreen = 0x65a30d;

  m.add(box(0.88, 0.03, 0.88, meadowGreen, 0, 0.015, 0));
  m.add(box(0.48, 0.05, 0.44, concrete, -0.18, 0.045, -0.19));
  m.add(box(0.44, 0.3, 0.4, wallWhite, -0.18, 0.22, -0.19));
  m.add(box(0.46, 0.04, 0.42, accentBlue, -0.18, 0.36, -0.19));
  m.add(pitchedRoof(0.5, 0.14, 0.46, steel, -0.18, 0.38, -0.19));
  m.add(box(0.16, 0.08, 0.025, 0xbae6fd, -0.18, 0.28, 0.015, 0x38bdf8));
  m.add(box(0.16, 0.18, 0.028, steel, -0.18, 0.14, 0.015));
  m.add(cyl(0.065, 0.065, 0.42, 12, zinc, 0.12, 0.24, -0.28));
  m.add(cone(0.075, 0.09, 12, accentBlue, 0.12, 0.495, -0.28));
  m.add(box(0.22, 0.025, 0.22, steel, 0.28, 0.04, -0.24));
  for (const [bx, by, bz, col] of Array.of(
    Array.of(0.23, 0.09, -0.28, woolWhite),
    Array.of(0.33, 0.09, -0.28, woolWhite),
    Array.of(0.23, 0.09, -0.19, 0xe0f2fe),
    Array.of(0.33, 0.09, -0.19, woolWhite),
    Array.of(0.28, 0.165, -0.24, woolWhite),
  )) {
    m.add(box(0.085, 0.075, 0.075, col, bx, by, bz));
    m.add(box(0.097, 0.012, 0.087, accentBlue, bx, by, bz));
  }
  m.add(
    fenceBox(
      SHEEP_FENCE_POSTS,
      SHEEP_FENCE_RAILS,
      steel,
      zinc,
      0.024,
      0.14,
      0.09,
      Array.of(0.065, 0.125),
      0.015,
    ),
  );
  m.add(cyl(0.055, 0.055, 0.16, 12, zinc, 0.31, 0.11, -0.02));
  m.add(box(0.15, 0.055, 0.08, zinc, 0.21, 0.048, -0.02));
  m.add(box(0.12, 0.01, 0.055, 0x38bdf8, 0.21, 0.078, -0.02));
  m.add(box(0.18, 0.06, 0.08, steel, -0.24, 0.05, 0.26));
  m.add(box(0.15, 0.04, 0.06, hayGold, -0.24, 0.09, 0.26));

  addSheepFlock(m, woolWhite);

  return m;
}
