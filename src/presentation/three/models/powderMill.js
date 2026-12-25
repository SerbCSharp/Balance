import * as THREE from "three";
import {
  box,
  cyl,
  pitchedRoof,
  romanArch,
  tiledRoof,
  waterWheel,
} from "../meshPrimitives.js";

function buildMedievalPowderMill() {
  // Архитектура II эпохи (Ренессанс — Водяная пороховая мельница XVI века с защитным валом и рельефной лёгкой кровлей)
  const m = new THREE.Group();
  const earthBerm = 0x57534e;
  const darkWood = 0x451a03;
  const oakWood = 0x78350f;
  const warmTimber = 0x92400e;
  const shingleTile = 0x854d0e;
  const shingleDark = 0x451a03;
  const stone = 0x64748b;
  const darkStone = 0x475569;
  const lightStone = 0x94a3b8;
  const limePlaster = 0xfef3c7;
  const waterBlue = 0x0284c7;
  const waterFoam = 0x7dd3fc;
  const sulfurYellow = 0xeab308;
  const saltpeterWhite = 0xf8fafc;
  const charcoalBlack = 0x1e293b;
  const bronze = 0xb45309;

  // 1. Загородная площадка с защитным земляным валом-бруствером и отводным каналом (слева, x = -0.32)
  m.add(box(0.88, 0.03, 0.88, earthBerm, 0, 0.015, 0));
  m.add(box(0.18, 0.024, 0.86, stone, -0.32, 0.032, 0));
  m.add(box(0.12, 0.028, 0.84, waterBlue, -0.32, 0.034, 0));

  // Защитный земляной/каменный бруствер сзади и справа (по технике безопасности XVI века)
  m.add(box(0.62, 0.09, 0.06, earthBerm, 0.09, 0.075, -0.4));
  m.add(box(0.06, 0.09, 0.78, earthBerm, 0.4, 0.075, 0));

  // 2. Толстостенный каменный корпус толчейного цеха с рельефной кровлей (справа-сзади)
  const hx = 0.07;
  const hz = -0.15;

  // Массивный каменный нижний ярус с контрфорсами (y = 0.03..0.30)
  m.add(box(0.52, 0.05, 0.42, darkStone, hx, 0.055, hz));
  m.add(box(0.48, 0.22, 0.38, stone, hx, 0.19, hz));
  for (const bx of [hx - 0.23, hx + 0.23]) {
    m.add(box(0.04, 0.22, 0.41, darkStone, bx, 0.19, hz));
  }

  // Арочный входной портал с каменным порогом и окно в каменном наличнике
  const frontZ = hz + 0.19;
  const doorX = hx - 0.09;
  m.add(box(0.13, 0.022, 0.055, lightStone, doorX, 0.045, frontZ + 0.02));
  m.add(romanArch(0.04, 0.02, 0.028, lightStone, doorX, 0.19, frontZ + 0.008, darkStone));
  m.add(box(0.08, 0.145, 0.024, oakWood, doorX, 0.118, frontZ + 0.006));

  m.add(box(0.092, 0.088, 0.02, lightStone, hx + 0.11, 0.185, frontZ + 0.006));
  m.add(box(0.07, 0.066, 0.024, 0xfef08a, hx + 0.11, 0.185, frontZ + 0.009, 0xf59e0b));

  // Верхний лёгкий дощато-фахверковый ярус проветривания (y = 0.30..0.45)
  m.add(box(0.5, 0.022, 0.4, darkWood, hx, 0.311, hz));
  m.add(box(0.46, 0.13, 0.36, limePlaster, hx, 0.387, hz));
  for (const dx of [hx - 0.22, hx, hx + 0.22]) {
    for (const dz of [hz - 0.17, hz + 0.17]) {
      m.add(box(0.022, 0.13, 0.022, darkWood, dx, 0.387, dz));
    }
  }
  for (const wx of [hx - 0.11, hx + 0.11]) {
    m.add(box(0.072, 0.068, 0.018, darkWood, wx, 0.387, hz + 0.182));
    m.add(box(0.054, 0.05, 0.022, warmTimber, wx, 0.387, hz + 0.184));
  }

  // Рельефная дранково-черепичная кровля tiledRoof со светлым тимпаном и стропильными консолями
  m.add(pitchedRoof(0.464, 0.17, 0.364, limePlaster, hx, 0.452, hz));
  m.add(tiledRoof(0.54, 0.2, 0.43, shingleTile, shingleDark, hx, 0.452, hz));
  for (const cx of [hx - 0.18, hx - 0.06, hx + 0.06, hx + 0.18]) {
    m.add(box(0.018, 0.024, 0.048, darkWood, cx, 0.428, hz + 0.185));
  }

  // 3. Приподнятый деревянный водовод-акведук и верхнебойное водяное колесо (слева, x = -0.32)
  const wheelX = -0.32;
  const wheelZ = -0.14;

  for (const bz of [-0.38, -0.26]) {
    m.add(box(0.11, 0.32, 0.07, stone, wheelX, 0.19, bz));
  }
  m.add(box(0.11, 0.032, 0.24, oakWood, wheelX, 0.36, -0.28));
  m.add(box(0.072, 0.016, 0.24, waterBlue, wheelX, 0.376, -0.28));
  m.add(box(0.064, 0.105, 0.022, waterFoam, wheelX, 0.322, -0.165));
  m.add(box(0.11, 0.014, 0.24, waterFoam, wheelX, 0.05, wheelZ));

  m.add(box(0.055, 0.165, 0.095, stone, wheelX - 0.085, 0.112, wheelZ));
  const mainAxle = cyl(0.022, 0.022, 0.28, 10, darkWood, -0.23, 0.19, wheelZ);
  mainAxle.rotation.z = Math.PI / 2;
  m.add(mainAxle);

  const medRotor = waterWheel(
    0.145,
    0.088,
    oakWood,
    darkWood,
    warmTimber,
    wheelX,
    0.19,
    wheelZ,
  );
  m.add(medRotor);

  // 4. Толчейная ступа с бронзовыми пестами для смешивания пороховой мякоти
  const millX = -0.15;
  const millZ = 0.22;
  m.add(box(0.18, 0.1, 0.14, oakWood, millX, 0.08, millZ));
  m.add(box(0.19, 0.014, 0.15, bronze, millX, 0.115, millZ));
  m.add(box(0.14, 0.012, 0.1, charcoalBlack, millX, 0.132, millZ));

  for (const sx of [millX - 0.082, millX + 0.082]) {
    m.add(box(0.02, 0.23, 0.022, darkWood, sx, 0.145, millZ));
  }
  m.add(box(0.19, 0.02, 0.024, darkWood, millX, 0.25, millZ));
  for (const [px, py] of [
    [millX - 0.036, 0.205],
    [millX + 0.036, 0.235],
  ]) {
    m.add(box(0.024, 0.135, 0.024, warmTimber, px, py, millZ));
    m.add(box(0.03, 0.022, 0.03, bronze, px, py - 0.068, millZ));
  }

  // 5. Трёхкомпонентный участок (селитра, сера, древесный уголь) + склад бочонков с готовым порохом
  for (const [cx, cz, col] of [
    [0.01, 0.22, saltpeterWhite],
    [0.08, 0.31, sulfurYellow],
    [-0.01, 0.33, charcoalBlack],
  ]) {
    m.add(cyl(0.034, 0.03, 0.072, 10, oakWood, cx, 0.066, cz));
    m.add(cyl(0.036, 0.036, 0.008, 10, bronze, cx, 0.088, cz));
    m.add(cyl(0.028, 0.028, 0.01, 10, col, cx, 0.104, cz));
  }

  m.add(box(0.2, 0.018, 0.22, darkWood, 0.24, 0.039, 0.24));
  for (const [bx, bz, by, h] of [
    [0.19, 0.19, 0.048, 0.095],
    [0.29, 0.19, 0.048, 0.095],
    [0.19, 0.29, 0.048, 0.095],
    [0.29, 0.29, 0.048, 0.095],
    [0.24, 0.24, 0.143, 0.085],
  ]) {
    m.add(cyl(0.036, 0.032, h, 10, oakWood, bx, by + h * 0.5, bz));
    m.add(cyl(0.038, 0.038, 0.009, 10, bronze, bx, by + h * 0.28, bz));
    m.add(cyl(0.038, 0.038, 0.009, 10, bronze, bx, by + h * 0.72, bz));
  }

  return { group: m, rotor: medRotor };
}

function buildIndustrialPowderMill() {
  const m = new THREE.Group();
  const stone = 0x475569;
  const brick = 0x991b1b;
  const darkBrick = 0x7f1d1d;
  const steel = 0x334155;
  const iron = 0x1e293b;
  const waterBlue = 0x0284c7;
  const sulfurYellow = 0xeab308;

  m.add(box(0.88, 0.03, 0.88, stone, 0, 0.015, 0));
  m.add(box(0.22, 0.022, 0.86, waterBlue, -0.3, 0.032, 0));

  m.add(box(0.56, 0.48, 0.48, brick, 0.08, 0.26, -0.12));
  for (const dx of [-0.18, 0.0, 0.18, 0.34]) {
    m.add(box(0.04, 0.5, 0.51, darkBrick, dx, 0.26, -0.12));
  }
  m.add(pitchedRoof(0.62, 0.18, 0.54, steel, 0.08, 0.5, -0.12));

  const wheel = cyl(0.15, 0.15, 0.1, 16, iron, -0.3, 0.2, -0.12);
  wheel.rotation.z = Math.PI / 2;
  m.add(wheel);

  m.add(box(0.26, 0.08, 0.2, iron, -0.06, 0.07, 0.24));
  for (const rx of [-0.12, 0.0]) {
    const millStone = cyl(0.065, 0.065, 0.035, 14, stone, rx, 0.16, 0.24);
    millStone.rotation.z = Math.PI / 2;
    m.add(millStone);
  }

  m.add(box(0.24, 0.04, 0.18, steel, 0.26, 0.05, 0.26));
  for (const [bx, bz, col] of [
    [0.2, 0.22, iron],
    [0.31, 0.22, sulfurYellow],
    [0.2, 0.3, iron],
    [0.31, 0.3, iron],
  ]) {
    m.add(cyl(0.038, 0.038, 0.11, 10, col, bx, 0.125, bz));
  }

  return m;
}

function buildModernPowderMill() {
  const m = new THREE.Group();
  const concrete = 0x64748b;
  const darkConcrete = 0x475569;
  const wallLight = 0xf8fafc;
  const accentBlue = 0x0284c7;
  const steel = 0x334155;
  const hazardOrange = 0xf97316;

  m.add(box(0.88, 0.03, 0.88, concrete, 0, 0.015, 0));

  m.add(box(0.74, 0.44, 0.48, wallLight, -0.03, 0.24, -0.12));
  m.add(box(0.76, 0.045, 0.5, accentBlue, -0.03, 0.44, -0.12));
  m.add(pitchedRoof(0.78, 0.14, 0.52, steel, -0.03, 0.465, -0.12));

  for (const dx of [-0.38, 0.32]) {
    m.add(box(0.04, 0.46, 0.52, darkConcrete, dx, 0.24, -0.12));
  }

  m.add(box(0.32, 0.16, 0.16, steel, -0.16, 0.11, 0.26));
  m.add(cyl(0.06, 0.06, 0.26, 14, accentBlue, -0.16, 0.22, 0.26));

  m.add(box(0.26, 0.03, 0.18, steel, 0.24, 0.045, 0.27));
  for (const [bx, bz] of [
    [0.18, 0.23],
    [0.29, 0.23],
    [0.18, 0.31],
    [0.29, 0.31],
  ]) {
    m.add(cyl(0.036, 0.036, 0.11, 10, hazardOrange, bx, 0.115, bz));
  }

  return m;
}

export function buildPowderMill(g) {
  const med = buildMedievalPowderMill();
  const industrial = buildIndustrialPowderMill();
  const modern = buildModernPowderMill();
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
    industrial: Array.of(),
    modern: Array.of(),
  };
  g.userData.chimneys = g.userData.eraChimneys.medieval;
  return 0.96;
}
