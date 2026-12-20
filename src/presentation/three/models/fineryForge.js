import * as THREE from "three";
import { box, cyl, pitchedRoof } from "../meshPrimitives.js";

function buildMedievalFineryForge() {
  const m = new THREE.Group();

  m.add(box(0.88, 0.03, 0.88, 0x64748b, 0, 0.015, 0));
  m.add(box(0.56, 0.36, 0.48, 0x94a3b8, -0.12, 0.21, -0.12));
  m.add(pitchedRoof(0.62, 0.24, 0.54, 0x7f1d1d, -0.12, 0.39, -0.12));

  m.add(box(0.24, 0.34, 0.26, 0x64748b, 0.25, 0.2, -0.14));
  m.add(box(0.14, 0.11, 0.04, 0xf97316, 0.25, 0.18, 0.0, 0xef4444));
  m.add(box(0.18, 0.44, 0.18, 0x7f1d1d, 0.25, 0.59, -0.14));
  m.add(box(0.21, 0.04, 0.21, 0x475569, 0.25, 0.82, -0.14));

  m.add(cyl(0.08, 0.09, 0.14, 8, 0x78350f, -0.16, 0.1, 0.28));
  m.add(box(0.26, 0.045, 0.045, 0x451a03, -0.06, 0.2, 0.28));
  m.add(box(0.08, 0.11, 0.07, 0x334155, -0.16, 0.21, 0.28));

  m.add(box(0.24, 0.03, 0.16, 0x78350f, 0.2, 0.045, 0.3));
  m.add(box(0.18, 0.05, 0.11, 0xcbd5e1, 0.2, 0.085, 0.3));
  m.add(box(0.14, 0.045, 0.09, 0xe2e8f0, 0.2, 0.13, 0.3));

  return m;
}

function buildIndustrialFineryForge() {
  const m = new THREE.Group();
  const brick = 0x991b1b;
  const darkBrick = 0x7f1d1d;
  const stone = 0x64748b;
  const iron = 0x1e293b;
  const steel = 0x334155;
  const brightSteel = 0xcbd5e1;
  const cokeSilver = 0x3f3f46;

  // 1. Индустриальный шлаково-каменный двор пудлингового цеха
  m.add(box(0.88, 0.03, 0.88, 0x475569, 0, 0.015, 0));

  // 2. Кирпичный пудлинговый корпус со световым фонарём (слева-сзади)
  m.add(box(0.58, 0.42, 0.5, brick, -0.13, 0.23, -0.12));
  for (const dx of [-0.4, -0.13, 0.14]) {
    m.add(box(0.045, 0.44, 0.53, darkBrick, dx, 0.23, -0.12));
  }
  m.add(pitchedRoof(0.64, 0.22, 0.56, steel, -0.13, 0.44, -0.12));
  m.add(box(0.32, 0.07, 0.14, iron, -0.13, 0.66, -0.12));
  m.add(pitchedRoof(0.36, 0.06, 0.16, stone, -0.13, 0.695, -0.12));

  // Широкие ворота и жар пламенных пудлинговых печей
  m.add(box(0.18, 0.24, 0.028, iron, -0.25, 0.15, 0.135));
  m.add(box(0.12, 0.11, 0.032, 0xf97316, -0.25, 0.13, 0.138, 0xef4444));
  m.add(box(0.13, 0.12, 0.025, 0xfef08a, 0.02, 0.28, 0.135, 0xf59e0b));

  // 3. Две высокие кирпичные дымовые трубы пудлинговых печей (справа-сзади)
  m.add(box(0.24, 0.28, 0.34, darkBrick, 0.3, 0.16, -0.16));
  for (const dz of [-0.26, -0.06]) {
    m.add(cyl(0.046, 0.064, 0.72, 12, brick, 0.31, 0.64, dz));
    m.add(cyl(0.064, 0.064, 0.03, 12, iron, 0.31, 1.0, dz));
  }

  // 4. Паровой обжимной молот на стальной станине (справа спереди)
  m.add(box(0.26, 0.06, 0.22, iron, 0.25, 0.05, 0.26));
  // П-образная станина парового молота и верхний паровой цилиндр
  for (const dx of [0.17, 0.33]) {
    m.add(box(0.035, 0.32, 0.05, steel, dx, 0.22, 0.26));
  }
  m.add(box(0.22, 0.045, 0.08, iron, 0.25, 0.38, 0.26));
  m.add(cyl(0.045, 0.045, 0.14, 12, 0xd97706, 0.25, 0.46, 0.26));
  // Боёк и наковальня с раскалённой крицей
  m.add(box(0.07, 0.09, 0.07, iron, 0.25, 0.24, 0.26));
  m.add(box(0.1, 0.08, 0.09, steel, 0.25, 0.11, 0.26));
  m.add(box(0.07, 0.025, 0.06, 0xf97316, 0.25, 0.16, 0.26, 0xef4444));

  // 5. Коксовый бункер и штабель готового передельного железа (слева спереди)
  m.add(box(0.22, 0.09, 0.18, steel, -0.29, 0.065, 0.3));
  m.add(box(0.18, 0.07, 0.14, cokeSilver, -0.29, 0.12, 0.3));

  m.add(box(0.26, 0.025, 0.18, 0x78350f, -0.02, 0.04, 0.31));
  for (let row = 0; row < 3; row++) {
    m.add(box(0.22, 0.03, 0.14, brightSteel, -0.02, 0.068 + row * 0.036, 0.31));
  }

  return m;
}

function buildFuturisticFineryForge() {
  const m = new THREE.Group();
  const concrete = 0x94a3b8;
  const wallWhite = 0xf8fafc;
  const hydroCyan = 0x38bdf8;
  const deepCyan = 0x0284c7;
  const steel = 0x334155;

  m.add(box(0.9, 0.03, 0.9, concrete, 0, 0.015, 0));
  m.add(box(0.56, 0.4, 0.48, wallWhite, -0.14, 0.22, -0.13));
  m.add(box(0.58, 0.04, 0.5, hydroCyan, -0.14, 0.4, -0.13, deepCyan));

  // Вертикальная шахта прямого водородного восстановления железа
  m.add(cyl(0.12, 0.14, 0.68, 18, steel, 0.28, 0.37, -0.14));
  m.add(cyl(0.135, 0.135, 0.035, 18, hydroCyan, 0.28, 0.52, -0.14, deepCyan));

  // Слитки чистого железа на платформе
  m.add(box(0.52, 0.04, 0.2, steel, 0, 0.045, 0.3));
  for (let row = 0; row < 2; row++) {
    m.add(box(0.38, 0.032, 0.14, 0xe2e8f0, 0, 0.08 + row * 0.038, 0.3));
  }

  return m;
}

export function buildFineryForge(g) {
  const medieval = buildMedievalFineryForge();
  const industrial = buildIndustrialFineryForge();
  const futuristic = buildFuturisticFineryForge();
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
    medieval: [{ x: 0.25, y: 0.86, z: -0.14, color: "dark" }],
    industrial: [
      { x: 0.31, y: 1.04, z: -0.26, color: "dark", scale: 0.9 },
      { x: 0.31, y: 1.04, z: -0.06, color: "dark", scale: 0.9 },
    ],
    modern: [
      { x: 0.31, y: 1.04, z: -0.26, color: "dark", scale: 0.9 },
      { x: 0.31, y: 1.04, z: -0.06, color: "dark", scale: 0.9 },
    ],
    futuristic: [],
  };
  g.userData.chimneys = g.userData.eraChimneys.medieval;

  return 1.08;
}
