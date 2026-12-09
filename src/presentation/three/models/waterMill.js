import * as THREE from "three";
import { box, cyl, pitchedRoof } from "../meshPrimitives.js";

export function buildWaterMill(g) {
  const beam = 0x451a03;
  const oak = 0x78350f;
  const timber = 0x92400e;
  const plank = 0xb45309;
  const stone = 0x64748b;
  const darkStone = 0x475569;

  // 1. Мельничный канал с каменной стенкой и пеной под колесом (справа)
  g.add(box(0.52, 0.03, 0.88, 0x94a3b8, -0.18, 0.015, 0));
  g.add(box(0.36, 0.022, 0.88, 0x0369a1, 0.26, 0.011, 0));
  g.add(box(0.04, 0.08, 0.88, darkStone, 0.09, 0.04, 0));
  g.add(box(0.24, 0.014, 0.22, 0xe0f2fe, 0.26, 0.026, 0.16));
  g.add(box(0.18, 0.012, 0.28, 0x38bdf8, 0.26, 0.024, 0.3));

  // 2. Высокий подводящий лоток на козлах (наливная мельница)
  for (const dz of [-0.36, -0.14]) {
    g.add(box(0.03, 0.44, 0.03, beam, 0.19, 0.22, dz));
    g.add(box(0.03, 0.44, 0.03, beam, 0.33, 0.22, dz));
    g.add(box(0.18, 0.028, 0.03, beam, 0.26, 0.42, dz));
  }
  const flume = new THREE.Group();
  flume.position.set(0.26, 0.46, -0.2);
  flume.rotation.x = 0.09;
  flume.add(box(0.16, 0.025, 0.46, oak, 0, 0, 0));
  flume.add(box(0.022, 0.065, 0.46, beam, -0.07, 0.035, 0));
  flume.add(box(0.022, 0.065, 0.46, beam, 0.07, 0.035, 0));
  flume.add(box(0.11, 0.02, 0.45, 0x38bdf8, 0, 0.028, 0));
  g.add(flume);

  // 3. Каменный подклет (жерновая) + дощатый верхний амбар (без белых стен)
  g.add(box(0.46, 0.26, 0.56, stone, -0.15, 0.14, -0.06));
  g.add(box(0.48, 0.035, 0.58, darkStone, -0.15, 0.275, -0.06));

  g.add(box(0.44, 0.26, 0.54, timber, -0.15, 0.42, -0.06));
  for (const dx of [-0.36, 0.06]) {
    for (const dz of [-0.32, 0.2]) {
      g.add(box(0.038, 0.27, 0.038, beam, dx, 0.42, dz));
    }
  }

  // Крутая тёмно-сланцевая крыша
  g.add(pitchedRoof(0.52, 0.34, 0.62, 0x334155, -0.15, 0.55, -0.06));
  g.add(box(0.035, 0.035, 0.64, beam, -0.15, 0.89, -0.06));

  // 4. Люк подачи зерна и кран-балка на переднем фронтоне
  g.add(box(0.14, 0.14, 0.025, beam, -0.15, 0.43, 0.215));
  g.add(box(0.035, 0.035, 0.16, beam, -0.15, 0.66, 0.28));
  g.add(box(0.012, 0.15, 0.012, 0x1e293b, -0.15, 0.57, 0.34));
  g.add(cyl(0.04, 0.045, 0.09, 8, 0xfef3c7, -0.15, 0.47, 0.34));

  // 5. Погрузочный помост, запасной жёрнов и мешки с мукой
  g.add(box(0.42, 0.06, 0.18, plank, -0.16, 0.06, 0.31));
  g.add(box(0.14, 0.19, 0.025, oak, -0.26, 0.18, 0.222));

  const millstone = cyl(0.11, 0.11, 0.045, 14, 0xcbd5e1, -0.39, 0.14, -0.04);
  millstone.rotation.z = Math.PI / 2 - 0.16;
  g.add(millstone);
  const millstoneHole = cyl(0.028, 0.028, 0.052, 10, 0x334155, -0.39, 0.14, -0.04);
  millstoneHole.rotation.z = Math.PI / 2 - 0.16;
  g.add(millstoneHole);

  g.add(cyl(0.048, 0.056, 0.11, 8, 0xfef3c7, -0.02, 0.14, 0.31));
  g.add(cyl(0.048, 0.056, 0.1, 8, 0xfde68a, -0.11, 0.135, 0.34));

  // 6. Толстый дубовый вал и крупное ковшовое колесо (крутится по X)
  const axle = cyl(0.042, 0.042, 0.3, 8, beam, 0.17, 0.23, 0.02);
  axle.rotation.z = Math.PI / 2;
  g.add(axle);

  const rotor = new THREE.Group();
  rotor.position.set(0.26, 0.23, 0.02);
  for (let i = 0; i < 10; i++) {
    const spoke = new THREE.Group();
    spoke.rotation.x = (i * Math.PI) / 5;
    spoke.add(box(0.035, 0.52, 0.024, oak, 0, 0, 0));
    spoke.add(box(0.15, 0.024, 0.075, plank, 0, 0.26, 0));
    rotor.add(spoke);
  }
  for (const ox of [-0.06, 0.06]) {
    const rim = cyl(0.26, 0.26, 0.022, 18, beam, ox, 0, 0);
    rim.rotation.z = Math.PI / 2;
    rotor.add(rim);
  }

  g.add(rotor);
  g.userData.rotor = rotor;
  g.userData.rotorAxis = "x";

  return 0.96;
}
