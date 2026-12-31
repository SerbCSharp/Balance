import * as THREE from "three";
import { box, cyl } from "../../meshPrimitives.js";

export function buildFuturisticPier() {
  const pier = new THREE.Group();
  const concrete = 0x94a3b8;
  const wallWhite = 0xf8fafc;
  const steel = 0x334155;
  const darkHull = 0x0f172a;
  const hydroCyan = 0x38bdf8;
  const deepCyan = 0x0284c7;

  pier.add(box(0.92, 0.08, 0.54, concrete, 0, 0.04, -0.2));
  pier.add(box(0.9, 0.02, 0.52, wallWhite, 0, 0.085, -0.2));
  pier.add(box(0.58, 0.38, 0.42, wallWhite, -0.14, 0.28, -0.22));
  pier.add(box(0.6, 0.045, 0.44, hydroCyan, -0.14, 0.455, -0.22, deepCyan));
  pier.add(box(0.22, 0.24, 0.026, darkHull, -0.14, 0.21, -0.435));
  pier.add(box(0.18, 0.11, 0.026, 0xbae6fd, 0.155, 0.34, -0.22, hydroCyan));

  for (const dz of Array.of(0.2, 0.72, 1.24, 1.72)) {
    pier.add(cyl(0.16, 0.2, 0.38, 16, steel, 0, -0.11, dz));
  }
  pier.add(box(0.56, 0.075, 1.84, wallWhite, 0, 0.08, 0.86));
  pier.add(box(0.03, 0.015, 1.8, hydroCyan, 0, 0.122, 0.86, deepCyan));
  for (const sx of Array.of(-0.265, 0.265)) {
    pier.add(box(0.025, 0.02, 1.82, hydroCyan, sx, 0.12, 0.86, deepCyan));
  }

  const gantryZ = 0.92;
  for (const lx of Array.of(-0.23, 0.23)) {
    for (const lz of Array.of(gantryZ - 0.16, gantryZ + 0.16)) {
      pier.add(box(0.038, 0.56, 0.038, steel, lx, 0.39, lz));
    }
  }
  pier.add(box(0.92, 0.055, 0.36, wallWhite, 0.16, 0.68, gantryZ));
  pier.add(box(0.94, 0.024, 0.38, hydroCyan, 0.16, 0.715, gantryZ, deepCyan));
  pier.add(box(0.18, 0.04, 0.24, darkHull, 0.42, 0.63, gantryZ));
  pier.add(box(0.14, 0.1, 0.2, hydroCyan, 0.42, 0.54, gantryZ, deepCyan));

  for (const rz of Array.of(-0.28, -0.08)) {
    pier.add(cyl(0.075, 0.075, 0.28, 16, wallWhite, 0.32, 0.23, rz));
    pier.add(cyl(0.08, 0.08, 0.025, 16, hydroCyan, 0.32, 0.31, rz, deepCyan));
  }
  pier.add(cyl(0.016, 0.024, 0.62, 12, steel, 0.36, 0.4, 0.1));
  pier.add(cyl(0.035, 0.035, 0.05, 12, hydroCyan, 0.36, 0.72, 0.1, deepCyan));

  return pier;
}
