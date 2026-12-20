import * as THREE from "three";
import { box, cyl, pitchedRoof } from "../meshPrimitives.js";

function buildMedievalFoundry() {
  const m = new THREE.Group();
  const beam = 0x451a03;
  const oak = 0x78350f;
  const stone = 0x64748b;
  const brick = 0x991b1b;
  const darkBrick = 0x7f1d1d;
  const castIron = 0x334155;
  const ironLight = 0x475569;

  // 1. Литейный двор
  m.add(box(0.88, 0.03, 0.88, stone, 0, 0.015, 0));

  // 2. Кирпичный цех с контрфорсами, световым коньком и вагранкой
  m.add(box(0.78, 0.08, 0.52, ironLight, 0, 0.065, -0.14));
  m.add(box(0.74, 0.36, 0.48, brick, 0, 0.285, -0.14));
  for (const dx of [-0.36, -0.12, 0.12, 0.36]) {
    m.add(box(0.05, 0.36, 0.52, stone, dx, 0.275, -0.14));
  }
  m.add(pitchedRoof(0.82, 0.26, 0.56, ironLight, 0, 0.47, -0.14));
  // Вентиляционный фонарь над плавильней
  m.add(box(0.32, 0.08, 0.14, castIron, -0.06, 0.72, -0.14));
  m.add(pitchedRoof(0.36, 0.07, 0.16, stone, -0.06, 0.76, -0.14));

  // Широкие ворота и жар из плавильни
  m.add(box(0.2, 0.24, 0.028, 0x1e293b, -0.18, 0.21, 0.105));
  m.add(box(0.14, 0.12, 0.032, 0xf97316, -0.18, 0.17, 0.108, 0xef4444));
  m.add(box(0.11, 0.1, 0.025, 0xfef08a, 0.12, 0.31, 0.105, 0xf59e0b));

  // Ступенчатая труба вагранки
  m.add(box(0.2, 0.36, 0.2, darkBrick, 0.27, 0.62, -0.22));
  m.add(box(0.16, 0.2, 0.16, brick, 0.27, 0.88, -0.22));
  m.add(box(0.2, 0.035, 0.2, stone, 0.27, 0.99, -0.22));

  // 3. Поворотный кран с подвешенным тиглем (по центру спереди)
  m.add(box(0.045, 0.44, 0.045, beam, 0.04, 0.25, 0.24));
  const boom = box(0.28, 0.036, 0.036, oak, -0.08, 0.43, 0.24);
  boom.rotation.z = 0.18;
  m.add(boom);
  m.add(box(0.012, 0.15, 0.012, 0x1e293b, -0.19, 0.35, 0.24));
  m.add(cyl(0.055, 0.042, 0.1, 10, castIron, -0.19, 0.24, 0.24));
  m.add(cyl(0.046, 0.046, 0.012, 10, 0xf97316, -0.19, 0.292, 0.24));

  // 4. Формовочная опока с залитым металлом (слева спереди)
  m.add(box(0.32, 0.1, 0.24, oak, -0.22, 0.08, 0.28));
  m.add(box(0.26, 0.03, 0.18, 0x57534e, -0.22, 0.135, 0.28));
  m.add(box(0.16, 0.022, 0.09, 0xf97316, -0.22, 0.152, 0.28, 0xef4444));

  // 5. Готовое чугунное литьё: котёл, плиты и ствол (справа спереди)
  m.add(cyl(0.082, 0.068, 0.13, 12, castIron, 0.2, 0.095, 0.28));
  m.add(cyl(0.088, 0.088, 0.018, 12, ironLight, 0.2, 0.155, 0.28));

  m.add(box(0.13, 0.04, 0.18, ironLight, 0.35, 0.05, 0.26));
  m.add(box(0.11, 0.04, 0.16, castIron, 0.35, 0.09, 0.26));

  const barrel = cyl(0.028, 0.042, 0.28, 10, castIron, 0.26, 0.075, 0.39);
  barrel.rotation.z = Math.PI / 2 - 0.12;
  m.add(barrel);

  return m;
}

function buildIndustrialFoundry() {
  const m = new THREE.Group();
  const brick = 0x991b1b;
  const darkBrick = 0x7f1d1d;
  const iron = 0x1e293b;
  const steel = 0x334155;
  const castIron = 0x475569;
  const brightSteel = 0x94a3b8;
  const craneYellow = 0xd97706;
  const cokeSilver = 0x3f3f46;

  // 1. Бетонно-шлаковая площадка чугунолитейного завода
  m.add(box(0.88, 0.03, 0.88, 0x475569, 0, 0.015, 0));

  // 2. Высокий формовочно-литейный цех с кирпичными пилястрами (слева-сзади)
  m.add(box(0.58, 0.46, 0.52, brick, -0.13, 0.25, -0.12));
  for (const dx of [-0.4, -0.13, 0.14]) {
    m.add(box(0.045, 0.48, 0.55, darkBrick, dx, 0.25, -0.12));
  }
  m.add(pitchedRoof(0.64, 0.24, 0.58, steel, -0.13, 0.48, -0.12));
  m.add(box(0.32, 0.08, 0.15, iron, -0.13, 0.72, -0.12));
  m.add(pitchedRoof(0.36, 0.06, 0.17, brightSteel, -0.13, 0.76, -0.12));

  // Большие арочно-прямоугольные окна и литейные ворота
  m.add(box(0.2, 0.26, 0.028, iron, -0.24, 0.16, 0.145));
  m.add(box(0.14, 0.13, 0.032, 0xf97316, -0.24, 0.14, 0.148, 0xef4444));
  m.add(box(0.14, 0.14, 0.025, 0xfef08a, 0.02, 0.31, 0.145, 0xf59e0b));

  // 3. Цилиндрическая коксовая вагранка с искрогасителем и воздуховодом (справа-сзади)
  m.add(box(0.24, 0.18, 0.24, castIron, 0.29, 0.11, -0.16));
  m.add(cyl(0.095, 0.11, 0.76, 14, iron, 0.29, 0.58, -0.16));
  // Кольцевая загрузочная площадка и верхний искрогаситель вагранки
  m.add(cyl(0.15, 0.15, 0.022, 14, steel, 0.29, 0.68, -0.16));
  m.add(cyl(0.135, 0.105, 0.14, 14, darkBrick, 0.29, 1.03, -0.16));

  // Труба горячего дутья от цеха к вагранке
  const blastPipe = cyl(0.026, 0.026, 0.22, 8, brightSteel, 0.18, 0.32, -0.16);
  blastPipe.rotation.z = Math.PI / 2;
  m.add(blastPipe);

  // 4. Эстакадный козловой кран с разливочным ковшом (по центру спереди)
  for (const dx of [-0.14, 0.14]) {
    m.add(box(0.028, 0.36, 0.028, craneYellow, dx, 0.2, 0.26));
  }
  m.add(box(0.34, 0.032, 0.036, craneYellow, 0, 0.38, 0.26));
  // Подвешенный чугуновозный ковш с расплавом
  m.add(box(0.012, 0.12, 0.012, iron, 0, 0.31, 0.26));
  m.add(cyl(0.06, 0.048, 0.11, 12, iron, 0, 0.21, 0.26));
  m.add(cyl(0.052, 0.052, 0.012, 12, 0xf97316, 0, 0.268, 0.26));

  // 5. Бункер с коксом (слева спереди) и штабель чугунного литья (справа спереди)
  m.add(box(0.22, 0.09, 0.18, steel, -0.3, 0.065, 0.3));
  m.add(box(0.18, 0.07, 0.14, cokeSilver, -0.3, 0.12, 0.3));

  // Готовые чугунные трубы, шестерни и тюбинги на поддоне
  m.add(box(0.26, 0.025, 0.18, 0x78350f, 0.28, 0.04, 0.31));
  for (const dz of [0.26, 0.35]) {
    const pipe = cyl(0.034, 0.034, 0.22, 12, castIron, 0.28, 0.085, dz);
    pipe.rotation.z = Math.PI / 2;
    m.add(pipe);
  }
  const topPipe = cyl(0.034, 0.034, 0.22, 12, brightSteel, 0.28, 0.14, 0.305);
  topPipe.rotation.z = Math.PI / 2;
  m.add(topPipe);

  return m;
}

function buildFuturisticFoundry() {
  const m = new THREE.Group();
  const concrete = 0x94a3b8;
  const wallWhite = 0xf8fafc;
  const hydroCyan = 0x38bdf8;
  const deepCyan = 0x0284c7;
  const steel = 0x334155;

  m.add(box(0.9, 0.03, 0.9, concrete, 0, 0.015, 0));
  m.add(box(0.58, 0.42, 0.5, wallWhite, -0.13, 0.23, -0.12));
  m.add(box(0.6, 0.045, 0.52, hydroCyan, -0.13, 0.42, -0.12, deepCyan));

  // Герметичный индукционный тигель вместо коксовой вагранки
  m.add(cyl(0.13, 0.14, 0.48, 16, steel, 0.29, 0.27, -0.14));
  m.add(cyl(0.142, 0.142, 0.04, 16, hydroCyan, 0.29, 0.34, -0.14, deepCyan));

  // Отливки на бетонной платформе
  m.add(box(0.54, 0.04, 0.2, steel, 0, 0.045, 0.31));
  for (const px of [-0.14, 0.14]) {
    const pipe = cyl(0.036, 0.036, 0.22, 12, 0xcbd5e1, px, 0.095, 0.31);
    pipe.rotation.z = Math.PI / 2;
    m.add(pipe);
  }

  return m;
}

export function buildFoundry(g) {
  const medieval = buildMedievalFoundry();
  const industrial = buildIndustrialFoundry();
  const futuristic = buildFuturisticFoundry();
  industrial.visible = false;
  futuristic.visible = false;

  g.add(medieval, industrial, futuristic);
  g.userData.eraModels = {
    medieval,
    industrial,
    modern: industrial,
    futuristic,
  };
  g.userData.eraChimneys = {
    medieval: [{ x: 0.27, y: 1.03, z: -0.22, color: "dark" }],
    industrial: [{ x: 0.29, y: 1.14, z: -0.16, color: "dark", scale: 1.15 }],
    modern: [{ x: 0.29, y: 1.14, z: -0.16, color: "dark", scale: 1.15 }],
    futuristic: [],
  };
  g.userData.chimneys = g.userData.eraChimneys.medieval;
  g.userData.sparks = [{ x: 0.28, y: 1.08, z: -0.19, scale: 0.24 }];

  return 1.18;
}
