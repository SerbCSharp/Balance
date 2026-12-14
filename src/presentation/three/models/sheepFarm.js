import * as THREE from "three";
import { box, cyl, cone, pitchedRoof } from "../meshPrimitives.js";

function buildMedievalSheepFarm() {
  const m = new THREE.Group();
  const darkWood = 0x451a03;
  const oakWood = 0x78350f;
  const barnTimber = 0xb45309;
  const roofTerracotta = 0x9a3412;
  const hayGold = 0xfacc15;
  const woolWhite = 0xf8fafc;
  const meadowGreen = 0x65a30d;

  // 1. Луговой настил выгона
  m.add(box(0.88, 0.03, 0.88, meadowGreen, 0, 0.015, 0));

  // 2. Хлев с сеновалом (слева-сзади)
  m.add(box(0.46, 0.06, 0.42, 0x64748b, -0.18, 0.05, -0.2));
  m.add(box(0.42, 0.28, 0.38, barnTimber, -0.18, 0.22, -0.2));

  for (const dx of [-0.38, 0.02]) {
    for (const dz of [-0.38, -0.02]) {
      m.add(box(0.035, 0.29, 0.035, darkWood, dx, 0.22, dz));
    }
  }

  m.add(pitchedRoof(0.5, 0.24, 0.44, roofTerracotta, -0.18, 0.36, -0.2));
  m.add(box(0.03, 0.03, 0.46, darkWood, -0.18, 0.6, -0.2));
  m.add(box(0.11, 0.1, 0.03, hayGold, -0.18, 0.45, 0.015));
  m.add(box(0.16, 0.2, 0.03, 0x27272a, -0.18, 0.17, -0.008));

  // 3. Стог сена и тюки шерсти
  m.add(cyl(0.12, 0.14, 0.18, 10, hayGold, 0.24, 0.11, -0.24));
  m.add(cyl(0.03, 0.12, 0.12, 10, 0xeab308, 0.24, 0.25, -0.24));

  m.add(cyl(0.055, 0.06, 0.11, 8, woolWhite, 0.08, 0.08, -0.06));
  m.add(box(0.13, 0.05, 0.1, 0x92400e, 0.08, 0.05, -0.22));

  // 4. Деревянная ограда загона
  const posts = [
    [-0.4, 0.08],
    [-0.4, 0.4],
    [-0.12, 0.4],
    [0.16, 0.4],
    [0.4, 0.4],
    [0.4, 0.12],
    [0.4, -0.16],
    [0.4, -0.4],
    [0.14, -0.4],
  ];
  for (const [px, pz] of posts) {
    m.add(box(0.03, 0.14, 0.03, darkWood, px, 0.09, pz));
  }
  for (const ry of [0.065, 0.125]) {
    m.add(box(0.82, 0.018, 0.018, oakWood, 0, ry, 0.4));
    m.add(box(0.018, 0.018, 0.82, oakWood, 0.4, ry, 0));
    m.add(box(0.018, 0.018, 0.34, oakWood, -0.4, ry, 0.24));
    m.add(box(0.3, 0.018, 0.018, oakWood, 0.26, ry, -0.4));
  }

  // 5. Кормушка и поилка
  m.add(box(0.18, 0.06, 0.08, oakWood, -0.24, 0.05, 0.26));
  m.add(box(0.15, 0.04, 0.06, hayGold, -0.24, 0.09, 0.26));

  m.add(box(0.16, 0.055, 0.08, oakWood, 0.26, 0.048, -0.02));
  m.add(box(0.13, 0.01, 0.055, 0x38bdf8, 0.26, 0.075, -0.02));

  // 6. Отара овец
  addFlock(m, woolWhite);

  return m;
}

function buildIndustrialSheepFarm() {
  const m = new THREE.Group();
  const brick = 0x991b1b;
  const darkBrick = 0x7f1d1d;
  const stone = 0x64748b;
  const trim = 0xe2e8f0;
  const steel = 0x334155;
  const iron = 0x1e293b;
  const hayGold = 0xfacc15;
  const woolWhite = 0xf8fafc;
  const meadowGreen = 0x65a30d;

  // 1. Луговой выгон
  m.add(box(0.88, 0.03, 0.88, meadowGreen, 0, 0.015, 0));

  // 2. Кирпичная овчарня-стригальня со стальной кровлей (слева-сзади)
  m.add(box(0.48, 0.06, 0.44, stone, -0.17, 0.05, -0.19));
  m.add(box(0.44, 0.3, 0.4, brick, -0.17, 0.23, -0.19));
  for (const dx of [-0.38, 0.04]) {
    m.add(box(0.04, 0.32, 0.42, darkBrick, dx, 0.23, -0.19));
  }
  m.add(pitchedRoof(0.52, 0.22, 0.46, steel, -0.17, 0.38, -0.19));
  m.add(box(0.03, 0.03, 0.48, iron, -0.17, 0.6, -0.19));

  // Окно сеновала и ворота в кошару
  m.add(box(0.1, 0.09, 0.025, 0xfef08a, -0.17, 0.46, 0.025, 0xf59e0b));
  m.add(box(0.16, 0.2, 0.028, iron, -0.17, 0.17, 0.015));

  // 3. Прессованные тюки шерсти и сена на поддоне (справа-сзади)
  m.add(box(0.28, 0.025, 0.22, 0x78350f, 0.23, 0.04, -0.24));
  for (const [bx, by, bz, col] of [
    [0.17, 0.09, -0.27, woolWhite],
    [0.29, 0.09, -0.27, woolWhite],
    [0.17, 0.09, -0.18, hayGold],
    [0.29, 0.09, -0.18, 0xeab308],
    [0.23, 0.16, -0.23, woolWhite],
  ]) {
    m.add(box(0.1, 0.075, 0.08, col, bx, by, bz));
    m.add(box(0.105, 0.012, 0.085, iron, bx, by, bz));
  }

  // 4. Металлическая ограда загона
  const posts = [
    [-0.4, 0.08],
    [-0.4, 0.4],
    [-0.12, 0.4],
    [0.16, 0.4],
    [0.4, 0.4],
    [0.4, 0.12],
    [0.4, -0.16],
    [0.4, -0.4],
    [0.14, -0.4],
  ];
  for (const [px, pz] of posts) {
    m.add(box(0.026, 0.14, 0.026, iron, px, 0.09, pz));
  }
  for (const ry of [0.065, 0.125]) {
    m.add(box(0.82, 0.015, 0.015, trim, 0, ry, 0.4));
    m.add(box(0.015, 0.015, 0.82, trim, 0.4, ry, 0));
    m.add(box(0.015, 0.015, 0.34, trim, -0.4, ry, 0.24));
    m.add(box(0.3, 0.015, 0.015, trim, 0.26, ry, -0.4));
  }

  // 5. Металлическая автопоилка и кормушка
  m.add(cyl(0.06, 0.06, 0.14, 10, steel, 0.31, 0.1, -0.02));
  m.add(box(0.15, 0.055, 0.08, steel, 0.21, 0.048, -0.02));
  m.add(box(0.12, 0.01, 0.055, 0x38bdf8, 0.21, 0.075, -0.02));

  m.add(box(0.18, 0.06, 0.08, iron, -0.24, 0.05, 0.26));
  m.add(box(0.15, 0.04, 0.06, hayGold, -0.24, 0.09, 0.26));

  // 6. Отара овец
  addFlock(m, woolWhite);

  return m;
}

function buildModernSheepFarm() {
  const m = new THREE.Group();
  const concrete = 0x94a3b8;
  const wallWhite = 0xf8fafc;
  const accentBlue = 0x0284c7;
  const zinc = 0xcbd5e1;
  const steel = 0x334155;
  const hayGold = 0xfacc15;
  const woolWhite = 0xf8fafc;
  const meadowGreen = 0x65a30d;

  // 1. Луговой выгон
  m.add(box(0.88, 0.03, 0.88, meadowGreen, 0, 0.015, 0));

  // 2. Современный бетонно-панельный овцеводческий комплекс (слева-сзади)
  m.add(box(0.48, 0.05, 0.44, concrete, -0.18, 0.045, -0.19));
  m.add(box(0.44, 0.3, 0.4, wallWhite, -0.18, 0.22, -0.19));
  m.add(box(0.46, 0.04, 0.42, accentBlue, -0.18, 0.36, -0.19));
  m.add(pitchedRoof(0.5, 0.14, 0.46, steel, -0.18, 0.38, -0.19));

  // Вентиляционные окна электростригального цеха и роллетные ворота
  m.add(box(0.16, 0.08, 0.025, 0xbae6fd, -0.18, 0.28, 0.015, 0x38bdf8));
  m.add(box(0.16, 0.18, 0.028, steel, -0.18, 0.14, 0.015));

  // 3. Оцинкованный кормовой бункер-силос и кипы шерсти на поддоне (справа-сзади)
  m.add(cyl(0.065, 0.065, 0.42, 12, zinc, 0.12, 0.24, -0.28));
  m.add(cone(0.075, 0.09, 12, accentBlue, 0.12, 0.495, -0.28));

  m.add(box(0.22, 0.025, 0.22, steel, 0.28, 0.04, -0.24));
  for (const [bx, by, bz, col] of [
    [0.23, 0.09, -0.28, woolWhite],
    [0.33, 0.09, -0.28, woolWhite],
    [0.23, 0.09, -0.19, 0xe0f2fe],
    [0.33, 0.09, -0.19, woolWhite],
    [0.28, 0.16, -0.24, woolWhite],
  ]) {
    m.add(box(0.085, 0.075, 0.075, col, bx, by, bz));
    m.add(box(0.09, 0.012, 0.08, accentBlue, bx, by, bz));
  }

  // 4. Оцинкованное ограждение загона
  const posts = [
    [-0.4, 0.08],
    [-0.4, 0.4],
    [-0.12, 0.4],
    [0.16, 0.4],
    [0.4, 0.4],
    [0.4, 0.12],
    [0.4, -0.16],
    [0.4, -0.4],
    [0.14, -0.4],
  ];
  for (const [px, pz] of posts) {
    m.add(box(0.024, 0.14, 0.024, steel, px, 0.09, pz));
  }
  for (const ry of [0.065, 0.125]) {
    m.add(box(0.82, 0.015, 0.015, zinc, 0, ry, 0.4));
    m.add(box(0.015, 0.015, 0.82, zinc, 0.4, ry, 0));
    m.add(box(0.015, 0.015, 0.34, zinc, -0.4, ry, 0.24));
    m.add(box(0.3, 0.015, 0.015, zinc, 0.26, ry, -0.4));
  }

  // 5. Автоматическая поилка и кормушка из нержавейки
  m.add(cyl(0.055, 0.055, 0.16, 12, zinc, 0.31, 0.11, -0.02));
  m.add(box(0.15, 0.055, 0.08, zinc, 0.21, 0.048, -0.02));
  m.add(box(0.12, 0.01, 0.055, 0x38bdf8, 0.21, 0.075, -0.02));

  m.add(box(0.18, 0.06, 0.08, steel, -0.24, 0.05, 0.26));
  m.add(box(0.15, 0.04, 0.06, hayGold, -0.24, 0.09, 0.26));

  // 6. Отара овец
  addFlock(m, woolWhite);

  return m;
}

function addFlock(m, woolWhite) {
  const flock = [
    { x: 0.12, z: 0.16, rot: 0.4, scale: 1.0 },
    { x: -0.06, z: 0.22, rot: -0.6, scale: 1.0 },
    { x: 0.22, z: 0.28, rot: 2.3, scale: 0.95 },
    { x: 0.04, z: 0.29, rot: 0.1, scale: 0.68 },
  ];

  for (const s of flock) {
    const dirX = Math.cos(s.rot);
    const dirZ = Math.sin(s.rot);
    const w = 0.14 * s.scale;
    const h = 0.11 * s.scale;
    const d = 0.095 * s.scale;
    const bodyY = 0.045 + h * 0.5;

    m.add(box(w, h, d, woolWhite, s.x, bodyY, s.z));
    m.add(
      box(
        0.055 * s.scale,
        0.065 * s.scale,
        0.06 * s.scale,
        0x334155,
        s.x + dirX * (w * 0.55),
        bodyY + 0.02 * s.scale,
        s.z + dirZ * (w * 0.55),
      ),
    );
  }
}

export function buildSheepFarm(g) {
  const medieval = buildMedievalSheepFarm();
  const industrial = buildIndustrialSheepFarm();
  const modern = buildModernSheepFarm();
  industrial.visible = false;
  modern.visible = false;

  g.add(medieval, industrial, modern);
  g.userData.modernAfterTech = "electrification";
  g.userData.eraModels = {
    medieval,
    industrial,
    modern,
  };

  return 0.72;
}
