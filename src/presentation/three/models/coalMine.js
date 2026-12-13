import * as THREE from "three";
import { box, cyl, pitchedRoof } from "../meshPrimitives.js";

export function buildCoalMine(g) {
  const beam = 0x451a03;
  const oak = 0x78350f;
  const rockDark = 0x334155;
  const rockMid = 0x475569;
  const coalBlack = 0x18181b;
  const coalGloss = 0x27272a;
  const ironFrame = 0x1e293b;

  g.add(box(0.88, 0.03, 0.88, 0x3f3f46, 0, 0.015, 0));

  g.add(box(0.86, 0.46, 0.46, rockDark, 0, 0.24, -0.19));
  g.add(box(0.6, 0.34, 0.34, rockMid, -0.11, 0.55, -0.23));
  g.add(box(0.36, 0.24, 0.26, rockDark, -0.2, 0.78, -0.25));

  g.add(box(0.22, 0.22, 0.05, coalBlack, -0.27, 0.2, 0.048));
  g.add(box(0.16, 0.14, 0.05, coalGloss, -0.25, 0.4, -0.032));
  g.add(box(0.2, 0.2, 0.05, coalBlack, 0.29, 0.2, 0.048));

  for (const dx of [-0.07, 0.21]) {
    for (const dz of [-0.04, 0.16]) {
      g.add(box(0.032, 0.76, 0.032, ironFrame, dx, 0.39, dz));
    }
  }
  g.add(box(0.32, 0.035, 0.24, ironFrame, 0.07, 0.76, 0.06));
  g.add(pitchedRoof(0.36, 0.12, 0.28, 0x334155, 0.07, 0.78, 0.06));

  const rotor = new THREE.Group();
  rotor.position.set(0.07, 0.68, 0.06);
  const wheelRim = cyl(0.11, 0.11, 0.024, 14, 0x64748b, 0, 0, 0);
  wheelRim.rotation.z = Math.PI / 2;
  rotor.add(wheelRim);
  rotor.add(box(0.03, 0.2, 0.018, ironFrame, 0, 0, 0));
  rotor.add(box(0.026, 0.018, 0.2, ironFrame, 0, 0, 0));
  g.add(rotor);
  g.userData.rotor = rotor;
  g.userData.rotorAxis = "x";

  g.add(box(0.24, 0.26, 0.18, 0x09090b, 0.07, 0.15, 0.06));
  g.add(box(0.04, 0.05, 0.04, 0xfef08a, 0.07, 0.28, 0.16, 0xf59e0b));

  for (let z = 0.16; z <= 0.42; z += 0.065) {
    g.add(box(0.22, 0.014, 0.024, beam, 0.07, 0.037, z));
  }
  g.add(box(0.018, 0.02, 0.32, 0x94a3b8, 0.01, 0.054, 0.28));
  g.add(box(0.018, 0.02, 0.32, 0x94a3b8, 0.13, 0.054, 0.28));

  g.add(box(0.17, 0.11, 0.2, 0x475569, 0.07, 0.11, 0.31));
  g.add(box(0.14, 0.05, 0.16, coalBlack, 0.07, 0.18, 0.31));
  g.add(box(0.09, 0.04, 0.1, coalGloss, 0.07, 0.21, 0.31));

  g.add(box(0.2, 0.22, 0.24, 0x991b1b, 0.33, 0.13, 0.12));
  g.add(pitchedRoof(0.24, 0.1, 0.28, 0x334155, 0.33, 0.24, 0.12));
  g.add(cyl(0.025, 0.03, 0.34, 8, ironFrame, 0.37, 0.42, 0.06));

  g.add(box(0.24, 0.1, 0.2, oak, -0.27, 0.07, 0.29));
  g.add(box(0.2, 0.08, 0.16, coalBlack, -0.27, 0.13, 0.29));
  g.add(box(0.13, 0.06, 0.11, coalGloss, -0.27, 0.18, 0.29));

  g.userData.chimneys = [{ x: 0.37, y: 0.62, z: 0.06, color: "dark" }];
  return 0.94;
}
