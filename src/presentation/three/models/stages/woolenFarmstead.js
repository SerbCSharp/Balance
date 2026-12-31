import * as THREE from "three";
import { box, cyl, pitchedRoof, fenceBox } from "../../meshPrimitives.js";
import {
  SHEEP_FENCE_POSTS,
  SHEEP_FENCE_RAILS,
  addSheepFlock,
} from "./sheepFarmFlock.js";

export function buildWoolenFarmstead() {
  const m = new THREE.Group();
  const brick = 0x991b1b;
  const darkBrick = 0x7f1d1d;
  const stone = 0x64748b;
  const trim = 0xe2e8f0;
  const steel = 0x334155;
  const iron = 0x1e293b;
  const hayGold = 0xfacc15;
  const woolWhite = 0xf8fafc;
  const meadowGreen = 0x65a30d;

  m.add(box(0.88, 0.03, 0.88, meadowGreen, 0, 0.015, 0));
  m.add(box(0.48, 0.06, 0.44, stone, -0.17, 0.05, -0.19));
  m.add(box(0.44, 0.3, 0.4, brick, -0.17, 0.23, -0.19));
  for (const dx of Array.of(-0.38, 0.04)) {
    m.add(box(0.04, 0.32, 0.42, darkBrick, dx, 0.23, -0.19));
  }
  m.add(pitchedRoof(0.52, 0.22, 0.46, steel, -0.17, 0.38, -0.19));
  m.add(box(0.03, 0.03, 0.48, iron, -0.17, 0.6, -0.19));
  m.add(box(0.1, 0.09, 0.025, 0xfef08a, -0.17, 0.46, 0.025, 0xf59e0b));
  m.add(box(0.16, 0.2, 0.028, iron, -0.17, 0.17, 0.015));
  m.add(box(0.28, 0.025, 0.22, 0x78350f, 0.23, 0.04, -0.24));
  for (const [bx, by, bz, col] of Array.of(
    Array.of(0.17, 0.09, -0.27, woolWhite),
    Array.of(0.29, 0.09, -0.27, woolWhite),
    Array.of(0.17, 0.09, -0.18, hayGold),
    Array.of(0.29, 0.09, -0.18, 0xeab308),
    Array.of(0.23, 0.165, -0.23, woolWhite),
  )) {
    m.add(box(0.1, 0.075, 0.08, col, bx, by, bz));
    m.add(box(0.112, 0.012, 0.092, iron, bx, by, bz));
  }
  m.add(
    fenceBox(
      SHEEP_FENCE_POSTS,
      SHEEP_FENCE_RAILS,
      iron,
      trim,
      0.026,
      0.14,
      0.09,
      Array.of(0.065, 0.125),
      0.015,
    ),
  );
  m.add(cyl(0.06, 0.06, 0.14, 10, steel, 0.31, 0.1, -0.02));
  m.add(box(0.15, 0.055, 0.08, steel, 0.21, 0.048, -0.02));
  m.add(box(0.12, 0.01, 0.055, 0x38bdf8, 0.21, 0.078, -0.02));
  m.add(box(0.18, 0.06, 0.08, iron, -0.24, 0.05, 0.26));
  m.add(box(0.15, 0.04, 0.06, hayGold, -0.24, 0.09, 0.26));

  addSheepFlock(m, woolWhite);

  return m;
}
