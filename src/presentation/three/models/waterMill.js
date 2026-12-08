import * as THREE from "three";
import { box, cyl, pitchedRoof } from "../meshPrimitives.js";

export function buildWaterMill(g) {
  const beam = 0x451a03;
  const oak = 0x78350f;
  const timber = 0x92400e;

  // 1. Береговой двор и мельничный омут с подводящим лотком (справа)
  g.add(box(0.56, 0.03, 0.88, 0x94a3b8, -0.16, 0.015, 0));
  g.add(box(0.32, 0.024, 0.88, 0x0284c7, 0.28, 0.012, 0));
  g.add(box(0.32, 0.012, 0.42, 0x38bdf8, 0.28, 0.026, 0.2));

  // Деревянный жёлоб, подающий воду сверху на колесо
  g.add(box(0.03, 0.34, 0.03, beam, 0.28, 0.19, -0.34));
  g.add(box(0.14, 0.04, 0.44, oak, 0.28, 0.36, -0.2));
  g.add(box(0.1, 0.016, 0.42, 0x38bdf8, 0.28, 0.382, -0.2));

  // 2. Каменный цоколь и фахверковый амбар мельника
  g.add(box(0.5, 0.14, 0.54, 0x64748b, -0.14, 0.09, -0.06));
  g.add(box(0.46, 0.34, 0.5, 0xf1f5f9, -0.14, 0.33, -0.06));
  g.add(box(0.48, 0.035, 0.52, beam, -0.14, 0.33, -0.06));
  g.add(box(0.48, 0.035, 0.52, beam, -0.14, 0.49, -0.06));
  for (const dx of [-0.36, -0.14, 0.08]) {
    for (const dz of [-0.3, 0.18]) {
      g.add(box(0.035, 0.35, 0.035, beam, dx, 0.33, dz));
    }
  }

  g.add(pitchedRoof(0.56, 0.28, 0.58, 0xb45309, -0.14, 0.5, -0.06));
  g.add(box(0.035, 0.035, 0.6, beam, -0.14, 0.78, -0.06));

  g.add(box(0.12, 0.22, 0.03, oak, -0.22, 0.24, 0.195));
  g.add(box(0.1, 0.1, 0.03, 0xfef08a, -0.02, 0.35, 0.195, 0xf59e0b));

  // 3. Мешки с зерном и мукой у входа
  g.add(cyl(0.052, 0.06, 0.12, 8, 0xfef3c7, -0.32, 0.09, 0.3));
  g.add(cyl(0.052, 0.06, 0.11, 8, 0xfde68a, -0.2, 0.085, 0.33));

  // 4. Вал и вертикальное наливное водяное колесо над омутом
  const axle = cyl(0.032, 0.032, 0.28, 8, beam, 0.18, 0.22, 0);
  axle.rotation.z = Math.PI / 2;
  g.add(axle);

  const rotor = new THREE.Group();
  rotor.position.set(0.28, 0.22, 0);
  for (let i = 0; i < 8; i++) {
    const angle = (i * Math.PI) / 4;
    const spoke = new THREE.Group();
    spoke.rotation.x = angle;
    spoke.add(box(0.035, 0.42, 0.025, oak, 0, 0, 0));
    spoke.add(box(0.13, 0.025, 0.065, timber, 0, 0.21, 0));
    rotor.add(spoke);
  }
  const rim = cyl(0.21, 0.21, 0.1, 16, beam, 0, 0, 0);
  rim.rotation.z = Math.PI / 2;
  rotor.add(rim);

  g.add(rotor);
  g.userData.rotor = rotor;
  g.userData.rotorAxis = "x";

  return 0.88;
}
