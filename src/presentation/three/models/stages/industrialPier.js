import * as THREE from "three";
import { box, cyl, pitchedRoof } from "../../meshPrimitives.js";

export function buildIndustrialPier() {
  const pier = new THREE.Group();
  const stoneQuay = 0x475569;
  const stoneTrim = 0x94a3b8;
  const brick = 0x991b1b;
  const darkBrick = 0x7f1d1d;
  const iron = 0x1e293b;
  const steel = 0x334155;
  const brass = 0xd97706;
  const timber = 0x78350f;

  pier.add(box(0.9, 0.07, 0.52, stoneQuay, 0, 0.035, -0.2));
  pier.add(box(0.92, 0.025, 0.54, stoneTrim, 0, 0.075, -0.2));

  pier.add(box(0.54, 0.34, 0.4, brick, -0.15, 0.25, -0.22));
  for (const dx of Array.of(-0.4, -0.15, 0.1)) {
    pier.add(box(0.045, 0.35, 0.43, darkBrick, dx, 0.25, -0.22));
  }
  pier.add(pitchedRoof(0.6, 0.2, 0.46, steel, -0.15, 0.42, -0.22));
  pier.add(box(0.28, 0.06, 0.12, iron, -0.15, 0.62, -0.22));

  pier.add(box(0.18, 0.22, 0.025, iron, -0.15, 0.19, -0.425));
  pier.add(box(0.16, 0.02, 0.03, brass, -0.15, 0.28, -0.425));
  pier.add(box(0.1, 0.11, 0.025, 0xfef08a, 0.125, 0.27, -0.22, 0xf59e0b));

  for (const dz of Array.of(0.18, 0.68, 1.18, 1.66)) {
    pier.add(box(0.46, 0.38, 0.18, stoneQuay, 0, -0.11, dz));
  }
  pier.add(box(0.5, 0.07, 1.76, stoneQuay, 0, 0.075, 0.84));
  pier.add(box(0.52, 0.022, 1.78, stoneTrim, 0, 0.115, 0.84));

  for (const dz of Array.of(0.35, 0.85, 1.35, 1.65)) {
    pier.add(box(0.035, 0.24, 0.06, timber, 0.265, 0.02, dz));
    pier.add(cyl(0.024, 0.03, 0.08, 8, iron, 0.21, 0.16, dz));
    pier.add(cyl(0.032, 0.032, 0.015, 8, iron, 0.21, 0.2, dz));
  }

  for (const rx of Array.of(-0.14, 0.14)) {
    pier.add(box(0.018, 0.018, 1.64, iron, rx, 0.132, 0.86));
  }

  const craneZ = 0.78;
  for (const lx of Array.of(-0.14, 0.14)) {
    for (const lz of Array.of(craneZ - 0.13, craneZ + 0.13)) {
      pier.add(box(0.032, 0.26, 0.032, steel, lx, 0.26, lz));
    }
  }
  pier.add(box(0.34, 0.035, 0.32, iron, 0, 0.4, craneZ));
  pier.add(box(0.22, 0.16, 0.22, brick, -0.02, 0.495, craneZ - 0.02));
  pier.add(box(0.24, 0.02, 0.24, steel, -0.02, 0.58, craneZ - 0.02));
  pier.add(cyl(0.016, 0.02, 0.18, 8, iron, -0.08, 0.66, craneZ - 0.08));

  const boom = box(0.045, 0.045, 0.56, brass, 0.11, 0.64, craneZ + 0.18);
  boom.rotation.x = -0.52;
  boom.rotation.y = 0.42;
  pier.add(boom);

  pier.add(box(0.012, 0.26, 0.012, iron, 0.23, 0.62, craneZ + 0.38));
  pier.add(box(0.13, 0.11, 0.13, timber, 0.23, 0.45, craneZ + 0.38));

  pier.add(box(0.22, 0.07, 0.18, stoneTrim, 0.27, 0.12, -0.18));
  pier.add(box(0.18, 0.06, 0.14, 0x18181b, 0.27, 0.17, -0.18));

  pier.add(box(0.16, 0.06, 0.24, stoneTrim, -0.14, 0.16, 0.24));
  pier.add(box(0.14, 0.05, 0.2, timber, -0.14, 0.21, 0.24));

  return pier;
}
