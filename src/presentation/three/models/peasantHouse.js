import * as THREE from "three";
import { box, pitchedRoof } from "../meshPrimitives.js";

export function buildPeasantHouse(g, seed = 0) {
  const variant = seed % 3;
  const houseGroup = new THREE.Group();
  const roofColors = [0xa16207, 0x9a3412, 0x78350f];
  const roofColor = roofColors[variant];

  houseGroup.add(box(0.56, 0.1, 0.48, 0x64748b, -0.06, 0.05, -0.08));
  houseGroup.add(box(0.52, 0.36, 0.44, 0xf8fafc, -0.06, 0.28, -0.08));

  const beamColor = 0x451a03;
  houseGroup.add(box(0.54, 0.035, 0.46, beamColor, -0.06, 0.28, -0.08));
  houseGroup.add(box(0.54, 0.035, 0.46, beamColor, -0.06, 0.44, -0.08));
  for (const dx of [-0.31, -0.06, 0.19]) {
    for (const dz of [-0.29, 0.13]) {
      houseGroup.add(box(0.035, 0.36, 0.035, beamColor, dx, 0.28, dz));
    }
  }

  houseGroup.add(
    pitchedRoof(0.62, 0.32, 0.54, roofColor, -0.06, 0.46, -0.08),
  );
  houseGroup.add(box(0.04, 0.04, 0.56, beamColor, -0.06, 0.78, -0.08));

  houseGroup.add(box(0.11, 0.34, 0.11, 0x475569, 0.12, 0.65, -0.18));
  houseGroup.add(box(0.14, 0.03, 0.14, 0x334155, 0.12, 0.82, -0.18));

  houseGroup.add(box(0.12, 0.24, 0.03, 0x78350f, -0.14, 0.22, 0.14));
  houseGroup.add(box(0.18, 0.05, 0.1, 0x94a3b8, -0.14, 0.05, 0.19));

  houseGroup.add(box(0.1, 0.1, 0.03, 0xfef08a, 0.06, 0.32, 0.14, 0xf59e0b));
  houseGroup.add(box(0.03, 0.11, 0.1, 0xfef08a, -0.32, 0.32, -0.08, 0xf59e0b));

  houseGroup.add(box(0.2, 0.24, 0.32, 0x92400e, 0.28, 0.12, -0.1));
  houseGroup.add(box(0.24, 0.03, 0.36, 0x57534e, 0.28, 0.25, -0.1));

  houseGroup.add(box(0.32, 0.04, 0.2, 0x713f12, 0.16, 0.02, 0.28));
  houseGroup.add(box(0.26, 0.05, 0.05, 0x4d7c0f, 0.16, 0.05, 0.24));
  houseGroup.add(box(0.26, 0.05, 0.05, 0x4d7c0f, 0.16, 0.05, 0.33));
  houseGroup.add(box(0.76, 0.09, 0.025, 0x92400e, 0, 0.045, 0.41));
  houseGroup.add(box(0.025, 0.09, 0.34, 0x92400e, 0.38, 0.045, 0.24));

  const rotations = [0, Math.PI / 2, -Math.PI / 2];
  houseGroup.rotation.y = rotations[variant];
  g.add(houseGroup);

  return 0.92;
}
