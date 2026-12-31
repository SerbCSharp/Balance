import * as THREE from "three";
import { box, cyl, cone, pitchedRoof, fenceBox } from "../../meshPrimitives.js";

const FENCE_POSTS = Array.of(
  Array.of(-0.41, -0.41),
  Array.of(0.0, -0.41),
  Array.of(0.41, -0.41),
  Array.of(-0.41, 0.0),
  Array.of(-0.41, 0.41),
  Array.of(0.41, 0.0),
  Array.of(0.41, 0.41),
);
const FENCE_RAILS = Array.of(
  Array.of(0.84, 0, 0, -0.41),
  Array.of(0, 0.84, -0.41, 0),
  Array.of(0, 0.84, 0.41, 0),
);

export function buildMechanizedGrainFarm() {
  const m = new THREE.Group();
  const soilDark = 0x713f12;
  const soilFurrow = 0x854d0e;
  const wheatGold = 0xfacc15;
  const wheatRipe = 0xeab308;
  const zinc = 0xcbd5e1;
  const steel = 0x334155;
  const iron = 0x1e293b;
  const wallWhite = 0xf8fafc;
  const tractorGreen = 0x15803d;

  m.add(box(0.88, 0.03, 0.88, soilDark, 0, 0.015, 0));
  for (const [sx, h] of Array.of(
    Array.of(-0.31, 0.52),
    Array.of(-0.14, 0.46),
  )) {
    m.add(cyl(0.075, 0.075, h, 14, zinc, sx, h / 2 + 0.03, -0.28));
    m.add(cone(0.088, 0.1, 14, 0x0284c7, sx, h + 0.08, -0.28));
  }
  m.add(box(0.24, 0.2, 0.2, wallWhite, -0.22, 0.13, -0.11));
  m.add(pitchedRoof(0.27, 0.08, 0.23, 0x0284c7, -0.22, 0.23, -0.11));

  for (let z = -0.32; z <= 0.06; z += 0.12) {
    m.add(box(0.4, 0.02, 0.08, soilFurrow, 0.19, 0.035, z));
    m.add(box(0.38, 0.14, 0.065, wheatGold, 0.19, 0.105, z));
  }
  for (let z = 0.18; z <= 0.33; z += 0.13) {
    m.add(box(0.74, 0.02, 0.08, soilFurrow, -0.02, 0.035, z));
    m.add(box(0.72, 0.14, 0.065, wheatRipe, -0.02, 0.105, z));
  }

  m.add(box(0.14, 0.065, 0.09, tractorGreen, -0.22, 0.09, 0.05));
  m.add(cyl(0.01, 0.012, 0.08, 6, iron, -0.18, 0.15, 0.05));
  m.add(box(0.09, 0.1, 0.095, 0xbae6fd, -0.28, 0.125, 0.05, 0x38bdf8));
  m.add(box(0.1, 0.016, 0.105, wallWhite, -0.28, 0.18, 0.05));

  for (const dz of Array.of(-0.005, 0.105)) {
    const rearWheel = cyl(0.048, 0.048, 0.026, 12, iron, -0.28, 0.075, dz);
    rearWheel.rotation.x = Math.PI / 2;
    m.add(rearWheel);
    const frontWheel = cyl(0.032, 0.032, 0.02, 10, iron, -0.17, 0.06, dz);
    frontWheel.rotation.x = Math.PI / 2;
    m.add(frontWheel);
  }

  m.add(
    fenceBox(
      FENCE_POSTS,
      FENCE_RAILS,
      steel,
      zinc,
      0.024,
      0.12,
      0.08,
      Array.of(0.06, 0.105),
      0.014,
    ),
  );

  return m;
}
