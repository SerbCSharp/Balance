import * as THREE from "three";
import { box, cyl, pitchedRoof } from "../meshPrimitives.js";

function buildMedievalBrickKiln() {
  const m = new THREE.Group();
  const darkWood = 0x451a03;
  const plankWood = 0x78350f;
  const darkBrick = 0x7f1d1d;
  const kilnBrick = 0x991b1b;
  const freshBrick = 0xdc2626;
  const rawClay = 0xb45309;
  const stoneTrim = 0x64748b;

  // 1. Кирпично-глиняная площадка двора
  m.add(box(0.88, 0.03, 0.88, 0x9a3412, 0, 0.015, 0));

  // 2. Сводчатая обжиговая печь с каменными контрфорсами (слева-сзади)
  m.add(box(0.56, 0.08, 0.52, stoneTrim, -0.1, 0.06, -0.12));
  m.add(box(0.52, 0.34, 0.48, kilnBrick, -0.1, 0.27, -0.12));

  for (const dx of [-0.35, 0.15]) {
    m.add(box(0.06, 0.36, 0.52, stoneTrim, dx, 0.26, -0.12));
  }

  m.add(pitchedRoof(0.62, 0.22, 0.56, 0x64748b, -0.1, 0.44, -0.12));
  m.add(box(0.035, 0.035, 0.58, darkWood, -0.1, 0.66, -0.12));

  // Пылающее устье топки
  m.add(box(0.24, 0.045, 0.05, stoneTrim, -0.1, 0.25, 0.125));
  m.add(box(0.18, 0.16, 0.04, 0xf97316, -0.1, 0.15, 0.122, 0xef4444));
  m.add(box(0.11, 0.09, 0.045, 0xfef08a, -0.1, 0.13, 0.126, 0xf59e0b));

  // 3. Высокая ступенчатая дымовая труба (справа-сзади)
  m.add(box(0.24, 0.34, 0.24, darkBrick, 0.27, 0.19, -0.18));
  m.add(box(0.26, 0.035, 0.26, stoneTrim, 0.27, 0.36, -0.18));
  m.add(box(0.19, 0.3, 0.19, kilnBrick, 0.27, 0.51, -0.18));
  m.add(box(0.15, 0.22, 0.15, darkBrick, 0.27, 0.76, -0.18));
  m.add(box(0.19, 0.04, 0.19, stoneTrim, 0.27, 0.87, -0.18));

  // 4. Навес-сушилка для сырцового кирпича (справа спереди)
  for (const dx of [0.16, 0.4]) {
    for (const dz of [0.06, 0.38]) {
      m.add(box(0.03, 0.32, 0.03, darkWood, dx, 0.18, dz));
    }
  }
  m.add(pitchedRoof(0.32, 0.11, 0.38, plankWood, 0.28, 0.34, 0.22));

  for (const py of [0.11, 0.22]) {
    m.add(box(0.2, 0.02, 0.28, darkWood, 0.28, py, 0.22));
    for (const dz of [0.13, 0.22, 0.31]) {
      m.add(box(0.14, 0.04, 0.055, rawClay, 0.28, py + 0.03, dz));
    }
  }

  // 5. Штабели готового красного кирпича и поленница (слева спереди)
  m.add(box(0.24, 0.025, 0.18, plankWood, -0.02, 0.04, 0.33));
  m.add(box(0.1, 0.08, 0.14, freshBrick, -0.08, 0.09, 0.33));
  m.add(box(0.1, 0.08, 0.14, 0xef4444, 0.04, 0.09, 0.33));
  m.add(box(0.16, 0.07, 0.12, freshBrick, -0.02, 0.165, 0.33));

  m.add(box(0.18, 0.13, 0.14, plankWood, -0.31, 0.085, 0.32));
  m.add(box(0.16, 0.02, 0.15, darkWood, -0.31, 0.155, 0.32));

  return m;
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
  const medieval = buildMedievalBrickKiln();
  const industrial = buildIndustrialBrickKiln();
  industrial.visible = false;

  g.add(medieval, industrial);
  g.userData.eraModels = {
    medieval,
    industrial,
    modern: industrial,
  };
  g.userData.eraChimneys = {
    medieval: [{ x: 0.27, y: 0.9, z: -0.18, color: "dark" }],
    industrial: [{ x: 0.33, y: 1.08, z: -0.18, color: "dark" }],
    modern: [{ x: 0.33, y: 1.08, z: -0.18, color: "dark" }],
  };
  g.userData.chimneys = g.userData.eraChimneys.medieval;

  return 0.96;
}
