import * as THREE from "three";
import { box, cyl, pitchedRoof } from "../meshPrimitives.js";

function buildMedievalBrickKiln() {
  const m = new THREE.Group();
  const darkWood = 0x451a03;
  const oakWood = 0x78350f;
  const plankWood = 0x92400e;
  const warmTimber = 0xb45309;
  const freshCut = 0xfde68a;
  const darkBrick = 0x7f1d1d;
  const kilnBrick = 0x991b1b;
  const freshBrick = 0xdc2626;
  const brightBrick = 0xef4444;
  const rawClay = 0xd97706;
  const stoneTrim = 0x64748b;
  const lightStone = 0x94a3b8;
  const iron = 0x1e293b;

  // 1. Утоптанный глинисто-песчаный двор (верх на y = 0.03)
  m.add(box(0.88, 0.03, 0.88, 0x78716c, 0, 0.015, 0));
  m.add(box(0.8, 0.01, 0.78, 0x9a3412, 0, 0.035, 0));

  // 2. Открытая сводчатая обжиговая печь с контрфорсами и железными стяжками (слева-сзади)
  const kx = -0.14;
  const kz = -0.17;

  // Каменный фундамент печи (y = 0.04..0.11)
  m.add(box(0.54, 0.07, 0.44, stoneTrim, kx, 0.075, kz));

  // Кирпичный корпус печи с расшивкой и полукруглым сводом сверху
  m.add(box(0.48, 0.24, 0.38, kilnBrick, kx, 0.23, kz));
  const vault = cyl(0.19, 0.19, 0.486, 18, darkBrick, kx, 0.35, kz);
  vault.rotation.z = Math.PI / 2;
  m.add(vault);

  // Три кованых железных обруча поверх свода (удерживают печь от распора при нагреве)
  for (const bx of [-0.3, -0.14, 0.02]) {
    const band = cyl(0.196, 0.196, 0.022, 18, iron, bx, 0.35, kz);
    band.rotation.z = Math.PI / 2;
    m.add(band);
  }

  // Вытяжные отдушины на вершине свода
  for (const vx of [-0.22, -0.06]) {
    m.add(box(0.055, 0.04, 0.055, stoneTrim, vx, 0.545, kz));
  }

  // Ступенчатые каменные контрфорсы по бокам печи
  for (const dx of [-0.38, 0.1]) {
    m.add(box(0.055, 0.32, 0.42, stoneTrim, dx, 0.23, kz));
    m.add(box(0.07, 0.16, 0.46, lightStone, dx, 0.15, kz));
  }

  // Две топельные челюсти с пылающим жаром и лёгкий козырёк истопника
  for (const fx of [-0.23, -0.05]) {
    m.add(box(0.12, 0.14, 0.036, stoneTrim, fx, 0.18, kz + 0.194));
    m.add(box(0.08, 0.1, 0.04, 0xf97316, fx, 0.16, kz + 0.198, 0xef4444));
    m.add(box(0.045, 0.06, 0.044, 0xfef08a, fx, 0.145, kz + 0.201, 0xf59e0b));
  }
  const fireCanopy = box(0.42, 0.02, 0.13, warmTimber, kx, 0.31, kz + 0.24);
  fireCanopy.rotation.x = 0.22;
  m.add(fireCanopy);

  // 3. Высокая ступенчатая дымовая труба печи (по центру-сзади)
  m.add(box(0.19, 0.34, 0.19, darkBrick, 0.23, 0.21, -0.25));
  m.add(box(0.215, 0.03, 0.215, stoneTrim, 0.23, 0.39, -0.25));
  m.add(box(0.155, 0.28, 0.155, kilnBrick, 0.23, 0.54, -0.25));
  for (const by of [0.48, 0.62]) {
    m.add(box(0.166, 0.015, 0.166, iron, 0.23, by, -0.25));
  }
  m.add(box(0.125, 0.18, 0.125, darkBrick, 0.23, 0.77, -0.25));
  m.add(box(0.16, 0.034, 0.16, stoneTrim, 0.23, 0.87, -0.25));

  // 4. Открытый навес-сушилка сырцового кирпича (справа-сзади)
  for (const dx of [0.16, 0.42]) {
    for (const dz of [-0.14, 0.1]) {
      m.add(box(0.026, 0.28, 0.026, darkWood, dx, 0.18, dz));
    }
  }
  m.add(pitchedRoof(0.32, 0.1, 0.3, plankWood, 0.29, 0.32, -0.02));
  m.add(box(0.024, 0.024, 0.32, darkWood, 0.29, 0.42, -0.02));

  for (const py of [0.11, 0.2]) {
    m.add(box(0.21, 0.016, 0.2, darkWood, 0.29, py, -0.02));
    for (const dz of [-0.07, 0.03]) {
      m.add(box(0.16, 0.034, 0.055, rawClay, 0.29, py + 0.025, dz));
    }
  }

  // 5. Открытый круговой ворот-глиномялка справа спереди (rotor)
  const millX = 0.24;
  const millZ = 0.27;
  m.add(cyl(0.165, 0.175, 0.03, 18, stoneTrim, millX, 0.055, millZ));
  m.add(cyl(0.145, 0.145, 0.034, 18, rawClay, millX, 0.057, millZ));
  m.add(cyl(0.055, 0.062, 0.14, 12, oakWood, millX, 0.13, millZ));
  m.add(cyl(0.064, 0.064, 0.014, 12, iron, millX, 0.17, millZ));

  const medRotor = new THREE.Group();
  medRotor.position.set(millX, 0.21, millZ);
  medRotor.add(cyl(0.018, 0.022, 0.12, 10, darkWood, 0, -0.01, 0));
  medRotor.add(box(0.26, 0.02, 0.022, oakWood, 0.03, 0.035, 0));
  medRotor.add(box(0.016, 0.12, 0.016, darkWood, 0.125, -0.03, 0));
  const roller = cyl(0.048, 0.048, 0.036, 14, lightStone, 0.125, -0.095, 0);
  roller.rotation.x = Math.PI / 2;
  medRotor.add(roller);
  m.add(medRotor);

  // 6. Поленница из круглых брёвен (слева спереди) и штабель обожжённого кирпича
  m.add(box(0.22, 0.02, 0.16, darkWood, -0.31, 0.05, 0.31));
  for (let row = 0; row < 3; row++) {
    for (let col = 0; col < 3; col++) {
      const lx = -0.37 + col * 0.058 + (row % 2) * 0.015;
      const ly = 0.085 + row * 0.048;
      const log = cyl(0.026, 0.026, 0.15, 8, plankWood, lx, ly, 0.31);
      log.rotation.x = Math.PI / 2;
      m.add(log);

      const cut = cyl(0.02, 0.02, 0.154, 8, freshCut, lx, ly, 0.31);
      cut.rotation.x = Math.PI / 2;
      m.add(cut);
    }
  }

  // Штабель ярко-красного обожжённого кирпича на поддоне (нижний ряд: y = 0.062..0.104, верхний: y = 0.104..0.146 с зазором по X)
  m.add(box(0.24, 0.022, 0.18, plankWood, -0.04, 0.051, 0.32));
  for (const [bx, by, bz, col] of [
    [-0.1, 0.083, 0.28, freshBrick],
    [0.02, 0.083, 0.28, brightBrick],
    [-0.1, 0.083, 0.36, brightBrick],
    [0.02, 0.083, 0.36, freshBrick],
    [-0.095, 0.125, 0.32, freshBrick],
    [0.015, 0.125, 0.32, brightBrick],
  ]) {
    m.add(box(0.09, 0.042, 0.068, col, bx, by, bz));
  }

  return { group: m, rotor: medRotor };
}

function buildIndustrialBrickKiln() {
  const m = new THREE.Group();
  const brick = 0x991b1b;
  const darkBrick = 0x7f1d1d;
  const freshBrick = 0xdc2626;
  const stone = 0x64748b;
  const steel = 0x334155;
  const iron = 0x1e293b;
  const timber = 0x78350f;

  // 1. Заводской кирпично-шлаковый двор
  m.add(box(0.88, 0.03, 0.88, 0x78716c, 0, 0.015, 0));

  // 2. Кольцевая печь Гофмана (массивный сводчатый тоннель со множеством камер)
  m.add(box(0.66, 0.28, 0.44, brick, -0.09, 0.16, -0.14));
  for (const dx of [-0.4, -0.2, 0.0, 0.22]) {
    m.add(box(0.045, 0.3, 0.47, stone, dx, 0.16, -0.14));
  }
  // Загрузочные и обжиговые камеры с заревом
  for (const cx of [-0.3, -0.1, 0.11]) {
    m.add(box(0.11, 0.17, 0.03, iron, cx, 0.12, 0.085));
  }
  m.add(box(0.08, 0.12, 0.035, 0xf97316, -0.1, 0.11, 0.088, 0xef4444));
  m.add(box(0.05, 0.07, 0.04, 0xfef08a, -0.1, 0.1, 0.092, 0xf59e0b));

  // Верхняя сушильная галерея над печью Гофмана
  m.add(box(0.62, 0.18, 0.38, darkBrick, -0.09, 0.39, -0.14));
  m.add(pitchedRoof(0.68, 0.18, 0.44, steel, -0.09, 0.48, -0.14));
  m.add(box(0.032, 0.032, 0.46, iron, -0.09, 0.66, -0.14));

  // 3. Высокая круглая заводская труба печи Гофмана (справа-сзади)
  m.add(box(0.2, 0.32, 0.2, darkBrick, 0.33, 0.18, -0.18));
  m.add(cyl(0.058, 0.082, 0.72, 12, brick, 0.33, 0.68, -0.18));
  m.add(cyl(0.082, 0.082, 0.032, 12, iron, 0.33, 1.04, -0.18));

  // 4. Рельсовая колея и вагонетка с обожжённым кирпичом (справа спереди)
  for (let z = 0.12; z <= 0.4; z += 0.07) {
    m.add(box(0.22, 0.014, 0.022, timber, 0.26, 0.032, z));
  }
  m.add(box(0.018, 0.018, 0.34, 0x94a3b8, 0.2, 0.045, 0.26));
  m.add(box(0.018, 0.018, 0.34, 0x94a3b8, 0.32, 0.045, 0.26));

  m.add(box(0.16, 0.04, 0.22, steel, 0.26, 0.08, 0.28));
  m.add(box(0.14, 0.09, 0.19, freshBrick, 0.26, 0.145, 0.28));
  m.add(box(0.12, 0.06, 0.15, 0xef4444, 0.26, 0.215, 0.28));

  // 5. Паллеты готового кирпича и запас глины/топлива (слева спереди)
  m.add(box(0.32, 0.025, 0.18, timber, -0.18, 0.04, 0.31));
  m.add(box(0.13, 0.09, 0.14, freshBrick, -0.25, 0.095, 0.31));
  m.add(box(0.13, 0.09, 0.14, 0xef4444, -0.11, 0.095, 0.31));
  m.add(box(0.18, 0.08, 0.12, freshBrick, -0.18, 0.18, 0.31));

  m.add(box(0.15, 0.08, 0.14, 0xb45309, 0.06, 0.065, 0.32));

  return m;
}

export function buildBrickKiln(g) {
  const med = buildMedievalBrickKiln();
  const industrial = buildIndustrialBrickKiln();
  industrial.visible = false;

  g.add(med.group, industrial);
  g.userData.rotor = med.rotor;
  g.userData.rotorAxis = "y";
  g.userData.eraModels = {
    medieval: med.group,
    industrial,
    modern: industrial,
  };
  g.userData.eraChimneys = {
    medieval: [{ x: 0.23, y: 0.9, z: -0.25, color: "dark" }],
    industrial: [{ x: 0.33, y: 1.08, z: -0.18, color: "dark" }],
    modern: [{ x: 0.33, y: 1.08, z: -0.18, color: "dark" }],
  };
  g.userData.chimneys = g.userData.eraChimneys.medieval;

  return 0.96;
}
