import * as THREE from "three";
import { box, cyl, pitchedRoof } from "../meshPrimitives.js";

export function buildPaperMill(g) {
  const beam = 0x451a03;
  const oak = 0x78350f;
  const plank = 0xb45309;
  const stone = 0x64748b;
  const darkStone = 0x475569;
  const roof = 0x0d9488;

  // 1. Двор и приводной канал с каменной стенкой (справа)
  g.add(box(0.56, 0.03, 0.88, 0xcbd5e1, -0.16, 0.015, 0));
  g.add(box(0.32, 0.022, 0.88, 0x0369a1, 0.28, 0.011, 0));
  g.add(box(0.22, 0.014, 0.24, 0xe0f2fe, 0.28, 0.025, 0.08));
  g.add(box(0.04, 0.075, 0.88, darkStone, 0.12, 0.038, 0));

  // 2. Каменный нижний ярус и фахверковый сушильный чердак с жалюзи
  g.add(box(0.5, 0.2, 0.5, stone, -0.14, 0.115, -0.12));
  g.add(box(0.48, 0.26, 0.48, 0xf1f5f9, -0.14, 0.345, -0.12));
  for (const ky of [0.22, 0.47]) {
    g.add(box(0.51, 0.032, 0.51, beam, -0.14, ky, -0.12));
  }
  for (const dx of [-0.37, -0.14, 0.09]) {
    for (const dz of [-0.35, 0.11]) {
      g.add(box(0.032, 0.27, 0.032, beam, dx, 0.345, dz));
    }
  }
  // Вентиляционные щели сушильного яруса
  for (const dx of [-0.25, -0.02]) {
    g.add(box(0.11, 0.12, 0.02, 0x334155, dx, 0.35, 0.125));
    for (const ly of [0.31, 0.35, 0.39]) {
      g.add(box(0.115, 0.014, 0.026, oak, dx, ly, 0.128));
    }
  }

  g.add(pitchedRoof(0.56, 0.28, 0.56, roof, -0.14, 0.48, -0.12));
  g.add(box(0.032, 0.032, 0.58, beam, -0.14, 0.76, -0.12));
  g.add(box(0.12, 0.18, 0.025, oak, -0.24, 0.12, 0.135));

  // 3. Черпальный чан с белой бумажной массой (по центру спереди)
  g.add(cyl(0.105, 0.095, 0.15, 12, oak, 0.0, 0.1, 0.24));
  g.add(cyl(0.11, 0.11, 0.018, 12, 0x334155, 0.0, 0.07, 0.24));
  g.add(cyl(0.09, 0.09, 0.01, 12, 0xf8fafc, 0.0, 0.178, 0.24));

  // 4. Вешала с просушиваемыми листами и стопки готовой бумаги (слева спереди)
  for (const dx of [-0.36, -0.14]) {
    g.add(box(0.025, 0.26, 0.025, beam, dx, 0.15, 0.28));
  }
  g.add(box(0.25, 0.022, 0.022, oak, -0.25, 0.27, 0.28));
  for (const dx of [-0.3, -0.2]) {
    g.add(box(0.075, 0.14, 0.012, 0xffffff, dx, 0.19, 0.28));
  }

  g.add(box(0.24, 0.025, 0.16, plank, -0.22, 0.04, 0.38));
  g.add(box(0.095, 0.08, 0.12, 0xffffff, -0.27, 0.09, 0.38));
  g.add(box(0.095, 0.065, 0.12, 0xfef3c7, -0.16, 0.082, 0.38));

  // 5. Вал и водяное колесо толчеи тряпья (крутится по X)
  const axle = cyl(0.036, 0.036, 0.28, 8, beam, 0.19, 0.21, -0.06);
  axle.rotation.z = Math.PI / 2;
  g.add(axle);

  const rotor = new THREE.Group();
  rotor.position.set(0.28, 0.21, -0.06);
  for (let i = 0; i < 8; i++) {
    const spoke = new THREE.Group();
    spoke.rotation.x = (i * Math.PI) / 4;
    spoke.add(box(0.032, 0.44, 0.022, oak, 0, 0, 0));
    spoke.add(box(0.13, 0.022, 0.065, plank, 0, 0.22, 0));
    rotor.add(spoke);
  }
  for (const ox of [-0.05, 0.05]) {
    const rim = cyl(0.22, 0.22, 0.02, 16, beam, ox, 0, 0);
    rim.rotation.z = Math.PI / 2;
    rotor.add(rim);
  }

  g.add(rotor);
  g.userData.rotor = rotor;
  g.userData.rotorAxis = "x";

  return 0.84;
}
