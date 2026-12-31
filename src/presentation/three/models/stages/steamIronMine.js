import * as THREE from "three";
import { box, cyl, pitchedRoof } from "../../meshPrimitives.js";

export function buildSteamIronMine() {
  const m = new THREE.Group();
  const iron = 0x1e293b;
  const steel = 0x475569;
  const brick = 0x991b1b;

  m.add(box(0.88, 0.03, 0.88, 0x475569, 0, 0.015, 0));

  m.add(box(0.86, 0.44, 0.46, 0x475569, 0, 0.23, -0.19));
  m.add(box(0.6, 0.34, 0.34, 0x64748b, -0.11, 0.54, -0.23));
  m.add(box(0.36, 0.24, 0.26, 0x334155, -0.2, 0.78, -0.25));
  m.add(box(0.18, 0.22, 0.055, 0x9a3412, -0.28, 0.2, 0.048));
  m.add(box(0.16, 0.2, 0.055, 0xb45309, 0.3, 0.2, 0.048));

  for (const dx of Array.of(-0.07, 0.21)) {
    for (const dz of Array.of(-0.04, 0.16)) {
      m.add(box(0.032, 0.74, 0.032, iron, dx, 0.38, dz));
    }
  }
  m.add(box(0.32, 0.035, 0.24, iron, 0.07, 0.75, 0.06));
  m.add(pitchedRoof(0.36, 0.12, 0.28, steel, 0.07, 0.77, 0.06));

  const indRotor = new THREE.Group();
  indRotor.position.set(0.07, 0.67, 0.06);
  const sheave = cyl(0.1, 0.1, 0.024, 14, 0xd97706, 0, 0, 0);
  sheave.rotation.z = Math.PI / 2;
  indRotor.add(sheave);
  indRotor.add(box(0.028, 0.18, 0.018, iron, 0, 0, 0));
  indRotor.add(box(0.028, 0.018, 0.18, iron, 0, 0, 0));
  m.add(indRotor);

  m.add(box(0.26, 0.28, 0.18, 0x0f172a, 0.07, 0.16, 0.06));
  m.add(box(0.32, 0.045, 0.2, 0x94a3b8, 0.07, 0.31, 0.07));

  m.add(box(0.22, 0.24, 0.26, brick, 0.33, 0.14, 0.12));
  m.add(pitchedRoof(0.26, 0.1, 0.3, steel, 0.33, 0.26, 0.12));
  m.add(cyl(0.025, 0.032, 0.36, 8, iron, 0.37, 0.44, 0.06));

  for (let z = 0.16; z <= 0.42; z += 0.065) {
    m.add(box(0.22, 0.014, 0.024, 0x451a03, 0.07, 0.032, z));
  }
  m.add(box(0.018, 0.02, 0.32, 0x94a3b8, 0.01, 0.045, 0.28));
  m.add(box(0.018, 0.02, 0.32, 0x94a3b8, 0.13, 0.045, 0.28));

  m.add(box(0.18, 0.12, 0.2, steel, 0.07, 0.11, 0.31));
  m.add(box(0.15, 0.05, 0.16, 0xb45309, 0.07, 0.18, 0.31));
  m.add(box(0.1, 0.04, 0.11, 0xd97706, 0.07, 0.21, 0.31));

  m.add(box(0.24, 0.1, 0.2, steel, -0.27, 0.07, 0.29));
  m.add(box(0.2, 0.07, 0.16, 0x9a3412, -0.27, 0.13, 0.29));
  m.add(box(0.14, 0.05, 0.11, 0xc2410c, -0.27, 0.175, 0.29));

  return { group: m, rotor: indRotor };
}
