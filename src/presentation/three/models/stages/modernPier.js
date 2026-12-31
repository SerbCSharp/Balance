import * as THREE from "three";
import { box, cyl, pitchedRoof } from "../../meshPrimitives.js";

export function buildModernPier() {
  const pier = new THREE.Group();
  const concrete = 0x94a3b8;
  const deckSlab = 0xcbd5e1;
  const wallWhite = 0xf8fafc;
  const blueAccent = 0x0284c7;
  const steel = 0x334155;
  const iron = 0x0f172a;
  const craneYellow = 0xeab308;

  pier.add(box(0.92, 0.08, 0.54, concrete, 0, 0.04, -0.2));
  pier.add(box(0.88, 0.02, 0.5, 0x475569, 0, 0.085, -0.2));
  pier.add(box(0.56, 0.36, 0.4, wallWhite, -0.15, 0.27, -0.22));
  pier.add(box(0.58, 0.045, 0.42, blueAccent, -0.15, 0.44, -0.22));
  pier.add(pitchedRoof(0.6, 0.12, 0.44, steel, -0.15, 0.465, -0.22));
  pier.add(box(0.2, 0.22, 0.025, steel, -0.15, 0.2, -0.425));
  pier.add(box(0.14, 0.1, 0.025, 0xbae6fd, 0.135, 0.32, -0.22, 0x38bdf8));

  for (const dz of Array.of(0.18, 0.68, 1.18, 1.66)) {
    pier.add(box(0.5, 0.38, 0.16, concrete, 0, -0.11, dz));
  }
  pier.add(box(0.54, 0.08, 1.78, concrete, 0, 0.08, 0.84));
  pier.add(box(0.56, 0.022, 1.8, deckSlab, 0, 0.125, 0.84));

  for (const dz of Array.of(0.35, 0.85, 1.35, 1.65)) {
    pier.add(box(0.04, 0.22, 0.07, iron, 0.285, 0.03, dz));
    pier.add(cyl(0.024, 0.028, 0.08, 8, craneYellow, 0.23, 0.17, dz));
  }
  for (const rx of Array.of(-0.16, 0.16)) {
    pier.add(box(0.02, 0.018, 1.66, iron, rx, 0.142, 0.86));
  }

  const craneZ = 0.82;
  for (const lx of Array.of(-0.16, 0.16)) {
    for (const lz of Array.of(craneZ - 0.14, craneZ + 0.14)) {
      pier.add(box(0.034, 0.32, 0.034, craneYellow, lx, 0.3, lz));
    }
  }
  pier.add(box(0.38, 0.04, 0.34, steel, 0, 0.47, craneZ));
  pier.add(box(0.24, 0.17, 0.24, wallWhite, -0.02, 0.57, craneZ - 0.02));
  pier.add(box(0.11, 0.11, 0.1, 0xbae6fd, 0.08, 0.58, craneZ + 0.08, 0x38bdf8));
  const boom = box(0.048, 0.048, 0.62, craneYellow, 0.12, 0.76, craneZ + 0.18);
  boom.rotation.x = -0.58;
  boom.rotation.y = 0.4;
  pier.add(boom);
  pier.add(box(0.012, 0.28, 0.012, iron, 0.25, 0.74, craneZ + 0.4));
  pier.add(box(0.14, 0.11, 0.16, blueAccent, 0.25, 0.56, craneZ + 0.4));

  for (const rz of Array.of(-0.28, -0.1)) {
    pier.add(cyl(0.075, 0.075, 0.22, 12, wallWhite, 0.31, 0.2, rz));
    pier.add(cyl(0.078, 0.078, 0.022, 12, blueAccent, 0.31, 0.26, rz));
  }
  pier.add(cyl(0.016, 0.022, 0.68, 8, steel, 0.38, 0.42, 0.04));
  pier.add(box(0.1, 0.03, 0.04, 0xfef08a, 0.35, 0.75, 0.04, 0xf59e0b));

  return pier;
}
