import * as THREE from "three";
import { box, cyl, pitchedRoof } from "../meshPrimitives.js";

function addMillShutterWindow(parent, x, y, z, frameColor, shutterColor) {
  parent.add(box(0.095, 0.095, 0.022, frameColor, x, y, z));
  parent.add(box(0.072, 0.072, 0.026, 0xfef08a, x, y, z + 0.002, 0xf59e0b));
  parent.add(box(0.022, 0.082, 0.024, shutterColor, x - 0.052, y, z + 0.002));
  parent.add(box(0.022, 0.082, 0.024, shutterColor, x + 0.052, y, z + 0.002));
}

export function buildWaterMill(g) {
  const darkWood = 0x451a03;
  const oakWood = 0x78350f;
  const warmTimber = 0x92400e;
  const plankGold = 0xb45309;
  const plasterWall = 0xfef3c7;
  const roofSlate = 0x334155;
  const roofDark = 0x1e293b;
  const stone = 0x64748b;
  const darkStone = 0x475569;
  const lightStone = 0x94a3b8;
  const iron = 0x1e293b;
  const brass = 0xd97706;
  const waterDeep = 0x0369a1;
  const waterBright = 0x38bdf8;
  const foamWhite = 0xe0f2fe;

  // 1. Двор слева и мельничный канал с каменными берегами справа
  g.add(box(0.5025, 0.03, 0.88, lightStone, -0.18875, 0.015, 0));
  g.add(box(0.305, 0.022, 0.88, waterDeep, 0.26, 0.011, 0));
  g.add(box(0.045, 0.095, 0.88, darkStone, 0.085, 0.0475, 0));
  g.add(box(0.045, 0.095, 0.88, darkStone, 0.435, 0.0475, 0));

  // Каменная запруда сзади со шлюзовым затвором, струя воды и пена в канале
  g.add(box(0.3, 0.145, 0.14, stone, 0.26, 0.0725, -0.365));
  g.add(box(0.28, 0.016, 0.12, waterBright, 0.26, 0.152, -0.365));
  // Шлюзовой деревянный ворот на плотине
  for (const sx of [0.16, 0.36]) {
    g.add(box(0.024, 0.34, 0.024, darkWood, sx, 0.28, -0.35));
  }
  g.add(box(0.24, 0.024, 0.024, darkWood, 0.26, 0.44, -0.35));
  g.add(box(0.14, 0.16, 0.018, oakWood, 0.26, 0.24, -0.35));

  // Струя воды, падающая с лотка на верхние ковши колеса, и пена внизу
  g.add(box(0.11, 0.26, 0.05, waterBright, 0.26, 0.34, 0.01));
  g.add(box(0.085, 0.24, 0.056, foamWhite, 0.26, 0.33, 0.012));
  g.add(box(0.25, 0.016, 0.22, foamWhite, 0.26, 0.028, 0.13));
  g.add(box(0.21, 0.014, 0.16, waterBright, 0.26, 0.025, 0.24));

  // 2. Мостик с перилами через мельничный канал
  const bridgeZ = 0.36;
  g.add(box(0.34, 0.022, 0.12, oakWood, 0.26, 0.106, bridgeZ));
  for (const bz of [bridgeZ - 0.05, bridgeZ + 0.05]) {
    for (const bx of [0.12, 0.26, 0.4]) {
      g.add(box(0.018, 0.075, 0.018, darkWood, bx, 0.15, bz));
    }
    g.add(box(0.32, 0.016, 0.016, darkWood, 0.26, 0.185, bz));
  }

  // 3. Подводящий деревянный лоток на опорах (верхнебойный водовод)
  for (const dz of [-0.36, -0.14]) {
    g.add(box(0.03, 0.44, 0.03, darkWood, 0.185, 0.22, dz));
    g.add(box(0.03, 0.44, 0.03, darkWood, 0.335, 0.22, dz));
    g.add(box(0.19, 0.028, 0.032, darkWood, 0.26, 0.42, dz));
  }
  const flume = new THREE.Group();
  flume.position.set(0.26, 0.46, -0.2);
  flume.rotation.x = 0.09;
  flume.add(box(0.164, 0.024, 0.46, oakWood, 0, 0, 0));
  flume.add(box(0.022, 0.06, 0.46, darkWood, -0.071, 0.042, 0));
  flume.add(box(0.022, 0.06, 0.46, darkWood, 0.071, 0.042, 0));
  flume.add(box(0.116, 0.024, 0.45, waterBright, 0, 0.024, 0));
  for (const fz of [-0.15, 0.15]) {
    flume.add(box(0.176, 0.092, 0.014, iron, 0, 0.03, fz));
  }
  flume.add(box(0.116, 0.09, 0.014, darkWood, 0, 0.082, -0.18));
  flume.add(box(0.016, 0.1, 0.016, brass, 0, 0.165, -0.18));
  g.add(flume);

  // 4. Каменный подклет (жерновой этаж) и фахверковый амбарный ярус
  const mx = -0.15;
  const mz = -0.06;

  g.add(box(0.46, 0.25, 0.56, stone, mx, 0.14, mz));
  for (const dx of [-0.37, 0.07]) {
    for (const dz of [-0.31, 0.19]) {
      g.add(box(0.045, 0.26, 0.055, darkStone, dx, 0.14, dz));
    }
  }
  g.add(box(0.49, 0.034, 0.59, darkStone, mx, 0.275, mz));

  g.add(box(0.47, 0.26, 0.57, plasterWall, mx, 0.42, mz));
  g.add(box(0.495, 0.03, 0.595, darkWood, mx, 0.55, mz));
  for (const dx of [-0.375, -0.15, 0.075]) {
    for (const dz of [-0.335, 0.215]) {
      g.add(box(0.034, 0.27, 0.034, darkWood, dx, 0.42, dz));
    }
  }

  // Окна со ставнями без крестов (спереди и сбоку)
  addMillShutterWindow(g, -0.26, 0.43, 0.225, darkWood, plankGold);

  g.add(box(0.024, 0.095, 0.095, darkWood, -0.388, 0.43, -0.06));
  g.add(box(0.028, 0.072, 0.072, 0xfef08a, -0.39, 0.43, -0.06, 0xf59e0b));

  // 5. Крыша, мезонин и ветровые доски (причелины) на переднем фронтоне
  g.add(pitchedRoof(0.55, 0.34, 0.64, roofSlate, mx, 0.56, mz));
  g.add(box(0.038, 0.038, 0.66, darkWood, mx, 0.9, mz));
  for (const [sx, rot] of [
    [-0.29, 0.88],
    [-0.01, -0.88],
  ]) {
    const barge = box(0.43, 0.024, 0.028, darkWood, sx, 0.735, 0.255);
    barge.rotation.z = rot;
    g.add(barge);
  }

  g.add(box(0.14, 0.13, 0.16, plasterWall, -0.28, 0.68, -0.06));
  const dormerRoof = pitchedRoof(
    0.18,
    0.08,
    0.18,
    roofDark,
    -0.28,
    0.745,
    -0.06,
  );
  dormerRoof.rotation.y = Math.PI / 2;
  g.add(dormerRoof);
  g.add(box(0.024, 0.065, 0.065, 0xfef08a, -0.352, 0.68, -0.06, 0xf59e0b));

  // 6. Засыпной люк, кран-балка и мешок зерна на тросе
  g.add(box(0.15, 0.15, 0.026, darkWood, -0.06, 0.43, 0.225));
  g.add(box(0.12, 0.12, 0.03, oakWood, -0.06, 0.43, 0.228));
  g.add(box(0.036, 0.036, 0.19, darkWood, -0.06, 0.68, 0.29));
  const pulley = cyl(0.024, 0.024, 0.02, 10, iron, -0.06, 0.65, 0.36);
  pulley.rotation.z = Math.PI / 2;
  g.add(pulley);
  g.add(box(0.012, 0.14, 0.012, iron, -0.06, 0.57, 0.36));
  g.add(cyl(0.038, 0.044, 0.095, 8, plasterWall, -0.06, 0.47, 0.36));
  g.add(cyl(0.041, 0.041, 0.012, 8, oakWood, -0.06, 0.495, 0.36));

  // 7. Помост, окованные двери, запасные жёрнова и мешки с мукой
  g.add(box(0.42, 0.05, 0.16, plankGold, -0.16, 0.055, 0.305));
  g.add(box(0.16, 0.028, 0.065, oakWood, -0.26, 0.044, 0.42));

  for (const pz of [0.24, 0.37]) {
    g.add(box(0.018, 0.09, 0.018, darkWood, 0.035, 0.125, pz));
  }
  g.add(box(0.018, 0.016, 0.15, darkWood, 0.035, 0.165, 0.305));

  g.add(box(0.16, 0.185, 0.022, oakWood, -0.26, 0.1725, 0.226));
  g.add(box(0.016, 0.185, 0.026, darkWood, -0.26, 0.1725, 0.228));
  for (const hy of [0.13, 0.215]) {
    g.add(box(0.13, 0.014, 0.028, iron, -0.26, hy, 0.228));
  }
  const canopy = box(0.22, 0.022, 0.1, roofDark, -0.26, 0.28, 0.26);
  canopy.rotation.x = 0.22;
  g.add(canopy);

  // Запасные каменные жёрнова у стены подклета
  const millstoneBig = cyl(
    0.11,
    0.11,
    0.045,
    16,
    lightStone,
    -0.39,
    0.14,
    -0.02,
  );
  millstoneBig.rotation.z = Math.PI / 2 - 0.16;
  g.add(millstoneBig);
  const millstoneHole = cyl(
    0.028,
    0.028,
    0.052,
    10,
    darkStone,
    -0.39,
    0.14,
    -0.02,
  );
  millstoneHole.rotation.z = Math.PI / 2 - 0.16;
  g.add(millstoneHole);

  const millstoneSmall = cyl(
    0.075,
    0.075,
    0.038,
    14,
    stone,
    -0.395,
    0.105,
    -0.18,
  );
  millstoneSmall.rotation.z = Math.PI / 2 - 0.22;
  g.add(millstoneSmall);

  // Мешки с мукой и зерном на помосте
  for (const [sx, sz, h, col] of [
    [-0.03, 0.3, 0.11, 0xffffff],
    [-0.12, 0.33, 0.1, plasterWall],
    [-0.05, 0.36, 0.095, 0xfde68a],
  ]) {
    g.add(cyl(0.044, 0.052, h, 8, col, sx, 0.082 + h * 0.5, sz));
    g.add(cyl(0.047, 0.047, 0.012, 8, oakWood, sx, 0.082 + h * 0.72, sz));
  }

  // 8. Массивный дубовый вал и наливное водяное колесо с корытцами-ковшами (rotor)
  const axle = cyl(0.042, 0.042, 0.3, 10, darkWood, 0.17, 0.23, 0.02);
  axle.rotation.z = Math.PI / 2;
  g.add(axle);
  const axleBand = cyl(0.046, 0.046, 0.02, 10, iron, 0.15, 0.23, 0.02);
  axleBand.rotation.z = Math.PI / 2;
  g.add(axleBand);

  const rotor = new THREE.Group();
  rotor.position.set(0.26, 0.23, 0.02);
  for (let i = 0; i < 10; i++) {
    const spoke = new THREE.Group();
    spoke.rotation.x = (i * Math.PI) / 5;
    spoke.add(box(0.035, 0.52, 0.024, oakWood, 0, 0, 0));
    // Корытце-ковш наливного колеса
    const bucket = box(0.145, 0.022, 0.072, plankGold, 0, 0.255, 0.012);
    bucket.rotation.x = 0.28;
    spoke.add(bucket);
    rotor.add(spoke);
  }
  for (const ox of [-0.06, 0.06]) {
    const rim = cyl(0.26, 0.26, 0.022, 18, darkWood, ox, 0, 0);
    rim.rotation.z = Math.PI / 2;
    rotor.add(rim);

    const innerRim = cyl(0.21, 0.21, 0.018, 18, warmTimber, ox, 0, 0);
    innerRim.rotation.z = Math.PI / 2;
    rotor.add(innerRim);
  }

  g.add(rotor);
  g.userData.rotor = rotor;
  g.userData.rotorAxis = "x";

  return 0.96;
}
