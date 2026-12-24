import * as THREE from "three";
import { box, cyl, pitchedRoof } from "../meshPrimitives.js";

function buildMedievalBrickKiln() {
  const m = new THREE.Group();
  const brick = 0xb91c1c;
  const darkBrick = 0x7f1d1d;
  const clay = 0xd97706;
  const wetClay = 0xb45309;
  const darkWood = 0x451a03;
  const oakWood = 0x78350f;
  const warmTimber = 0x92400e;
  const stone = 0x64748b;
  const lightStone = 0x94a3b8;
  const iron = 0x1e293b;

  // 1. Земляной глиняный двор с мощёным пятачком у печи
  m.add(box(0.88, 0.03, 0.88, 0x78716c, 0, 0.015, 0));
  m.add(box(0.46, 0.01, 0.48, stone, 0.17, 0.034, -0.1));

  // 2. Сводчатая печь обжига кирпича с контрфорсами (справа-сзади)
  const kx = 0.2;
  const kz = -0.14;

  m.add(box(0.4, 0.07, 0.44, stone, kx, 0.06, kz));
  m.add(box(0.36, 0.24, 0.4, brick, kx, 0.21, kz));

  // Свод печи (слегка выступает спереди/сзади, чтобы не мерцать)
  const vault = cyl(0.182, 0.182, 0.408, 16, darkBrick, kx, 0.33, kz);
  vault.rotation.x = Math.PI / 2;
  m.add(vault);

  // Боковые каменные контрфорсы, удерживающие свод от распора
  for (const dx of [kx - 0.195, kx + 0.195]) {
    for (const dz of [kz - 0.12, kz + 0.12]) {
      m.add(box(0.036, 0.28, 0.055, lightStone, dx, 0.19, dz));
    }
  }

  // Пылающее устье топки с заслонкой
  m.add(box(0.2, 0.16, 0.03, stone, kx, 0.18, kz + 0.205));
  m.add(box(0.13, 0.11, 0.035, 0xf97316, kx, 0.165, kz + 0.208, 0xef4444));
  m.add(box(0.08, 0.07, 0.04, 0xfef08a, kx, 0.15, kz + 0.211, 0xf59e0b));

  // Вытяжная труба на своде печи
  m.add(box(0.15, 0.14, 0.15, darkBrick, kx, 0.54, kz - 0.08));
  m.add(box(0.12, 0.18, 0.12, brick, kx, 0.69, kz - 0.08));
  m.add(box(0.16, 0.03, 0.16, stone, kx, 0.79, kz - 0.08));

  // 3. Деревянный сушильный навес со стеллажами сырца (слева-сзади)
  const sx = -0.22;
  const sz = -0.16;

  for (const dx of [sx - 0.15, sx + 0.15]) {
    for (const dz of [sz - 0.16, sz + 0.16]) {
      m.add(box(0.028, 0.34, 0.028, darkWood, dx, 0.2, dz));
    }
  }
  m.add(pitchedRoof(0.36, 0.12, 0.38, oakWood, sx, 0.37, sz));
  m.add(box(0.028, 0.028, 0.4, darkWood, sx, 0.49, sz));

  // Две полки сушилки со свежесформованным глиняным сырцом
  for (const ry of [0.13, 0.24]) {
    m.add(box(0.28, 0.018, 0.28, warmTimber, sx, ry, sz));
    for (const bx of [sx - 0.075, sx + 0.01, sx + 0.095]) {
      m.add(box(0.06, 0.028, 0.1, clay, bx, ry + 0.024, sz - 0.06));
      m.add(box(0.06, 0.028, 0.1, wetClay, bx, ry + 0.024, sz + 0.06));
    }
  }

  // 4. Формовочный стол с деревянной рамкой-опокой и творилом для глины (слева спереди)
  m.add(box(0.22, 0.08, 0.16, oakWood, -0.25, 0.07, 0.2));
  m.add(box(0.24, 0.018, 0.18, darkWood, -0.25, 0.118, 0.2));
  // Комок сырой глины и деревянная форма для кирпича на столе
  m.add(box(0.08, 0.045, 0.08, wetClay, -0.3, 0.15, 0.2));
  m.add(box(0.075, 0.026, 0.11, warmTimber, -0.19, 0.14, 0.2));
  m.add(box(0.055, 0.028, 0.09, clay, -0.19, 0.142, 0.2));

  // Бочка с водой для смачивания форм
  m.add(cyl(0.038, 0.036, 0.095, 10, oakWood, -0.09, 0.078, 0.16));
  m.add(cyl(0.041, 0.041, 0.011, 10, iron, -0.09, 0.055, 0.16));
  m.add(cyl(0.041, 0.041, 0.011, 10, iron, -0.09, 0.1, 0.16));

  // 5. Паллета с обожжённым красным кирпичом и поленница дров (справа спереди)
  m.add(box(0.26, 0.022, 0.18, darkWood, 0.24, 0.042, 0.28));
  for (const [bx, by, bz] of [
    [0.17, 0.085, 0.24],
    [0.31, 0.085, 0.24],
    [0.17, 0.085, 0.32],
    [0.31, 0.085, 0.32],
    [0.24, 0.148, 0.28],
  ]) {
    m.add(box(0.115, 0.06, 0.068, brick, bx, by, bz));
  }

  // Поленница дров для топки печи (по центру спереди)
  m.add(box(0.18, 0.1, 0.13, warmTimber, -0.02, 0.08, 0.33));
  m.add(box(0.2, 0.018, 0.15, darkWood, -0.02, 0.14, 0.33));

  return m;
}

function buildIndustrialBrickKiln() {
  // Стадия II эпохи (Ренессанс — Крупная кирпично-черепичная мануфактура XVI века)
  const m = new THREE.Group();
  const brick = 0xb91c1c;
  const darkBrick = 0x7f1d1d;
  const clay = 0xd97706;
  const wetClay = 0xb45309;
  const darkWood = 0x451a03;
  const oakWood = 0x78350f;
  const warmTimber = 0x92400e;
  const limePlaster = 0xfef3c7;
  const coppiTile = 0x9a3412;
  const stone = 0x64748b;
  const lightStone = 0x94a3b8;
  const travertine = 0xcbd5e1;
  const iron = 0x1e293b;

  // 1. Булыжный двор мануфактуры с каменным поребриком
  m.add(box(0.9, 0.03, 0.9, stone, 0, 0.015, 0));
  m.add(box(0.84, 0.01, 0.84, lightStone, 0, 0.035, 0));

  // 2. Монументальный двухъярусный корпус обжиговой мануфактуры (справа-сзади, конёк на y = 0.82)
  const kx = 0.19;
  const kz = -0.14;

  // Каменный цоколь и первый обжиговой ярус (y = 0.04..0.38)
  m.add(box(0.48, 0.06, 0.46, stone, kx, 0.065, kz));
  m.add(box(0.44, 0.28, 0.42, brick, kx, 0.235, kz));

  // Ступенчатые кирпичные контрфорсы и железные стяжные ленты против распора свода (вместо руста)
  for (const dx of [kx - 0.232, kx + 0.232]) {
    for (const dz of [kz - 0.13, kz + 0.13]) {
      m.add(box(0.036, 0.28, 0.055, darkBrick, dx, 0.235, dz));
    }
  }
  for (const hy of [0.16, 0.31]) {
    m.add(box(0.452, 0.014, 0.432, iron, kx, hy, kz));
  }

  // Межэтажный каменный пояс marcapiano и верхний тёплый сушильный ярус (y = 0.39..0.60)
  m.add(box(0.47, 0.028, 0.45, travertine, kx, 0.39, kz));
  m.add(box(0.43, 0.19, 0.41, limePlaster, kx, 0.498, kz));
  m.add(box(0.46, 0.026, 0.44, stone, kx, 0.605, kz));

  // Проветриваемые окна верхнего сушильного яруса (без крестов)
  for (const wx of [kx - 0.11, kx + 0.11]) {
    m.add(box(0.088, 0.1, 0.022, travertine, wx, 0.5, kz + 0.207));
    m.add(box(0.064, 0.076, 0.026, 0xfef08a, wx, 0.5, kz + 0.21, 0xf59e0b));
    m.add(box(0.102, 0.014, 0.03, stone, wx, 0.446, kz + 0.209));
  }

  // Высокая двускатная черепичная кровля с резными консолями (коньковый брус на y = 0.82)
  m.add(pitchedRoof(0.52, 0.2, 0.5, coppiTile, kx, 0.62, kz));
  m.add(box(0.034, 0.034, 0.52, darkWood, kx, 0.82, kz));
  for (const cx of [kx - 0.18, kx, kx + 0.18]) {
    m.add(box(0.022, 0.028, 0.055, darkWood, cx, 0.606, kz + 0.22));
  }

  // Два пылающих топочных устья в каменных порталах
  for (const fx of [kx - 0.105, kx + 0.105]) {
    m.add(box(0.125, 0.15, 0.028, travertine, fx, 0.18, kz + 0.214));
    m.add(box(0.082, 0.1, 0.032, 0xf97316, fx, 0.165, kz + 0.218, 0xef4444));
    m.add(box(0.05, 0.065, 0.036, 0xfef08a, fx, 0.152, kz + 0.221, 0xf59e0b));
  }

  // Две высокие кирпичные трубы с тосканскими искрогасителями (верх на y = 1.03)
  for (const tx of [0.11, 0.31]) {
    m.add(box(0.11, 0.36, 0.11, darkBrick, tx, 0.78, -0.23));
    m.add(box(0.145, 0.024, 0.145, travertine, tx, 0.96, -0.23));
    m.add(box(0.13, 0.045, 0.13, brick, tx, 0.992, -0.23));
    m.add(box(0.15, 0.022, 0.15, travertine, tx, 1.025, -0.23));
  }

  // 3. Высокая ренессансная сушильная галерея tettoia на каменных столбах (слева-сзади, конёк на y = 0.69)
  const sx = -0.23;
  const sz = -0.15;

  for (const dx of [sx - 0.15, sx + 0.15]) {
    for (const dz of [sz - 0.17, sz + 0.17]) {
      m.add(box(0.036, 0.48, 0.036, travertine, dx, 0.275, dz));
    }
  }
  m.add(pitchedRoof(0.38, 0.16, 0.42, coppiTile, sx, 0.515, sz));
  m.add(box(0.03, 0.03, 0.44, darkWood, sx, 0.675, sz));

  // Три яруса сушильных полок со свежесформованным глиняным сырцом
  for (const ry of [0.14, 0.26, 0.38]) {
    m.add(box(0.28, 0.018, 0.3, warmTimber, sx, ry, sz));
    for (const bx of [sx - 0.075, sx + 0.01, sx + 0.095]) {
      m.add(box(0.06, 0.028, 0.11, clay, bx, ry + 0.024, sz - 0.065));
      m.add(box(0.06, 0.028, 0.11, wetClay, bx, ry + 0.024, sz + 0.065));
    }
  }

  // 4. Живой глиномяльный ворот (indRotor) для промешивания глины (слева спереди)
  const mixX = -0.26;
  const mixZ = 0.25;
  m.add(cyl(0.095, 0.105, 0.095, 14, oakWood, mixX, 0.085, mixZ));
  m.add(cyl(0.108, 0.108, 0.014, 14, iron, mixX, 0.065, mixZ));
  m.add(cyl(0.085, 0.085, 0.012, 14, wetClay, mixX, 0.135, mixZ));

  const indRotor = new THREE.Group();
  indRotor.position.set(mixX, 0.165, mixZ);
  indRotor.add(cyl(0.016, 0.018, 0.11, 8, darkWood, 0, -0.01, 0));
  indRotor.add(box(0.22, 0.016, 0.016, oakWood, 0.025, 0.036, 0));
  indRotor.add(box(0.012, 0.075, 0.012, warmTimber, 0.125, -0.002, 0));
  m.add(indRotor);

  // 5. Формовочный стол с двойной опокой и бочка с водой (по центру спереди)
  m.add(box(0.18, 0.08, 0.14, oakWood, -0.04, 0.078, 0.24));
  m.add(box(0.2, 0.018, 0.16, darkWood, -0.04, 0.125, 0.24));
  m.add(box(0.075, 0.026, 0.1, warmTimber, -0.04, 0.148, 0.24));
  m.add(box(0.055, 0.028, 0.08, clay, -0.04, 0.15, 0.24));

  m.add(cyl(0.036, 0.034, 0.095, 10, oakWood, 0.09, 0.085, 0.16));
  m.add(cyl(0.038, 0.038, 0.011, 10, iron, 0.09, 0.06, 0.16));
  m.add(cyl(0.038, 0.038, 0.011, 10, iron, 0.09, 0.11, 0.16));

  // 6. Паллета с обожжённым красным кирпичом (справа спереди)
  m.add(box(0.27, 0.022, 0.19, darkWood, 0.25, 0.048, 0.28));
  for (const [bx, by, bz] of [
    [0.18, 0.09, 0.238],
    [0.32, 0.09, 0.238],
    [0.18, 0.09, 0.322],
    [0.32, 0.09, 0.322],
    [0.25, 0.152, 0.28],
  ]) {
    m.add(box(0.118, 0.06, 0.068, brick, bx, by, bz));
  }

  return { group: m, rotor: indRotor };
}

function buildModernBrickKiln() {
  const m = new THREE.Group();
  const asphalt = 0x64748b;
  const concrete = 0xcbd5e1;
  const wallWhite = 0xf8fafc;
  const accentOrange = 0xea580c;
  const steel = 0x334155;
  const brick = 0xb91c1c;

  m.add(box(0.88, 0.03, 0.88, asphalt, 0, 0.015, 0));

  m.add(box(0.76, 0.34, 0.38, wallWhite, 0, 0.19, -0.18));
  m.add(box(0.78, 0.04, 0.4, accentOrange, 0, 0.35, -0.18));
  m.add(pitchedRoof(0.8, 0.12, 0.42, steel, 0, 0.37, -0.18));

  for (const dx of [-0.22, 0.0, 0.22]) {
    m.add(box(0.14, 0.09, 0.025, 0xbae6fd, dx, 0.24, 0.015, 0x38bdf8));
  }

  m.add(box(0.18, 0.18, 0.18, steel, 0.26, 0.11, -0.35));
  m.add(cyl(0.042, 0.055, 0.72, 12, concrete, 0.26, 0.56, -0.35));
  m.add(cyl(0.046, 0.046, 0.06, 12, accentOrange, 0.26, 0.86, -0.35));

  m.add(box(0.28, 0.07, 0.18, steel, -0.24, 0.06, 0.25));
  m.add(cyl(0.065, 0.075, 0.24, 12, accentOrange, -0.24, 0.21, 0.25));
  m.add(box(0.14, 0.04, 0.14, 0xb45309, -0.24, 0.34, 0.25));

  for (const [px, pz] of [
    [0.12, 0.26],
    [0.31, 0.26],
  ]) {
    m.add(box(0.16, 0.022, 0.18, concrete, px, 0.04, pz));
    m.add(box(0.14, 0.065, 0.15, brick, px, 0.085, pz));
    m.add(box(0.14, 0.065, 0.15, 0xdc2626, px, 0.155, pz));
  }

  return m;
}

export function buildBrickKiln(g) {
  const medieval = buildMedievalBrickKiln();
  const ind = buildIndustrialBrickKiln();
  const modern = buildModernBrickKiln();
  ind.group.visible = false;
  modern.visible = false;
  g.add(medieval, ind.group, modern);
  g.userData.rotor = ind.rotor;
  g.userData.rotorAxis = "y";
  g.userData.eraModels = {
    medieval,
    industrial: ind.group,
    modern,
  };
  g.userData.eraChimneys = {
    medieval: [{ x: 0.2, y: 0.83, z: -0.22, color: "dark" }],
    industrial: [
      { x: 0.14, y: 0.99, z: -0.22, color: "dark" },
      { x: 0.34, y: 0.99, z: -0.22, color: "dark" },
    ],
    modern: [{ x: 0.26, y: 0.96, z: -0.35, color: "light" }],
  };
  g.userData.chimneys = g.userData.eraChimneys.medieval;
  return 0.98;
}
