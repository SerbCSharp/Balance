import * as THREE from "three";
import { box, cyl, cone, pitchedRoof } from "../meshPrimitives.js";

/** Двускатная тёсовая крыша с горизонтальными рядами досок параллельно земле */
function buildMarketClapboardRoof(
  spanX,
  height,
  lengthZ,
  roofColor,
  boardTrimColor,
  ridgeColor,
  x,
  y,
  z,
) {
  const roof = new THREE.Group();
  roof.position.set(x, y, z);

  roof.add(pitchedRoof(spanX, height, lengthZ, roofColor, 0, 0, 0));
  roof.add(box(0.02, 0.018, lengthZ + 0.016, ridgeColor, 0, height + 0.005, 0));

  const halfSpan = spanX / 2;
  const slopeLen = Math.hypot(halfSpan, height);
  const slopeAngle = Math.atan2(height, halfSpan);
  const nx = height / slopeLen;
  const ny = halfSpan / slopeLen;
  const normalOffset = 0.008;

  const rows = 4;
  for (let i = 1; i <= rows; i++) {
    const t = i / (rows + 1);
    const baseRx = halfSpan * t;
    const baseRy = height * (1 - t);

    for (const side of [-1, 1]) {
      const board = box(
        0.011,
        0.011,
        lengthZ + 0.008,
        boardTrimColor,
        side * (baseRx + nx * normalOffset),
        baseRy + ny * normalOffset,
        0,
      );
      board.rotation.z = -side * slopeAngle;
      roof.add(board);
    }
  }

  return roof;
}

function addSlopedAwningStall(
  m,
  { x, z, rotY = 0, mainColor, stripeColor, counterWood, darkWood, buildGoods },
) {
  const stall = new THREE.Group();
  stall.position.set(x, 0, z);
  stall.rotation.y = rotY;

  stall.add(box(0.28, 0.095, 0.18, counterWood, 0, 0.085, 0));
  stall.add(box(0.3, 0.016, 0.2, darkWood, 0, 0.14, 0));

  for (const ox of [-0.125, 0.125]) {
    stall.add(box(0.018, 0.27, 0.018, darkWood, ox, 0.175, -0.075));
    stall.add(box(0.018, 0.21, 0.018, darkWood, ox, 0.145, 0.075));
  }
  stall.add(box(0.27, 0.016, 0.016, darkWood, 0, 0.3, -0.075));
  stall.add(box(0.27, 0.016, 0.016, darkWood, 0, 0.24, 0.075));

  const awning = new THREE.Group();
  awning.position.set(0, 0.28, 0);
  awning.rotation.x = 0.34;

  const stripes = [-0.105, -0.035, 0.035, 0.105];
  stripes.forEach((sx, idx) => {
    const col = idx % 2 === 0 ? mainColor : stripeColor;
    awning.add(box(0.07, 0.014, 0.21, col, sx, 0, 0));
  });
  stall.add(awning);

  stripes.forEach((sx, idx) => {
    const col = idx % 2 === 0 ? mainColor : stripeColor;
    stall.add(box(0.07, 0.028, 0.012, col, sx, 0.23, 0.098));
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
  const roofShingle = 0x7c2d12;
  const cobbleLight = 0xcbd5e1;
  const cobbleBorder = 0x94a3b8;
  const stoneGray = 0x64748b;
  const iron = 0x334155;
  const brass = 0xf59e0b;

  // 1. Мощёная рыночная площадь с каменным поребриком (верх мостовой на y = 0.042)
  m.add(box(0.92, 0.03, 0.92, cobbleBorder, 0, 0.015, 0));
  m.add(box(0.84, 0.012, 0.84, cobbleLight, 0, 0.036, 0));

  // 2. Открытый деревянный весовой павильон (торговый навес) на каменном подиуме (слева-сзади)
  const hx = -0.2;
  const hz = -0.22;

  m.add(box(0.46, 0.035, 0.36, stoneGray, hx, 0.058, hz));
  m.add(box(0.44, 0.14, 0.035, stoneGray, hx, 0.145, hz - 0.155));

  for (const dx of [-0.19, 0, 0.19]) {
    for (const dz of [-0.15, 0.15]) {
      m.add(box(0.028, 0.27, 0.028, darkWood, hx + dx, 0.21, hz + dz));
    }
  }
  m.add(box(0.44, 0.024, 0.34, darkWood, hx, 0.352, hz));

  // Прилавок весовщика внутри павильона, латунные весы, сундук и мешок зерна
  m.add(box(0.28, 0.085, 0.14, oakWood, hx - 0.02, 0.118, hz + 0.03));
  m.add(box(0.3, 0.016, 0.16, darkWood, hx - 0.02, 0.165, hz + 0.03));
  m.add(cyl(0.008, 0.012, 0.095, 6, brass, hx + 0.05, 0.215, hz + 0.04));
  m.add(box(0.075, 0.008, 0.008, brass, hx + 0.05, 0.252, hz + 0.04));

  m.add(box(0.11, 0.085, 0.085, plankGold, hx - 0.11, 0.118, hz - 0.09));
  m.add(cyl(0.036, 0.042, 0.09, 8, 0xfef3c7, hx + 0.12, 0.12, hz - 0.08));
  m.add(cyl(0.039, 0.039, 0.01, 8, oakWood, hx + 0.12, 0.148, hz - 0.08));

  // Крутая тёсовая крыша весового навеса с чистым деревянным коньком
  m.add(
    buildMarketClapboardRoof(
      0.5,
      0.22,
      0.4,
      roofShingle,
      darkWood,
      darkWood,
      hx,
      0.364,
      hz,
    ),
  );

  for (const [sx, rot] of [
    [-0.13, 0.72],
    [0.13, -0.72],
  ]) {
    const barge = box(0.32, 0.02, 0.024, darkWood, hx + sx, 0.478, hz + 0.195);
    barge.rotation.z = rot;
    m.add(barge);
  }

  // 3. Круглый полосатый шатёр купца-мануфактурщика (справа-сзади)
  const tx = 0.24;
  const tz = -0.23;
  m.add(cyl(0.16, 0.17, 0.028, 12, oakWood, tx, 0.056, tz));
  for (let i = 0; i < 6; i++) {
    const a = (i * Math.PI) / 3;
    m.add(
      box(
        0.02,
        0.25,
        0.02,
        darkWood,
        tx + Math.cos(a) * 0.14,
        0.185,
        tz + Math.sin(a) * 0.14,
      ),
    );
  }
  m.add(cone(0.19, 0.21, 12, 0x1d4ed8, tx, 0.415, tz));
  m.add(cyl(0.18, 0.18, 0.024, 12, 0xf8fafc, tx, 0.31, tz));
  m.add(cone(0.024, 0.065, 8, brass, tx, 0.55, tz));

  m.add(box(0.21, 0.08, 0.13, oakWood, tx, 0.1, tz + 0.025));
  for (const [rx, ry, col] of [
    [-0.055, 0.16, 0xdc2626],
    [0.0, 0.16, 0x0284c7],
    [0.055, 0.16, 0xd97706],
    [-0.028, 0.195, 0xfef3c7],
    [0.028, 0.195, 0x15803d],
  ]) {
    const roll = cyl(0.019, 0.019, 0.115, 8, col, tx + rx, ry, tz + 0.025);
    roll.rotation.x = Math.PI / 2;
    m.add(roll);
  }

  // 4. Каменный рыночный колодец с крестом на ступенчатом подиуме (по центру площади)
  const fx = 0.04;
  const fz = 0.03;
  m.add(cyl(0.135, 0.145, 0.026, 8, stoneGray, fx, 0.055, fz));
  m.add(cyl(0.105, 0.115, 0.08, 8, cobbleBorder, fx, 0.1, fz));
  m.add(cyl(0.088, 0.088, 0.01, 8, 0x0ea5e9, fx, 0.14, fz, 0x0284c7));

  m.add(cyl(0.024, 0.032, 0.23, 8, stoneGray, fx, 0.215, fz));
  m.add(box(0.1, 0.022, 0.022, stoneGray, fx, 0.29, fz));
  m.add(cone(0.028, 0.068, 8, brass, fx, 0.36, fz));

  // 5. Два открытых торговых прилавка с полосатыми тентами
  addSlopedAwningStall(m, {
    x: -0.24,
    z: 0.23,
    rotY: 0.24,
    mainColor: 0xdc2626,
    stripeColor: 0xfef3c7,
    counterWood: oakWood,
    darkWood,
    buildGoods: (s) => {
      s.add(box(0.09, 0.014, 0.105, plankGold, -0.08, 0.155, 0.01));
      for (const bz of [-0.02, 0.026]) {
        s.add(box(0.065, 0.028, 0.038, 0xd97706, -0.08, 0.175, bz));
      }
      s.add(cyl(0.038, 0.028, 0.04, 8, timberWood, 0.01, 0.17, 0.01));
      s.add(cyl(0.032, 0.032, 0.015, 8, 0xef4444, 0.01, 0.192, 0.01));
      s.add(cyl(0.034, 0.04, 0.056, 8, 0xfef3c7, 0.09, 0.18, 0.01));
    },
  });

  addSlopedAwningStall(m, {
    x: 0.27,
    z: 0.07,
    rotY: -0.28,
    mainColor: 0xd97706,
    stripeColor: 0xfef08a,
    counterWood: timberWood,
    darkWood,
    buildGoods: (s) => {
      for (const [kx, col] of [
        [-0.075, 0xb45309],
        [-0.01, 0x9a3412],
      ]) {
        s.add(cyl(0.02, 0.03, 0.056, 8, col, kx, 0.178, 0.01));
        s.add(cyl(0.024, 0.015, 0.02, 8, col, kx, 0.212, 0.01));
      }
      s.add(cyl(0.032, 0.032, 0.07, 8, oakWood, 0.075, 0.185, 0.01));
      s.add(cyl(0.035, 0.035, 0.011, 8, iron, 0.075, 0.185, 0.01));
    },
  });

  // 6. Бочки, купеческая двуколка на оси и фонарный столб
  for (const [bx, bz] of [
    [-0.04, 0.33],
    [0.04, 0.35],
  ]) {
    m.add(cyl(0.038, 0.038, 0.11, 10, oakWood, bx, 0.097, bz));
    m.add(cyl(0.041, 0.041, 0.011, 10, iron, bx, 0.068, bz));
    m.add(cyl(0.041, 0.041, 0.011, 10, iron, bx, 0.126, bz));
  }

  const cartX = 0.24;
  const cartZ = 0.31;
  m.add(box(0.19, 0.065, 0.135, timberWood, cartX, 0.115, cartZ));
  m.add(box(0.2, 0.014, 0.145, darkWood, cartX, 0.152, cartZ));
  m.add(box(0.08, 0.05, 0.09, brass, cartX - 0.04, 0.178, cartZ));
  m.add(cyl(0.034, 0.04, 0.07, 8, 0xfef3c7, cartX + 0.045, 0.184, cartZ));

  const axle = cyl(0.01, 0.01, 0.185, 8, iron, cartX, 0.09, cartZ);
  axle.rotation.x = Math.PI / 2;
  m.add(axle);

  for (const oz of [cartZ - 0.08, cartZ + 0.08]) {
    const wheel = cyl(0.05, 0.05, 0.016, 12, darkWood, cartX, 0.09, oz);
    wheel.rotation.x = Math.PI / 2;
    m.add(wheel);
    const hub = cyl(0.015, 0.015, 0.022, 8, iron, cartX, 0.09, oz);
    hub.rotation.x = Math.PI / 2;
    m.add(hub);
  }
  for (const sz of [cartZ - 0.04, cartZ + 0.04]) {
    const shaft = box(0.13, 0.014, 0.014, darkWood, cartX - 0.13, 0.074, sz);
    shaft.rotation.z = 0.24;
    m.add(shaft);
  }

  m.add(box(0.028, 0.38, 0.028, darkWood, 0.39, 0.23, 0.39));
  m.add(box(0.08, 0.018, 0.018, iron, 0.36, 0.41, 0.39));
  m.add(box(0.044, 0.056, 0.044, 0xfef08a, 0.32, 0.37, 0.39, 0xf59e0b));

  return m;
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
  const medieval = buildMedievalMarket();
  const industrial = buildIndustrialMarket();
  const modern = buildModernMarket();
  industrial.visible = false;
  modern.visible = false;
  g.add(medieval, industrial, modern);
  g.userData.eraModels = {
    medieval,
    industrial,
    modern,
  };
  return 0.72;
}
