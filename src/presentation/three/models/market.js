import * as THREE from "three";
import { box, cyl, cone, pitchedRoof } from "../meshPrimitives.js";

function addSlopedAwningStall(
  m,
  { x, z, rotY = 0, mainColor, stripeColor, counterWood, darkWood, buildGoods },
) {
  const stall = new THREE.Group();
  stall.position.set(x, 0, z);
  stall.rotation.y = rotY;

  // Прилавок с передней обшивкой и столешницей
  stall.add(box(0.32, 0.105, 0.2, counterWood, 0, 0.09, 0));
  stall.add(box(0.34, 0.018, 0.22, darkWood, 0, 0.15, 0));

  // Задние высокие и передние низкие стойки для наклонного навеса
  for (const ox of [-0.145, 0.145]) {
    stall.add(box(0.02, 0.31, 0.02, darkWood, ox, 0.195, -0.085));
    stall.add(box(0.02, 0.24, 0.02, darkWood, ox, 0.16, 0.085));
  }
  stall.add(box(0.31, 0.018, 0.018, darkWood, 0, 0.34, -0.085));
  stall.add(box(0.31, 0.018, 0.018, darkWood, 0, 0.27, 0.085));

  // Полосатый наклонный тканевый навес (тент) + передний ламбрекен
  const awning = new THREE.Group();
  awning.position.set(0, 0.315, 0);
  awning.rotation.x = 0.36;

  const stripes = [-0.12, -0.04, 0.04, 0.12];
  stripes.forEach((sx, idx) => {
    const col = idx % 2 === 0 ? mainColor : stripeColor;
    awning.add(box(0.08, 0.014, 0.24, col, sx, 0, 0));
  });
  stall.add(awning);

  // Свисающая передняя кайма тента
  stripes.forEach((sx, idx) => {
    const col = idx % 2 === 0 ? mainColor : stripeColor;
    stall.add(box(0.08, 0.032, 0.012, col, sx, 0.258, 0.112));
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
  const iron = 0x334155;
  const brass = 0xf59e0b;

  // 1. Мощёная рыночная площадь с каменным поребриком
  m.add(box(0.92, 0.03, 0.92, cobbleBorder, 0, 0.015, 0));
  m.add(box(0.84, 0.014, 0.84, cobbleLight, 0, 0.035, 0));

  // 2. Центральный восьмигранный каменный фонтан со столбом и гербом
  m.add(cyl(0.155, 0.165, 0.03, 8, stoneGray, 0.01, 0.055, 0.01));
  m.add(cyl(0.125, 0.135, 0.09, 8, cobbleBorder, 0.01, 0.11, 0.01));
  m.add(cyl(0.105, 0.105, 0.012, 8, 0x0ea5e9, 0.01, 0.152, 0.01, 0x0284c7));

  // Центральная колонна фонтана с медными изливами и навершием
  m.add(cyl(0.032, 0.044, 0.24, 8, stoneGray, 0.01, 0.22, 0.01));
  m.add(cyl(0.052, 0.042, 0.03, 8, cobbleBorder, 0.01, 0.34, 0.01));
  m.add(cone(0.046, 0.08, 8, brass, 0.01, 0.395, 0.01));

  // 3. Три тематические торговые лавки с полосатыми навесами
  // Лавка №1 (слева-сзади): Хлеб и бакалея
  addSlopedAwningStall(m, {
    x: -0.24,
    z: -0.25,
    rotY: 0.18,
    mainColor: 0xdc2626,
    stripeColor: 0xfef3c7,
    counterWood: oakWood,
    darkWood,
    buildGoods: (s) => {
      // Буханки хлеба на подносе
      s.add(box(0.1, 0.014, 0.12, plankGold, -0.09, 0.165, 0.01));
      for (const bz of [-0.025, 0.03]) {
        s.add(box(0.075, 0.032, 0.042, 0xd97706, -0.09, 0.185, bz));
      }
      // Корзина с красными яблоками
      s.add(cyl(0.042, 0.032, 0.045, 8, timberWood, 0.01, 0.18, 0.01));
      s.add(cyl(0.036, 0.036, 0.018, 8, 0xef4444, 0.01, 0.205, 0.01));
      // Открытый мешок с крупой/мукой
      s.add(cyl(0.038, 0.044, 0.065, 8, 0xfef3c7, 0.1, 0.19, 0.01));
    },
  });

  // Лавка №2 (справа-сзади): Ткани и сукно
  addSlopedAwningStall(m, {
    x: 0.25,
    z: -0.24,
    rotY: -0.22,
    mainColor: 0x1d4ed8,
    stripeColor: 0xf8fafc,
    counterWood: oakWood,
    darkWood,
    buildGoods: (s) => {
      // Рулоны разноцветных тканей вдоль прилавка
      const rolls = [
        { ox: -0.09, oy: 0.182, col: 0xec4899 },
        { ox: -0.01, oy: 0.182, col: 0x38bdf8 },
        { ox: 0.07, oy: 0.182, col: 0xa855f7 },
        { ox: -0.05, oy: 0.222, col: 0xf59e0b },
        { ox: 0.03, oy: 0.222, col: 0x10b981 },
      ];
      for (const r of rolls) {
        const roll = cyl(0.024, 0.024, 0.14, 8, r.col, r.ox, r.oy, 0.01);
        roll.rotation.x = Math.PI / 2;
        s.add(roll);
      }
    },
  });

  // Лавка №3 (слева-спереди): Гончарные изделия и мёд
  addSlopedAwningStall(m, {
    x: -0.24,
    z: 0.24,
    rotY: 0.42,
    mainColor: 0xd97706,
    stripeColor: 0xfef08a,
    counterWood: timberWood,
    darkWood,
    buildGoods: (s) => {
      // Глиняные кувшины и амфоры
      for (const [kx, col] of [
        [-0.09, 0xb45309],
        [-0.02, 0x9a3412],
      ]) {
        s.add(cyl(0.024, 0.034, 0.065, 8, col, kx, 0.19, 0.01));
        s.add(cyl(0.028, 0.018, 0.024, 8, col, kx, 0.23, 0.01));
      }
      // Бочонок с обручем на прилавке
      s.add(cyl(0.036, 0.036, 0.08, 8, oakWood, 0.08, 0.198, 0.01));
      s.add(cyl(0.039, 0.039, 0.012, 8, iron, 0.08, 0.198, 0.01));
    },
  });

  // 4. Мешки с зерном и ящики у фонтана
  m.add(cyl(0.04, 0.048, 0.1, 8, 0xfef3c7, -0.05, 0.09, -0.28));
  m.add(cyl(0.043, 0.043, 0.012, 8, oakWood, -0.05, 0.12, -0.28));
  m.add(cyl(0.038, 0.046, 0.09, 8, 0xfde68a, 0.04, 0.085, -0.26));

  // Бочки с железными обручами внизу
  for (const [bx, bz] of [
    [0.03, 0.34],
    [-0.05, 0.36],
  ]) {
    m.add(cyl(0.042, 0.042, 0.12, 10, oakWood, bx, 0.1, bz));
    m.add(cyl(0.045, 0.045, 0.012, 10, iron, bx, 0.07, bz));
    m.add(cyl(0.045, 0.045, 0.012, 10, iron, bx, 0.13, bz));
  }

  // 5. Купеческая двуколка (тележка) с товаром справа спереди
  m.add(box(0.22, 0.075, 0.15, timberWood, 0.25, 0.115, 0.21));
  m.add(box(0.23, 0.016, 0.16, darkWood, 0.25, 0.155, 0.21));
  m.add(box(0.09, 0.06, 0.1, brass, 0.21, 0.185, 0.21));
  m.add(cyl(0.038, 0.044, 0.08, 8, 0xfef3c7, 0.3, 0.19, 0.21));

  for (const oz of [0.128, 0.292]) {
    const wheel = cyl(0.055, 0.055, 0.02, 12, darkWood, 0.25, 0.092, oz);
    wheel.rotation.x = Math.PI / 2;
    m.add(wheel);
    const hub = cyl(0.018, 0.018, 0.026, 8, iron, 0.25, 0.092, oz);
    hub.rotation.x = Math.PI / 2;
    m.add(hub);
  }
  m.add(box(0.14, 0.016, 0.016, darkWood, 0.1, 0.095, 0.17));
  m.add(box(0.14, 0.016, 0.016, darkWood, 0.1, 0.095, 0.25));

  // 6. Кованый рыночный фонарь на углу площади
  m.add(box(0.032, 0.44, 0.032, darkWood, 0.37, 0.26, 0.36));
  m.add(box(0.09, 0.022, 0.022, iron, 0.34, 0.46, 0.36));
  m.add(box(0.05, 0.065, 0.05, 0xfef08a, 0.3, 0.42, 0.36, 0xf59e0b));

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

  // 1. Благоустроенная городская площадь с тротуарной плиткой
  m.add(box(0.9, 0.03, 0.9, pavement, 0, 0.015, 0));
  m.add(box(0.84, 0.05, 0.68, concrete, 0, 0.055, -0.04));

  // 2. Двухэтажный стеклянно-бетонный универмаг середины XX века
  m.add(box(0.8, 0.44, 0.62, wallWhite, 0, 0.3, -0.04));
  // Вертикальные бетонные пилоны фасада
  for (const dx of [-0.38, -0.14, 0.14, 0.38]) {
    m.add(box(0.035, 0.46, 0.64, concrete, dx, 0.3, -0.04));
  }

  // Панорамные витрины 1-го и 2-го этажей
  for (const fy of [0.2, 0.39]) {
    for (const dx of [-0.26, 0.26]) {
      m.add(box(0.18, 0.13, 0.025, 0xfef08a, dx, fy, 0.275, 0xf59e0b));
    }
  }
  // Центральный стеклянный вход и вывеска универмага
  m.add(box(0.22, 0.24, 0.028, glass, 0, 0.2, 0.275, 0x38bdf8));
  m.add(box(0.26, 0.026, 0.16, accentTeal, 0, 0.34, 0.33));
  m.add(box(0.46, 0.075, 0.035, accentTeal, 0, 0.56, 0.26));

  // 3. Плоская кровля с парапетом и вентиляционной надстройкой
  m.add(box(0.84, 0.035, 0.66, steel, 0, 0.535, -0.04));
  m.add(box(0.34, 0.08, 0.24, concrete, 0, 0.59, -0.12));

  // 4. Клумбы и современные уличные фонари перед входом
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
  return 0.62;
}
