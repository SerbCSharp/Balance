import * as THREE from "three";
import { box, cyl, cone, pitchedRoof } from "../meshPrimitives.js";

function buildMedievalSandQuarry() {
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
  const coppiTile = 0xb91c1c;
  const waterDeep = 0x0369a1;
  const waterBright = 0x38bdf8;
  const iron = 0x1e293b;
  const brass = 0xd97706;

  // 1. Песчано-гравийная площадка выработки (верх на y = 0.03, края ±0.45)
  m.add(box(0.9, 0.03, 0.9, sandGround, 0, 0.015, 0));
  // Внутренний вытоптанный двор строго внутри платформы (x: ±0.425, z: -0.18..+0.425, верх y = 0.038)
  m.add(box(0.85, 0.008, 0.605, 0xa16207, 0, 0.034, 0.1225));

  // 2. U-образный многоуровневый кварцевый уступ (все грани и углы разведены без пересечений)
  // Задняя стена уступа: x = -0.43..+0.43, z = -0.42..-0.18, низ на y = 0.03
  m.add(box(0.86, 0.34, 0.24, sandBank, 0, 0.2, -0.3));
  m.add(box(0.6, 0.26, 0.2, sandMid, -0.1, 0.5, -0.315));
  m.add(box(0.36, 0.2, 0.16, sandBank, -0.18, 0.73, -0.33));

  // Левое и правое крылья песчаного борта: внешние края x = ±0.42 (не совпадают с ±0.43 и ±0.425)
  m.add(box(0.21, 0.28, 0.22, sandMid, -0.315, 0.17, -0.06));
  m.add(box(0.16, 0.18, 0.17, sandBank, -0.32, 0.4, -0.085));
  m.add(box(0.14, 0.16, 0.03, quartzWhite, -0.315, 0.18, 0.055));

  m.add(box(0.21, 0.26, 0.21, sandBank, 0.315, 0.16, -0.065));
  m.add(box(0.16, 0.16, 0.16, sandMid, 0.31, 0.37, -0.09));
  m.add(box(0.14, 0.14, 0.03, quartzWhite, 0.315, 0.17, 0.045));

  // Центральный срез чистого кварцевого песка: z = -0.19..-0.075 (спереди строго за подпорной стенкой)
  m.add(box(0.38, 0.24, 0.115, quartzWhite, -0.03, 0.15, -0.1325));
  m.add(box(0.26, 0.14, 0.095, pureQuartz, -0.06, 0.34, -0.165));

  // Ренессансная каменная подпорная стенка с контрфорсами: z = -0.073..-0.037, низ на y = 0.038
  m.add(box(0.41, 0.11, 0.036, stone, -0.03, 0.093, -0.055));
  m.add(box(0.43, 0.02, 0.046, travertine, -0.03, 0.158, -0.055));
  for (const cx of [-0.21, -0.03, 0.15]) {
    m.add(box(0.036, 0.135, 0.054, travertine, cx, 0.1055, -0.048));
  }

  // 3. Гидропромывочный лоток и каменный отстойник для очистки кварца (справа в центре)
  const washX = 0.28;
  const washZ = 0.075;

  m.add(box(0.21, 0.072, 0.17, darkStone, washX, 0.074, washZ));
  m.add(box(0.23, 0.018, 0.19, travertine, washX, 0.119, washZ));
  m.add(box(0.15, 0.016, 0.12, waterDeep, washX, 0.114, washZ));
  m.add(box(0.11, 0.012, 0.085, waterBright, washX, 0.121, washZ));

  for (const dz of [-0.14, -0.035]) {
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
  for (const dx of [-0.08, 0.08]) {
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
  for (const dx of [-0.068, 0.068]) {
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

  // 6. Ренессансный каменный навес-пакгауз с черепичной крышей coppi и мешками песка (справа спереди)
  // Подиум z = 0.19..0.41 (не совпадает ни с бассейном z = 0.17, ни с краем двора z = 0.425)
  const sx = 0.29;
  const sz = 0.3;
  m.add(box(0.25, 0.028, 0.22, travertine, sx, 0.052, sz));
  for (const dx of [sx - 0.095, sx + 0.095]) {
    for (const dz of [sz - 0.085, sz + 0.085]) {
      m.add(box(0.028, 0.245, 0.028, travertine, dx, 0.1885, dz));
    }
  }
  m.add(pitchedRoof(0.29, 0.11, 0.26, coppiTile, sx, 0.311, sz));
  m.add(box(0.026, 0.026, 0.28, darkWood, sx, 0.421, sz));

  for (const [bx, bz] of [
    [sx - 0.045, sz - 0.038],
    [sx + 0.045, sz - 0.038],
    [sx - 0.045, sz + 0.042],
    [sx + 0.045, sz + 0.042],
  ]) {
    m.add(cyl(0.036, 0.042, 0.092, 8, pureQuartz, bx, 0.112, bz));
    m.add(cyl(0.039, 0.039, 0.011, 8, oakWood, bx, 0.137, bz));
  }

  // 7. Одноколёсная тачка с кварцем (слева спереди, без пересечения с гравийной подложкой)
  m.add(box(0.14, 0.068, 0.14, plankGold, -0.26, 0.092, 0.29));
  m.add(box(0.11, 0.04, 0.11, pureQuartz, -0.26, 0.136, 0.29));
  const wheel = cyl(0.034, 0.034, 0.02, 10, darkWood, -0.26, 0.072, 0.195);
  wheel.rotation.z = Math.PI / 2;
  m.add(wheel);
  m.add(box(0.016, 0.016, 0.19, darkWood, -0.3, 0.085, 0.33));
  m.add(box(0.016, 0.016, 0.19, darkWood, -0.22, 0.085, 0.33));

  return { group: m, rotor: medRotor };
}

function buildIndustrialSandQuarry() {
  const m = new THREE.Group();
  const sandBank = 0xd97706;
  const sandMid = 0xeab308;
  const quartzSand = 0xfef9c3;
  const brick = 0x991b1b;
  const iron = 0x1e293b;
  const steel = 0x475569;
  const timber = 0x78350f;
  const brass = 0xd97706;

  m.add(box(0.88, 0.03, 0.88, 0x92400e, 0, 0.015, 0));

  m.add(box(0.84, 0.32, 0.4, sandBank, 0, 0.175, -0.22));
  m.add(box(0.58, 0.24, 0.28, sandMid, -0.1, 0.42, -0.26));
  m.add(box(0.4, 0.22, 0.055, quartzSand, -0.12, 0.16, -0.01));

  for (const dx of [-0.32, -0.12, 0.08]) {
    m.add(box(0.028, 0.26, 0.032, iron, dx, 0.15, 0.025));
  }
  m.add(box(0.48, 0.032, 0.028, steel, -0.12, 0.22, 0.032));

  m.add(box(0.24, 0.05, 0.26, iron, 0.28, 0.045, -0.12));
  m.add(box(0.2, 0.18, 0.22, brick, 0.28, 0.15, -0.12));
  m.add(pitchedRoof(0.24, 0.08, 0.26, steel, 0.28, 0.24, -0.12));
  m.add(cyl(0.026, 0.034, 0.36, 10, iron, 0.33, 0.44, -0.18));
  m.add(cyl(0.042, 0.042, 0.024, 10, brass, 0.33, 0.62, -0.18));

  const boom = box(0.034, 0.38, 0.034, steel, 0.14, 0.32, -0.04);
  boom.rotation.z = 0.55;
  m.add(boom);

  for (const dx of [-0.28, -0.06]) {
    for (const dz of [0.1, 0.3]) {
      m.add(box(0.03, 0.32, 0.03, timber, dx, 0.18, dz));
    }
  }
  m.add(box(0.28, 0.1, 0.24, steel, -0.17, 0.34, 0.2));
  const chute = box(0.16, 0.025, 0.22, brass, -0.17, 0.24, 0.33);
  chute.rotation.x = 0.42;
  m.add(chute);

  m.add(box(0.24, 0.08, 0.16, quartzSand, -0.17, 0.06, 0.35));
  m.add(box(0.14, 0.05, 0.11, 0xffffff, -0.17, 0.115, 0.35));

  for (let z = 0.08; z <= 0.4; z += 0.065) {
    m.add(box(0.22, 0.014, 0.022, timber, 0.24, 0.032, z));
  }
  m.add(box(0.018, 0.018, 0.36, 0x94a3b8, 0.18, 0.045, 0.24));
  m.add(box(0.018, 0.018, 0.36, 0x94a3b8, 0.3, 0.045, 0.24));

  m.add(box(0.16, 0.11, 0.2, steel, 0.24, 0.115, 0.28));
  m.add(box(0.13, 0.045, 0.16, quartzSand, 0.24, 0.18, 0.28));

  return m;
}

function buildModernSandQuarry(g) {
  const m = new THREE.Group();
  const concrete = 0x94a3b8;
  const deckSlab = 0xcbd5e1;
  const wallWhite = 0xf8fafc;
  const steel = 0x334155;
  const darkIron = 0x1e293b;
  const accentBlue = 0x0284c7;
  const brightCyan = 0x38bdf8;
  const accentAmber = 0xf59e0b;
  const sandBank = 0xeab308;
  const quartzSand = 0xfef9c3;

  m.add(box(0.9, 0.03, 0.9, concrete, 0, 0.015, 0));

  m.add(box(0.46, 0.34, 0.42, sandBank, -0.2, 0.19, -0.21));
  m.add(box(0.32, 0.22, 0.3, 0xfacc15, -0.25, 0.45, -0.25));
  m.add(box(0.34, 0.2, 0.055, quartzSand, -0.2, 0.17, 0.015));

  m.add(box(0.38, 0.055, 0.24, deckSlab, -0.22, 0.045, 0.15));
  m.add(box(0.32, 0.02, 0.18, brightCyan, -0.22, 0.068, 0.15, accentBlue));

  m.add(box(0.22, 0.045, 0.18, darkIron, -0.24, 0.048, 0.33));
  m.add(box(0.18, 0.09, 0.15, wallWhite, -0.24, 0.11, 0.33));
  m.add(box(0.19, 0.025, 0.16, accentAmber, -0.24, 0.16, 0.33));
  m.add(box(0.08, 0.075, 0.08, 0xbae6fd, -0.18, 0.19, 0.36, brightCyan));

  const boom = box(0.042, 0.34, 0.048, accentAmber, -0.24, 0.24, 0.18);
  boom.rotation.x = -0.78;
  m.add(boom);

  const modRotor = new THREE.Group();
  modRotor.position.set(-0.24, 0.34, 0.05);

  const hub = cyl(0.028, 0.028, 0.06, 12, darkIron, 0, 0, 0);
  hub.rotation.z = Math.PI / 2;
  modRotor.add(hub);

  const rim = cyl(0.095, 0.095, 0.022, 16, steel, 0, 0, 0);
  rim.rotation.z = Math.PI / 2;
  modRotor.add(rim);

  for (let i = 0; i < 8; i++) {
    const spoke = new THREE.Group();
    spoke.rotation.x = (i * Math.PI) / 4;
    spoke.add(box(0.016, 0.19, 0.016, steel, 0, 0, 0));
    spoke.add(box(0.052, 0.032, 0.038, accentAmber, 0, 0.105, 0));
    modRotor.add(spoke);
  }
  m.add(modRotor);
  for (const dx of [0.04, 0.2]) {
    for (const dz of [-0.34, -0.14]) {
      m.add(box(0.026, 0.56, 0.026, steel, dx, 0.3, dz));
    }
  }
  for (const py of [0.32, 0.56]) {
    m.add(box(0.22, 0.022, 0.26, deckSlab, 0.12, py, -0.24));
  }
  m.add(cyl(0.075, 0.075, 0.18, 16, wallWhite, 0.12, 0.66, -0.24));
  m.add(cone(0.075, 0.14, 16, accentBlue, 0.12, 0.5, -0.24));
  m.add(cyl(0.08, 0.08, 0.022, 16, brightCyan, 0.12, 0.75, -0.24, accentBlue));
  const slurryPipe = cyl(
    0.016,
    0.016,
    0.56,
    10,
    accentBlue,
    -0.04,
    0.38,
    -0.06,
  );
  slurryPipe.rotation.x = 0.62;
  slurryPipe.rotation.z = -0.52;
  m.add(slurryPipe);
  for (const sz of [-0.3, -0.08]) {
    m.add(cyl(0.082, 0.082, 0.66, 18, wallWhite, 0.34, 0.35, sz));
    m.add(cone(0.092, 0.1, 18, accentBlue, 0.34, 0.73, sz));
    m.add(cyl(0.086, 0.086, 0.022, 18, brightCyan, 0.34, 0.54, sz, accentBlue));
  }
  m.add(box(0.28, 0.055, 0.14, steel, 0.23, 0.68, -0.19));
  const outConveyor = box(0.085, 0.045, 0.34, steel, 0.34, 0.16, 0.14);
  outConveyor.rotation.x = -0.28;
  m.add(outConveyor);
  m.add(box(0.36, 0.045, 0.22, steel, 0.18, 0.048, 0.31));
  for (const [bx, by, col] of [
    [0.08, 0.105, wallWhite],
    [0.24, 0.105, wallWhite],
    [0.16, 0.175, quartzSand],
  ]) {
    m.add(box(0.13, 0.065, 0.15, col, bx, by, 0.31));
    m.add(box(0.135, 0.015, 0.155, accentBlue, bx, by, 0.31));
  }
  m.add(box(0.16, 0.18, 0.16, wallWhite, -0.05, 0.11, 0.33));
  m.add(box(0.17, 0.025, 0.17, accentBlue, -0.05, 0.205, 0.33));
  m.add(box(0.09, 0.065, 0.02, 0xbae6fd, -0.05, 0.13, 0.412, brightCyan));
  return { group: m, rotor: modRotor };
}
export function buildSandQuarry(g) {
  const med = buildMedievalSandQuarry();
  const industrial = buildIndustrialSandQuarry();
  const modern = buildModernSandQuarry(g);
  industrial.visible = false;
  modern.group.visible = false;
  const rotor = new THREE.Group();
  rotor.position.set(0, 0, 0);
  rotor.userData.subRotors = Array.of(med.rotor, modern.rotor);
  g.add(rotor);
  g.userData.rotor = rotor;
  g.userData.rotorAxis = "x";
  g.add(med.group, industrial, modern.group);
  g.userData.eraModels = {
    medieval: med.group,
    industrial,
    modern: modern.group,
  };
  g.userData.eraChimneys = {
    medieval: Array.of(),
    industrial: Array.of({
      x: 0.33,
      y: 0.66,
      z: -0.18,
      color: "dark",
      scale: 0.65,
    }),
    modern: Array.of(),
  };
  g.userData.chimneys = g.userData.eraChimneys.medieval;
  return 0.86;
}
