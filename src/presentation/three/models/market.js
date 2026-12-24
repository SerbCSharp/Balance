import * as THREE from "three";
import { box, cyl, cone, pitchedRoof } from "../meshPrimitives.js";

function addMarketShutterWindow(parent, x, y, z, frameColor, shutterColor) {
  parent.add(box(0.088, 0.095, 0.022, frameColor, x, y, z));
  parent.add(box(0.066, 0.073, 0.026, 0xfef08a, x, y, z + 0.002, 0xf59e0b));
  parent.add(box(0.02, 0.082, 0.024, shutterColor, x - 0.048, y, z + 0.002));
  parent.add(box(0.02, 0.082, 0.024, shutterColor, x + 0.048, y, z + 0.002));
}

function addSlopedAwningStall(
  m,
  { x, z, rotY = 0, mainColor, stripeColor, counterWood, darkWood, buildGoods },
) {
  const stall = new THREE.Group();
  stall.position.set(x, 0, z);
  stall.rotation.y = rotY;

  stall.add(box(0.3, 0.1, 0.19, counterWood, 0, 0.088, 0));
  stall.add(box(0.32, 0.018, 0.21, darkWood, 0, 0.146, 0));

  for (const ox of [-0.135, 0.135]) {
    stall.add(box(0.02, 0.29, 0.02, darkWood, ox, 0.185, -0.08));
    stall.add(box(0.02, 0.22, 0.02, darkWood, ox, 0.15, 0.08));
  }
  stall.add(box(0.29, 0.018, 0.018, darkWood, 0, 0.32, -0.08));
  stall.add(box(0.29, 0.018, 0.018, darkWood, 0, 0.25, 0.08));

  const awning = new THREE.Group();
  awning.position.set(0, 0.295, 0);
  awning.rotation.x = 0.36;

  const stripes = [-0.1125, -0.0375, 0.0375, 0.1125];
  stripes.forEach((sx, idx) => {
    const col = idx % 2 === 0 ? mainColor : stripeColor;
    awning.add(box(0.075, 0.014, 0.23, col, sx, 0, 0));
  });
  stall.add(awning);

  stripes.forEach((sx, idx) => {
    const col = idx % 2 === 0 ? mainColor : stripeColor;
    stall.add(box(0.075, 0.03, 0.012, col, sx, 0.24, 0.106));
  });

  if (buildGoods) {
    buildGoods(stall);
  }

  m.add(stall);
}

function buildMedievalMarket() {
  const m = new THREE.Group();
  const darkWood = 0x451a03;
  const oakWood = 0x78350f;
  const timberWood = 0x92400e;
  const plankGold = 0xb45309;
  const cobbleLight = 0xcbd5e1;
  const cobbleBorder = 0x94a3b8;
  const stoneGray = 0x64748b;
  const wallCream = 0xfef3c7;
  const roofRed = 0xb91c1c;
  const roofDark = 0x991b1b;
  const iron = 0x334155;
  const brass = 0xf59e0b;

  // 1. Мощёная рыночная площадь с каменным поребриком (верх брусчатки на y = 0.042)
  m.add(box(0.92, 0.03, 0.92, cobbleBorder, 0, 0.015, 0));
  m.add(box(0.84, 0.012, 0.84, cobbleLight, 0, 0.036, 0));

  // 2. Купеческая торговая палата / Весовой лабаз (слева-сзади)
  const hx = -0.22;
  const hz = -0.23;

  // Каменный цоколь (y = 0.042..0.082)
  m.add(box(0.42, 0.04, 0.36, stoneGray, hx, 0.062, hz));

  // Стены и опоры открытой аркады строго от y = 0.082 до y = 0.260 (без пересечения с поясом)
  m.add(box(0.4, 0.178, 0.04, stoneGray, hx, 0.171, hz - 0.15));
  for (const dx of [-0.175, 0.175]) {
    m.add(box(0.05, 0.178, 0.26, stoneGray, hx + dx, 0.171, hz));
  }
  for (const dx of [-0.175, 0, 0.175]) {
    m.add(box(0.046, 0.178, 0.046, stoneGray, hx + dx, 0.171, hz + 0.145));
  }

  // Выступающий межэтажный каменный пояс-карниз (y = 0.260..0.294, шире стен со всех 4 сторон)
  m.add(box(0.425, 0.034, 0.365, cobbleBorder, hx, 0.277, hz));

  // Внутри открытой аркады — стол весовщика и латунные чашечные весы
  m.add(box(0.24, 0.075, 0.13, oakWood, hx, 0.12, hz + 0.02));
  m.add(cyl(0.008, 0.012, 0.09, 6, brass, hx + 0.04, 0.2, hz + 0.03));
  m.add(box(0.07, 0.008, 0.008, brass, hx + 0.04, 0.235, hz + 0.03));

  // Второй фахверковый этаж торговой палаты (y = 0.294..0.484, слегка нависает)
  m.add(box(0.43, 0.19, 0.37, wallCream, hx, 0.389, hz));
  m.add(box(0.45, 0.028, 0.39, darkWood, hx, 0.486, hz));
  for (const dx of [-0.205, 0, 0.205]) {
    for (const dz of [-0.175, 0.175]) {
      m.add(box(0.03, 0.196, 0.03, darkWood, hx + dx, 0.392, hz + dz));
    }
  }

  // Окна второго этажа без крестов, с деревянными ставнями
  for (const dx of [-0.105, 0.105]) {
    addMarketShutterWindow(m, hx + dx, 0.39, hz + 0.186, darkWood, timberWood);
  }

  // Черепичная крыша палаты с передними ветровыми досками и чердачным окошком
  m.add(pitchedRoof(0.49, 0.24, 0.43, roofRed, hx, 0.498, hz));
  m.add(box(0.032, 0.032, 0.45, darkWood, hx, 0.738, hz));

  for (const [sx, rot] of [
    [-0.125, 0.78],
    [0.125, -0.78],
  ]) {
    const barge = box(0.34, 0.022, 0.026, darkWood, hx + sx, 0.62, hz + 0.21);
    barge.rotation.z = rot;
    m.add(barge);
  }

  // Слуховое чердачное окошко на переднем фронтоне
  m.add(box(0.068, 0.068, 0.022, darkWood, hx, 0.585, hz + 0.21));
  m.add(box(0.048, 0.048, 0.026, oakWood, hx, 0.585, hz + 0.212));

  // Башенка-сигнатурка с колоколом и вращающимся флюгером (rotor)
  m.add(box(0.11, 0.14, 0.11, wallCream, hx, 0.76, hz - 0.08));
  m.add(box(0.06, 0.08, 0.12, 0x1e293b, hx, 0.77, hz - 0.08));
  m.add(cone(0.03, 0.055, 8, brass, hx, 0.77, hz - 0.08));
  const bellCap = cone(0.085, 0.14, 4, roofDark, hx, 0.9, hz - 0.08);
  bellCap.rotation.y = Math.PI / 4;
  m.add(bellCap);

  m.add(cyl(0.008, 0.012, 0.1, 6, iron, hx, 1.01, hz - 0.08));
  const medRotor = new THREE.Group();
  medRotor.position.set(hx, 1.05, hz - 0.08);
  medRotor.add(box(0.09, 0.038, 0.008, brass, 0.042, 0, 0));
  medRotor.add(box(0.01, 0.048, 0.01, iron, 0, 0, 0));
  m.add(medRotor);

  // 3. Круглый полосатый шатёр мануфактурщика (справа-сзади)
  const tx = 0.24;
  const tz = -0.23;
  m.add(cyl(0.165, 0.175, 0.03, 12, oakWood, tx, 0.057, tz));
  for (let i = 0; i < 6; i++) {
    const a = (i * Math.PI) / 3;
    m.add(
      box(
        0.02,
        0.26,
        0.02,
        darkWood,
        tx + Math.cos(a) * 0.145,
        0.19,
        tz + Math.sin(a) * 0.145,
      ),
    );
  }
  m.add(cone(0.195, 0.22, 12, 0x1d4ed8, tx, 0.43, tz));
  m.add(cyl(0.185, 0.185, 0.026, 12, 0xf8fafc, tx, 0.32, tz));
  m.add(cone(0.026, 0.07, 8, brass, tx, 0.57, tz));

  m.add(box(0.22, 0.085, 0.14, oakWood, tx, 0.105, tz + 0.03));
  for (const [rx, ry, col] of [
    [-0.06, 0.168, 0xec4899],
    [0.0, 0.168, 0x38bdf8],
    [0.06, 0.168, 0xa855f7],
    [-0.03, 0.205, 0xf59e0b],
    [0.03, 0.205, 0x10b981],
  ]) {
    const roll = cyl(0.02, 0.02, 0.12, 8, col, tx + rx, ry, tz + 0.03);
    roll.rotation.x = Math.PI / 2;
    m.add(roll);
  }

  // 4. Исторический рыночный крест / колодец на ступенчатом подиуме (по центру площади)
  const fx = 0.06;
  const fz = 0.05;
  m.add(cyl(0.145, 0.155, 0.028, 8, stoneGray, fx, 0.056, fz));
  m.add(cyl(0.115, 0.125, 0.085, 8, cobbleBorder, fx, 0.105, fz));
  m.add(cyl(0.095, 0.095, 0.012, 8, 0x0ea5e9, fx, 0.145, fz, 0x0284c7));

  m.add(cyl(0.026, 0.036, 0.25, 8, stoneGray, fx, 0.23, fz));
  m.add(box(0.11, 0.024, 0.024, stoneGray, fx, 0.31, fz));
  m.add(cone(0.032, 0.075, 8, brass, fx, 0.385, fz));

  // 5. Два открытых торговых прилавка с полосатыми тентами
  addSlopedAwningStall(m, {
    x: -0.24,
    z: 0.23,
    rotY: 0.32,
    mainColor: 0xdc2626,
    stripeColor: 0xfef3c7,
    counterWood: oakWood,
    darkWood,
    buildGoods: (s) => {
      s.add(box(0.095, 0.014, 0.11, plankGold, -0.085, 0.16, 0.01));
      for (const bz of [-0.022, 0.028]) {
        s.add(box(0.07, 0.03, 0.04, 0xd97706, -0.085, 0.18, bz));
      }
      s.add(cyl(0.04, 0.03, 0.042, 8, timberWood, 0.01, 0.175, 0.01));
      s.add(cyl(0.034, 0.034, 0.016, 8, 0xef4444, 0.01, 0.198, 0.01));
      s.add(cyl(0.036, 0.042, 0.06, 8, 0xfef3c7, 0.095, 0.185, 0.01));
    },
  });

  addSlopedAwningStall(m, {
    x: 0.27,
    z: 0.08,
    rotY: -0.45,
    mainColor: 0xd97706,
    stripeColor: 0xfef08a,
    counterWood: timberWood,
    darkWood,
    buildGoods: (s) => {
      for (const [kx, col] of [
        [-0.08, 0xb45309],
        [-0.01, 0x9a3412],
      ]) {
        s.add(cyl(0.022, 0.032, 0.06, 8, col, kx, 0.185, 0.01));
        s.add(cyl(0.026, 0.016, 0.022, 8, col, kx, 0.222, 0.01));
      }
      s.add(cyl(0.034, 0.034, 0.075, 8, oakWood, 0.08, 0.192, 0.01));
      s.add(cyl(0.037, 0.037, 0.012, 8, iron, 0.08, 0.192, 0.01));
    },
  });

  // 6. Мешки с зерном, бочки и купеческая двуколка
  m.add(cyl(0.038, 0.046, 0.095, 8, 0xfef3c7, 0.03, 0.09, -0.26));
  m.add(cyl(0.041, 0.041, 0.012, 8, oakWood, 0.03, 0.118, -0.26));

  for (const [bx, bz] of [
    [-0.03, 0.34],
    [0.05, 0.36],
  ]) {
    m.add(cyl(0.04, 0.04, 0.115, 10, oakWood, bx, 0.1, bz));
    m.add(cyl(0.043, 0.043, 0.012, 10, iron, bx, 0.07, bz));
    m.add(cyl(0.043, 0.043, 0.012, 10, iron, bx, 0.13, bz));
  }

  m.add(box(0.2, 0.07, 0.14, timberWood, 0.25, 0.115, 0.3));
  m.add(box(0.21, 0.015, 0.15, darkWood, 0.25, 0.154, 0.3));
  m.add(box(0.085, 0.055, 0.095, brass, 0.21, 0.182, 0.3));
  m.add(cyl(0.036, 0.042, 0.075, 8, 0xfef3c7, 0.295, 0.188, 0.3));

  for (const oz of [0.222, 0.378]) {
    const wheel = cyl(0.052, 0.052, 0.018, 12, darkWood, 0.25, 0.092, oz);
    wheel.rotation.x = Math.PI / 2;
    m.add(wheel);
    const hub = cyl(0.016, 0.016, 0.024, 8, iron, 0.25, 0.092, oz);
    hub.rotation.x = Math.PI / 2;
    m.add(hub);
  }
  m.add(box(0.13, 0.015, 0.015, darkWood, 0.11, 0.095, 0.26));
  m.add(box(0.13, 0.015, 0.015, darkWood, 0.11, 0.095, 0.34));

  m.add(box(0.03, 0.42, 0.03, darkWood, 0.38, 0.25, 0.38));
  m.add(box(0.085, 0.02, 0.02, iron, 0.35, 0.44, 0.38));
  m.add(box(0.046, 0.06, 0.046, 0xfef08a, 0.31, 0.4, 0.38, 0xf59e0b));

  return { group: m, rotor: medRotor };
}

function buildIndustrialMarket() {
  const m = new THREE.Group();
  const brick = 0x991b1b;
  const darkBrick = 0x7f1d1d;
  const stone = 0x64748b;
  const trim = 0xe2e8f0;
  const steel = 0x334155;
  const iron = 0x1e293b;
  const glass = 0xbae6fd;

  m.add(box(0.9, 0.03, 0.9, 0x94a3b8, 0, 0.015, 0));
  m.add(box(0.82, 0.07, 0.68, stone, 0, 0.065, -0.04));

  m.add(box(0.76, 0.38, 0.6, brick, 0, 0.29, -0.04));
  for (const dx of [-0.36, -0.14, 0.14, 0.36]) {
    m.add(box(0.045, 0.4, 0.63, darkBrick, dx, 0.29, -0.04));
  }
  m.add(box(0.8, 0.03, 0.64, trim, 0, 0.49, -0.04));

  for (const dx of [-0.25, 0.25]) {
    m.add(box(0.14, 0.22, 0.025, 0xfef08a, dx, 0.27, 0.265, 0xf59e0b));
    m.add(box(0.15, 0.02, 0.03, trim, dx, 0.39, 0.265));
  }
  for (const dz of [-0.18, 0.1]) {
    m.add(box(0.025, 0.2, 0.14, 0xfef08a, -0.385, 0.28, dz, 0xf59e0b));
    m.add(box(0.025, 0.2, 0.14, 0xfef08a, 0.385, 0.28, dz, 0xf59e0b));
  }
  m.add(box(0.18, 0.26, 0.03, iron, 0, 0.23, 0.265));
  const awning = box(0.24, 0.025, 0.14, 0xdc2626, 0, 0.37, 0.32);
  awning.rotation.x = 0.25;
  m.add(awning);
  m.add(pitchedRoof(0.82, 0.22, 0.66, steel, 0, 0.5, -0.04));
  m.add(box(0.46, 0.07, 0.22, glass, 0, 0.69, -0.08, 0x38bdf8));
  m.add(pitchedRoof(0.5, 0.07, 0.24, iron, 0, 0.725, -0.08));
  m.add(box(0.18, 0.22, 0.18, brick, 0, 0.72, 0.16));
  m.add(box(0.21, 0.025, 0.21, trim, 0, 0.83, 0.16));
  const clock = cyl(0.055, 0.055, 0.02, 12, 0xfef08a, 0, 0.73, 0.252);
  clock.rotation.x = Math.PI / 2;
  m.add(clock);
  const cupola = cone(0.13, 0.18, 4, steel, 0, 0.93, 0.16);
  cupola.rotation.y = Math.PI / 4;
  m.add(cupola);
  m.add(box(0.2, 0.09, 0.12, 0x78350f, -0.25, 0.075, 0.37));
  m.add(box(0.07, 0.04, 0.09, 0xf59e0b, -0.3, 0.14, 0.37));
  m.add(box(0.07, 0.04, 0.09, 0xef4444, -0.2, 0.14, 0.37));
  m.add(cyl(0.015, 0.022, 0.36, 8, iron, 0.34, 0.21, 0.37));
  m.add(box(0.05, 0.065, 0.05, 0xfef08a, 0.34, 0.41, 0.37, 0xf59e0b));
  return m;
}
function buildModernMarket() {
  const m = new THREE.Group();
  const pavement = 0xcbd5e1;
  const concrete = 0x94a3b8;
  const wallWhite = 0xf8fafc;
  const accentTeal = 0x0d9488;
  const steel = 0x334155;
  const iron = 0x1e293b;
  const glass = 0xbae6fd;
  m.add(box(0.9, 0.03, 0.9, pavement, 0, 0.015, 0));
  m.add(box(0.84, 0.05, 0.68, concrete, 0, 0.055, -0.04));
  m.add(box(0.8, 0.44, 0.62, wallWhite, 0, 0.3, -0.04));
  for (const dx of [-0.38, -0.14, 0.14, 0.38]) {
    m.add(box(0.035, 0.46, 0.64, concrete, dx, 0.3, -0.04));
  }
  for (const fy of [0.2, 0.39]) {
    for (const dx of [-0.26, 0.26]) {
      m.add(box(0.18, 0.13, 0.025, 0xfef08a, dx, fy, 0.275, 0xf59e0b));
    }
  }
  m.add(box(0.22, 0.24, 0.028, glass, 0, 0.2, 0.275, 0x38bdf8));
  m.add(box(0.26, 0.026, 0.16, accentTeal, 0, 0.34, 0.33));
  m.add(box(0.46, 0.075, 0.035, accentTeal, 0, 0.56, 0.26));
  m.add(box(0.84, 0.035, 0.66, steel, 0, 0.535, -0.04));
  m.add(box(0.34, 0.08, 0.24, concrete, 0, 0.59, -0.12));
  for (const dx of [-0.34, 0.34]) {
    m.add(box(0.12, 0.05, 0.1, concrete, dx, 0.055, 0.37));
    m.add(box(0.09, 0.04, 0.07, 0x16a34a, dx, 0.095, 0.37));
    m.add(cyl(0.014, 0.018, 0.4, 8, iron, dx, 0.23, 0.37));
    m.add(box(0.06, 0.02, 0.03, 0xfef08a, dx, 0.43, 0.37, 0xf59e0b));
  }
  return m;
}
export function buildMarket(g) {
  const med = buildMedievalMarket();
  const industrial = buildIndustrialMarket();
  const modern = buildModernMarket();
  industrial.visible = false;
  modern.visible = false;
  g.add(med.group, industrial, modern);
  g.userData.rotor = med.rotor;
  g.userData.rotorAxis = "y";
  g.userData.eraModels = {
    medieval: med.group,
    industrial,
    modern,
  };
  return 0.62;
}
