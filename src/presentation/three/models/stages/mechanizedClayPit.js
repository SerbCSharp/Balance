import * as THREE from "three";
import { box } from "../../meshPrimitives.js";

export function buildMechanizedClayPit() {
  const m = new THREE.Group();
  const richClay = 0xb45309;
  const lightOchre = 0xd97706;
  const concrete = 0x78716c;
  const steel = 0x334155;
  const iron = 0x1e293b;
  const wallWhite = 0xf8fafc;
  const accentOrange = 0xea580c;

  m.add(box(0.88, 0.03, 0.88, concrete, 0, 0.015, 0));

  m.add(box(0.84, 0.34, 0.42, richClay, 0, 0.18, -0.21));
  m.add(box(0.56, 0.26, 0.3, lightOchre, -0.12, 0.44, -0.25));
  m.add(box(0.32, 0.2, 0.24, richClay, -0.22, 0.64, -0.27));
  m.add(box(0.44, 0.24, 0.06, lightOchre, -0.1, 0.16, 0.01));

  for (const dx of Array.of(-0.32, -0.1, 0.12)) {
    m.add(box(0.03, 0.28, 0.035, steel, dx, 0.165, 0.048));
  }
  m.add(box(0.48, 0.035, 0.03, iron, -0.1, 0.22, 0.056));

  m.add(box(0.2, 0.04, 0.16, iron, -0.24, 0.045, 0.24));
  m.add(box(0.18, 0.11, 0.14, accentOrange, -0.24, 0.11, 0.24));
  m.add(box(0.09, 0.09, 0.09, 0xbae6fd, -0.2, 0.18, 0.27, 0x38bdf8));
  const boom = box(0.032, 0.24, 0.032, accentOrange, -0.15, 0.21, 0.13);
  boom.rotation.x = -0.55;
  m.add(boom);

  const conveyor = box(0.08, 0.045, 0.36, steel, 0.06, 0.16, 0.16);
  conveyor.rotation.x = 0.34;
  m.add(conveyor);

  m.add(box(0.24, 0.18, 0.2, steel, 0.06, 0.11, 0.31));
  m.add(box(0.2, 0.05, 0.16, lightOchre, 0.06, 0.21, 0.31));

  m.add(box(0.2, 0.22, 0.22, wallWhite, 0.32, 0.13, 0.18));
  m.add(box(0.22, 0.03, 0.24, accentOrange, 0.32, 0.24, 0.18));
  m.add(box(0.024, 0.46, 0.024, iron, 0.36, 0.25, 0.35));

  return m;
}
