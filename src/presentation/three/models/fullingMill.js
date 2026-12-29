import * as THREE from "three";
import { box, cyl, pitchedRoof } from "../meshPrimitives.js";
import {
  buildMillWaterSystem,
  buildArchedPortal,
  buildCoppiRoof,
} from "../prefabs/era2Prefabs.js";

function buildMedievalFullingMill() {
  // Архитектура II эпохи (Ренессанс — Речная сукновальная мельница gualchiera XVI века с сушильной галереей altana и верхнебойным колесом)
  const m = new THREE.Group();
  const darkWood = 0x451a03;
  const oakWood = 0x78350f;
  const warmTimber = 0x92400e;
  const stone = 0x64748b;
  const darkStone = 0x475569;
  const lightStone = 0x94a3b8;
  const travertine = 0xcbd5e1;
  const limePlaster = 0xfef3c7;
  const warmStucco = 0xfde68a;
  const coppiTile = 0x9a3412;
  const coppiDark = 0x7c2d12;
  const waterFoam = 0x7dd3fc;
  const clothCrimson = 0xb91c1c;
  const clothCobalt = 0x1d4ed8;
  const clothGold = 0xd97706;
  const clothCream = 0xf8fafc;
  const iron = 0x1e293b;

  // 1. Береговая площадка мельницы
  m.add(box(0.88, 0.03, 0.88, darkStone, 0, 0.015, 0));

  // 2. Водовод-акведук, каменный канал и верхнебойное водяное колесо (префаб buildMillWaterSystem)
  const waterSys = buildMillWaterSystem({
    wheelX: -0.32,
    wheelZ: -0.14,
    wheelRadius: 0.15,
    wheelWidth: 0.088,
    wheelY: 0.195,
    axleLen: 0.3,
    axleCenterX: -0.23,
    flumeY: 0.37,
    stoneColor: stone,
    oakColor: oakWood,
    darkWood,
    timberColor: warmTimber,
  });
  m.add(waterSys.group);

  // 3. Главный трёхъярусный корпус сукновальни (справа-сзади)
  const hx = 0.08;
  const hz = -0.17;
  const frontZ = hz + 0.19;

  // Первый ярус из грубого речного камня с контрфорсами (y = 0.03..0.27)
  m.add(box(0.54, 0.05, 0.42, darkStone, hx, 0.055, hz));
  m.add(box(0.5, 0.19, 0.38, stone, hx, 0.175, hz));
  for (const bx of Array.of(hx - 0.24, hx + 0.24)) {
    m.add(box(0.038, 0.19, 0.41, darkStone, bx, 0.175, hz));
  }

  // Арочный входной портал в каменном цоколе (префаб buildArchedPortal) и окно цеха
  m.add(
    buildArchedPortal({
      x: hx - 0.08,
      z: frontZ,
      baseY: 0.04,
      innerR: 0.04,
      pillarW: 0.02,
      doorH: 0.145,
      stoneColor: lightStone,
      keystoneColor: travertine,
      doorColor: oakWood,
    }),
  );

  m.add(box(0.095, 0.088, 0.02, lightStone, hx + 0.12, 0.178, frontZ + 0.006));
  m.add(
    box(
      0.072,
      0.066,
      0.024,
      0xfef08a,
      hx + 0.12,
      0.178,
      frontZ + 0.009,
      0xf59e0b,
    ),
  );

  // Мощный дубовый межэтажный венец (y = 0.27..0.294)
  m.add(box(0.53, 0.024, 0.41, darkWood, hx, 0.282, hz));

  // Второй этаж: мастерская стрижки и отделки сукна (фахверк, y = 0.294..0.46)
  m.add(box(0.48, 0.166, 0.36, limePlaster, hx, 0.377, hz));
  for (const dx of Array.of(hx - 0.23, hx, hx + 0.23)) {
    for (const dz of Array.of(hz - 0.17, hz + 0.17)) {
      m.add(box(0.024, 0.166, 0.024, darkWood, dx, 0.377, dz));
    }
  }
  for (const wx of Array.of(hx - 0.115, hx + 0.115)) {
    m.add(box(0.082, 0.084, 0.02, darkWood, wx, 0.377, hz + 0.182));
    m.add(box(0.062, 0.064, 0.024, 0xfef08a, wx, 0.377, hz + 0.184, 0xf59e0b));
  }

  // Третий полуоткрытый ярус — сушильная галерея (altana) со свисающими полотнами сукна (y = 0.46..0.59)
  m.add(box(0.52, 0.02, 0.4, darkWood, hx, 0.47, hz));
  for (const px of Array.of(hx - 0.23, hx - 0.075, hx + 0.075, hx + 0.23)) {
    for (const pz of Array.of(hz - 0.17, hz + 0.17)) {
      m.add(box(0.022, 0.12, 0.022, darkWood, px, 0.535, pz));
    }
  }
  m.add(box(0.48, 0.012, 0.012, warmTimber, hx, 0.57, hz + 0.17));
  for (const [cx, col] of Array.of(
    Array.of(hx - 0.15, clothCrimson),
    Array.of(hx, clothCobalt),
    Array.of(hx + 0.15, clothGold),
  )) {
    m.add(box(0.1, 0.078, 0.008, col, cx, 0.524, hz + 0.17));
  }

  // Рельефная терракотовая кровля coppi со светлым тимпаном и стропильными консолями (префаб buildCoppiRoof)
  m.add(
    buildCoppiRoof({
      w: 0.56,
      h: 0.21,
      d: 0.44,
      x: hx,
      y: 0.595,
      z: hz,
      roofColor: coppiTile,
      ridgeColor: coppiDark,
      gableColor: warmStucco,
      consoleColor: darkWood,
      withGable: true,
      consolesZ: 0.19,
      consoleXs: Array.of(hx - 0.19, hx - 0.065, hx + 0.065, hx + 0.19),
    }),
  );

  // 4. Валяльная ступа с дубовыми пестами
  const vatX = -0.145;
  const vatZ = 0.18;
  m.add(box(0.17, 0.1, 0.13, oakWood, vatX, 0.08, vatZ));
  m.add(box(0.18, 0.014, 0.14, iron, vatX, 0.115, vatZ));
  m.add(box(0.135, 0.014, 0.095, waterFoam, vatX, 0.132, vatZ));
  m.add(box(0.12, 0.015, 0.07, clothCrimson, vatX, 0.142, vatZ));

  for (const sx of Array.of(vatX - 0.078, vatX + 0.078)) {
    m.add(box(0.018, 0.22, 0.02, darkWood, sx, 0.14, vatZ));
  }
  m.add(box(0.18, 0.018, 0.022, darkWood, vatX, 0.24, vatZ));
  for (const [px, py] of Array.of(
    Array.of(vatX - 0.034, 0.2),
    Array.of(vatX + 0.034, 0.23),
  )) {
    m.add(box(0.022, 0.13, 0.022, warmTimber, px, py, vatZ));
    m.add(box(0.028, 0.018, 0.028, iron, px, py - 0.065, vatZ));
  }

  // 5. Дворик сукновала: красильный чан с индиго, рама-пяльцы для сушки и двуколка с рулонами сукна
  m.add(cyl(0.052, 0.046, 0.1, 12, oakWood, -0.05, 0.08, 0.33));
  m.add(cyl(0.054, 0.054, 0.011, 12, iron, -0.05, 0.112, 0.33));
  m.add(cyl(0.042, 0.042, 0.008, 12, clothCobalt, -0.05, 0.132, 0.33));

  const frameX = 0.24;
  const frameZ = 0.16;
  for (const fx of Array.of(frameX - 0.12, frameX + 0.12)) {
    m.add(box(0.018, 0.23, 0.018, darkWood, fx, 0.145, frameZ));
  }
  for (const fy of Array.of(0.095, 0.24)) {
    m.add(box(0.26, 0.014, 0.014, oakWood, frameX, fy, frameZ));
  }
  m.add(box(0.22, 0.13, 0.008, clothCobalt, frameX, 0.168, frameZ));

  const cartX = 0.21;
  const cartZ = 0.32;
  m.add(box(0.2, 0.04, 0.12, warmTimber, cartX, 0.075, cartZ));
  for (const ox of Array.of(cartX - 0.108, cartX + 0.108)) {
    const wheel = cyl(0.038, 0.038, 0.014, 12, darkWood, ox, 0.068, cartZ);
    wheel.rotation.z = Math.PI / 2;
    m.add(wheel);
  }
  for (const [rx, ry, col] of Array.of(
    Array.of(cartX - 0.05, 0.112, clothCrimson),
    Array.of(cartX, 0.112, clothCream),
    Array.of(cartX + 0.05, 0.112, clothGold),
    Array.of(cartX - 0.025, 0.146, clothCobalt),
    Array.of(cartX + 0.025, 0.146, clothCrimson),
  )) {
    const roll = cyl(0.019, 0.019, 0.105, 10, col, rx, ry, cartZ);
    roll.rotation.x = Math.PI / 2;
    m.add(roll);
  }

  return { group: m, rotor: waterSys.rotor };
}

function buildIndustrialFullingMill() {
  const m = new THREE.Group();
  const stone = 0x475569;
  const brick = 0x991b1b;
  const darkBrick = 0x7f1d1d;
  const steel = 0x334155;
  const iron = 0x1e293b;
  const waterBlue = 0x0284c7;
  const clothRed = 0xdc2626;
  const clothBlue = 0x1d4ed8;

  m.add(box(0.88, 0.03, 0.88, stone, 0, 0.015, 0));
  m.add(box(0.22, 0.022, 0.86, waterBlue, -0.3, 0.032, 0));

  m.add(box(0.56, 0.52, 0.48, brick, 0.08, 0.28, -0.12));
  for (const dx of Array.of(-0.18, 0.0, 0.18, 0.34)) {
    m.add(box(0.04, 0.54, 0.51, darkBrick, dx, 0.28, -0.12));
  }
  m.add(pitchedRoof(0.62, 0.18, 0.54, steel, 0.08, 0.54, -0.12));

  for (const fy of Array.of(0.22, 0.42)) {
    for (const dx of Array.of(-0.08, 0.1, 0.26)) {
      m.add(box(0.11, 0.1, 0.025, 0xfef08a, dx, fy, 0.125, 0xf59e0b));
    }
  }

  m.add(box(0.16, 0.2, 0.16, darkBrick, 0.34, 0.12, -0.24));
  m.add(cyl(0.048, 0.065, 0.78, 12, brick, 0.34, 0.58, -0.24));
  m.add(cyl(0.068, 0.068, 0.025, 12, iron, 0.34, 0.96, -0.24));

  const wheel = cyl(0.15, 0.15, 0.1, 16, iron, -0.3, 0.2, -0.12);
  wheel.rotation.z = Math.PI / 2;
  m.add(wheel);

  m.add(box(0.32, 0.14, 0.16, iron, -0.06, 0.1, 0.25));
  m.add(box(0.28, 0.02, 0.12, clothRed, -0.06, 0.175, 0.25));

  m.add(box(0.24, 0.06, 0.16, steel, 0.26, 0.06, 0.27));
  for (const [rx, ry, col] of Array.of(
    Array.of(0.2, 0.115, clothRed),
    Array.of(0.31, 0.115, clothBlue),
  )) {
    const roll = cyl(0.026, 0.026, 0.14, 10, col, rx, ry, 0.27);
    roll.rotation.x = Math.PI / 2;
    m.add(roll);
  }

  return m;
}

function buildModernFullingMill() {
  const m = new THREE.Group();
  const concrete = 0x64748b;
  const wallLight = 0xf8fafc;
  const accentBlue = 0x0284c7;
  const steel = 0x334155;
  const clothBlue = 0x0284c7;
  const clothGold = 0xf59e0b;

  m.add(box(0.88, 0.03, 0.88, concrete, 0, 0.015, 0));

  m.add(box(0.74, 0.46, 0.5, wallLight, -0.03, 0.25, -0.12));
  m.add(box(0.76, 0.045, 0.52, accentBlue, -0.03, 0.46, -0.12));
  m.add(pitchedRoof(0.78, 0.14, 0.54, steel, -0.03, 0.485, -0.12));

  for (const dx of Array.of(-0.24, 0.18)) {
    m.add(box(0.2, 0.13, 0.025, 0xbae6fd, dx, 0.31, 0.135, 0x38bdf8));
  }

  m.add(box(0.36, 0.16, 0.16, steel, -0.14, 0.11, 0.26));
  m.add(box(0.32, 0.025, 0.14, accentBlue, -0.14, 0.195, 0.26));

  m.add(box(0.26, 0.03, 0.18, steel, 0.25, 0.045, 0.27));
  for (const [rx, col] of Array.of(
    Array.of(0.19, clothBlue),
    Array.of(0.31, clothGold),
  )) {
    const roll = cyl(0.028, 0.028, 0.15, 12, col, rx, 0.09, 0.27);
    roll.rotation.x = Math.PI / 2;
    m.add(roll);
  }

  return m;
}

export function buildFullingMill(g) {
  const med = buildMedievalFullingMill();
  const industrial = buildIndustrialFullingMill();
  const modern = buildModernFullingMill();
  industrial.visible = false;
  modern.visible = false;

  g.add(med.group, industrial, modern);
  g.userData.rotor = med.rotor;
  g.userData.rotorAxis = "x";
  g.userData.eraModels = {
    medieval: med.group,
    industrial,
    modern,
  };
  g.userData.eraChimneys = {
    medieval: Array.of(),
    industrial: Array.of({ x: 0.34, y: 1.0, z: -0.24, color: "dark" }),
    modern: Array.of(),
  };
  g.userData.chimneys = g.userData.eraChimneys.medieval;
  return 1.08;
}
