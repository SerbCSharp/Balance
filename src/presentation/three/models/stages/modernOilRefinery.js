import * as THREE from "three";
import { box, cyl, pitchedRoof } from "../../meshPrimitives.js";

export function buildModernOilRefinery() {
  const m = new THREE.Group();
  const concrete = 0x64748b;
  const steel = 0x475569;
  const iron = 0x1e293b;
  const silver = 0xcbd5e1;
  const orange = 0xea580c;
  const blue = 0x1d4ed8;

  m.add(box(0.9, 0.03, 0.9, concrete, 0, 0.015, 0));

  m.add(cyl(0.085, 0.095, 0.88, 16, silver, -0.28, 0.47, -0.18));
  m.add(cyl(0.068, 0.075, 0.72, 16, silver, -0.1, 0.39, -0.22));

  for (const py of Array.of(0.38, 0.68)) {
    m.add(cyl(0.125, 0.125, 0.018, 14, iron, -0.28, py, -0.18));
  }
  m.add(cyl(0.105, 0.105, 0.018, 14, iron, -0.1, 0.54, -0.22));

  const topPipe = cyl(0.018, 0.018, 0.22, 8, orange, -0.19, 0.72, -0.2);
  topPipe.rotation.z = Math.PI / 2;
  m.add(topPipe);

  const midPipe = cyl(0.022, 0.022, 0.48, 8, steel, -0.02, 0.34, -0.14);
  midPipe.rotation.z = Math.PI / 2;
  m.add(midPipe);

  m.add(cyl(0.024, 0.042, 0.96, 10, iron, 0.33, 0.51, -0.26));
  m.add(cyl(0.045, 0.03, 0.09, 10, 0xf97316, 0.33, 1.03, -0.26));
  m.add(cyl(0.025, 0.018, 0.07, 10, 0xfef08a, 0.33, 1.07, -0.26));

  m.add(box(0.46, 0.34, 0.42, 0xf1f5f9, 0.17, 0.2, 0.02));
  m.add(pitchedRoof(0.5, 0.16, 0.46, blue, 0.17, 0.37, 0.02));
  m.add(box(0.14, 0.18, 0.025, iron, 0.08, 0.13, 0.235));
  m.add(box(0.14, 0.1, 0.025, 0xbae6fd, 0.26, 0.24, 0.235, 0x38bdf8));

  m.add(cyl(0.13, 0.13, 0.28, 14, iron, -0.26, 0.17, 0.24));
  m.add(cyl(0.134, 0.134, 0.025, 14, orange, -0.26, 0.24, 0.24));

  m.add(box(0.32, 0.025, 0.18, 0x78350f, 0.18, 0.042, 0.34));
  for (const [bx, by, col] of Array.of(
    Array.of(0.1, 0.085, 0xffffff),
    Array.of(0.24, 0.085, 0x38bdf8),
    Array.of(0.17, 0.14, 0xffffff),
  )) {
    m.add(box(0.11, 0.05, 0.13, col, bx, by, 0.34));
  }

  return m;
}
