import * as THREE from "three";
import { box, cyl } from "../../meshPrimitives.js";
import { buildCoppiRoof } from "../../prefabs/era2Prefabs.js";

export function buildMedievalSandQuarry() {
  // Архитектура II эпохи (Ренессанс — Венецианский карьер и промывочный двор кварцевого песка XVI века)
  const m = new THREE.Group();
  const darkWood = 0x451a03;
  const oakWood = 0x78350f;
  const warmTimber = 0x92400e;
  const plankGold = 0xb45309;
  const sandGround = 0xca8a04;
  const sandBank = 0xeab308;
  const sandMid = 0xfacc15;
  const quartzWhite = 0xfef9c3;
  const pureQuartz = 0xffffff;
  const stone = 0x64748b;
  const darkStone = 0x475569;
  const travertine = 0xcbd5e1;
  const limePlaster = 0xfef3c7;
  const coppiTile = 0xb91c1c;
  const coppiDark = 0x991b1b;
  const waterDeep = 0x0369a1;
  const waterBright = 0x38bdf8;
  const iron = 0x1e293b;
  const brass = 0xd97706;

  // 1. Песчано-гравийная площадка выработки
  m.add(box(0.9, 0.03, 0.9, sandGround, 0, 0.015, 0));
  m.add(box(0.85, 0.008, 0.605, 0xa16207, 0, 0.034, 0.1225));

  // 2. U-образный многоуровневый кварцевый уступ
  m.add(box(0.86, 0.34, 0.24, sandBank, 0, 0.2, -0.3));
  m.add(box(0.6, 0.26, 0.2, sandMid, -0.1, 0.5, -0.315));
  m.add(box(0.36, 0.2, 0.16, sandBank, -0.18, 0.73, -0.33));

  m.add(box(0.21, 0.28, 0.22, sandMid, -0.315, 0.17, -0.06));
  m.add(box(0.16, 0.18, 0.17, sandBank, -0.32, 0.4, -0.085));
  m.add(box(0.14, 0.16, 0.03, quartzWhite, -0.315, 0.18, 0.055));

  m.add(box(0.21, 0.26, 0.21, sandBank, 0.315, 0.16, -0.065));
  m.add(box(0.16, 0.16, 0.16, sandMid, 0.31, 0.37, -0.09));
  m.add(box(0.14, 0.14, 0.03, quartzWhite, 0.315, 0.17, 0.045));

  // Центральный срез чистого кварцевого песка
  m.add(box(0.38, 0.24, 0.115, quartzWhite, -0.03, 0.15, -0.1325));
  m.add(box(0.26, 0.14, 0.095, pureQuartz, -0.06, 0.34, -0.165));

  // Ренессансная каменная подпорная стенка с контрфорсами
  m.add(box(0.41, 0.11, 0.036, stone, -0.03, 0.093, -0.055));
  m.add(box(0.43, 0.02, 0.046, travertine, -0.03, 0.158, -0.055));
  for (const cx of Array.of(-0.21, -0.03, 0.15)) {
    m.add(box(0.036, 0.135, 0.054, travertine, cx, 0.1055, -0.048));
  }

  // 3. Гидропромывочный лоток и каменный отстойник для очистки кварца (справа в центре)
  const washX = 0.28;
  const washZ = 0.075;

  m.add(box(0.21, 0.072, 0.17, darkStone, washX, 0.074, washZ));
  m.add(box(0.23, 0.018, 0.19, travertine, washX, 0.119, washZ));
  m.add(box(0.15, 0.016, 0.12, waterDeep, washX, 0.114, washZ));
  m.add(box(0.11, 0.012, 0.085, waterBright, washX, 0.121, washZ));

  for (const dz of Array.of(-0.14, -0.035)) {
    m.add(box(0.024, 0.21, 0.024, darkWood, washX, 0.143, dz));
  }
  const chute = box(0.09, 0.024, 0.22, oakWood, washX, 0.235, -0.085);
  chute.rotation.x = 0.34;
  m.add(chute);
  const waterStream = box(
    0.052,
    0.016,
    0.21,
    waterBright,
    washX,
    0.247,
    -0.085,
  );
  waterStream.rotation.x = 0.34;
  m.add(waterStream);

  // 4. Наклонный ренессансный грохот (сито) и конус белоснежного промытого кварца
  const scrX = 0.065;
  const scrZ = 0.17;
  for (const dx of Array.of(-0.08, 0.08)) {
    m.add(box(0.022, 0.21, 0.022, darkWood, scrX + dx, 0.143, scrZ - 0.06));
    m.add(box(0.022, 0.095, 0.022, darkWood, scrX + dx, 0.0855, scrZ + 0.08));
  }
  const screenFrame = box(0.2, 0.022, 0.24, oakWood, scrX, 0.18, scrZ + 0.01);
  screenFrame.rotation.x = 0.52;
  m.add(screenFrame);
  const meshGrid = box(0.15, 0.028, 0.19, brass, scrX, 0.183, scrZ + 0.01);
  meshGrid.rotation.x = 0.52;
  m.add(meshGrid);

  m.add(box(0.18, 0.062, 0.15, quartzWhite, scrX, 0.069, scrZ + 0.01));
  m.add(box(0.11, 0.046, 0.1, pureQuartz, scrX, 0.116, scrZ + 0.01));

  // 5. Живая анимация: поворотный ворот-подъёмник (medRotor) с бадьёй песка
  const wX = -0.155;
  const wZ = 0.06;
  for (const dx of Array.of(-0.068, 0.068)) {
    m.add(box(0.022, 0.235, 0.022, darkWood, wX + dx, 0.1555, wZ));
  }
  m.add(box(0.17, 0.022, 0.026, darkWood, wX, 0.28, wZ));

  const medRotor = new THREE.Group();
  medRotor.position.set(wX, 0.235, wZ);
  const drum = cyl(0.022, 0.022, 0.125, 10, oakWood, 0, 0, 0);
  drum.rotation.z = Math.PI / 2;
  medRotor.add(drum);
  const ropeCoil = cyl(0.028, 0.028, 0.055, 10, warmTimber, 0, 0, 0);
  ropeCoil.rotation.z = Math.PI / 2;
  medRotor.add(ropeCoil);

  const flyRim = cyl(0.062, 0.062, 0.015, 14, darkWood, 0.082, 0, 0);
  flyRim.rotation.z = Math.PI / 2;
  medRotor.add(flyRim);
  medRotor.add(box(0.015, 0.116, 0.013, oakWood, 0.082, 0, 0));
  medRotor.add(box(0.015, 0.013, 0.116, oakWood, 0.082, 0, 0));
  m.add(medRotor);

  m.add(box(0.01, 0.105, 0.01, iron, wX, 0.175, wZ));
  m.add(cyl(0.036, 0.03, 0.062, 10, warmTimber, wX, 0.1, wZ));
  m.add(cyl(0.032, 0.032, 0.012, 10, pureQuartz, wX, 0.132, wZ));

  // 6. Ренессансный каменный навес-пакгауз с черепичной крышей coppi (префаб buildCoppiRoof) и мешками песка
  const sx = 0.29;
  const sz = 0.3;
  m.add(box(0.25, 0.028, 0.22, travertine, sx, 0.052, sz));
  for (const dx of Array.of(sx - 0.095, sx + 0.095)) {
    for (const dz of Array.of(sz - 0.085, sz + 0.085)) {
      m.add(box(0.028, 0.245, 0.028, travertine, dx, 0.1885, dz));
    }
  }
  m.add(
    buildCoppiRoof({
      w: 0.29,
      h: 0.11,
      d: 0.26,
      x: sx,
      y: 0.311,
      z: sz,
      roofColor: coppiTile,
      ridgeColor: coppiDark,
      gableColor: limePlaster,
      withGable: true,
    }),
  );

  for (const [bx, bz] of Array.of(
    Array.of(sx - 0.045, sz - 0.038),
    Array.of(sx + 0.045, sz - 0.038),
    Array.of(sx - 0.045, sz + 0.042),
    Array.of(sx + 0.045, sz + 0.042),
  )) {
    m.add(cyl(0.036, 0.042, 0.092, 8, pureQuartz, bx, 0.112, bz));
    m.add(cyl(0.039, 0.039, 0.011, 8, oakWood, bx, 0.137, bz));
  }

  // 7. Одноколёсная тачка с кварцем (слева спереди)
  m.add(box(0.14, 0.068, 0.14, plankGold, -0.26, 0.092, 0.29));
  m.add(box(0.11, 0.04, 0.11, pureQuartz, -0.26, 0.136, 0.29));
  const wheel = cyl(0.034, 0.034, 0.02, 10, darkWood, -0.26, 0.072, 0.195);
  wheel.rotation.z = Math.PI / 2;
  m.add(wheel);
  m.add(box(0.016, 0.016, 0.19, darkWood, -0.3, 0.085, 0.33));
  m.add(box(0.016, 0.016, 0.19, darkWood, -0.22, 0.085, 0.33));

  return { group: m, rotor: medRotor };
}
