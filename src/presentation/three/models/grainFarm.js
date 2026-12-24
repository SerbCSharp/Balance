import * as THREE from "three";
import { box, cyl, cone, pitchedRoof, fenceBox } from "../meshPrimitives.js";

const FENCE_POSTS = [
  [-0.41, -0.41],
  [0.0, -0.41],
  [0.41, -0.41],
  [-0.41, 0.0],
  [-0.41, 0.41],
  [0.41, 0.0],
  [0.41, 0.41],
];
const FENCE_RAILS = [
  [0.84, 0, 0, -0.41],
  [0, 0.84, -0.41, 0],
  [0, 0.84, 0.41, 0],
];

function buildMedievalGrainFarm() {
  const m = new THREE.Group();
  const darkWood = 0x451a03;
  const oakWood = 0x78350f;
  const warmTimber = 0x92400e;
  const roofTerracotta = 0x9a3412;
  const plasterWall = 0xfef3c7;
  const soilDark = 0x713f12;
  const soilFurrow = 0x854d0e;
  const stubbleGold = 0xd97706;
  const wheatGold = 0xfacc15;
  const wheatRipe = 0xeab308;
  const wheatLight = 0xfde047;
  const stone = 0x64748b;
  const lightStone = 0x94a3b8;
  const iron = 0x334155;

  // 1. Вспаханная земля участка и утрамбованный пятачок у сарая
  m.add(box(0.88, 0.03, 0.88, soilDark, 0, 0.015, 0));
  m.add(box(0.38, 0.012, 0.32, 0x78716c, -0.22, 0.032, -0.22));

  // 2. Низкий одноэтажный сарай-навес на каменном цоколе (слева-сзади)
  const bx = -0.24;
  const bz = -0.25;
  m.add(box(0.34, 0.045, 0.26, stone, bx, 0.042, bz));

  // Задняя и левая глухие дощатые стены сарая
  m.add(box(0.32, 0.19, 0.024, warmTimber, bx, 0.155, bz - 0.105));
  m.add(box(0.024, 0.19, 0.23, warmTimber, bx - 0.148, 0.155, bz));

  // Правая перегородка кладовой и передние опорные столбы открытого навеса
  m.add(box(0.024, 0.19, 0.23, oakWood, bx + 0.02, 0.155, bz));
  for (const dx of [-0.145, 0.02, 0.145]) {
    m.add(box(0.026, 0.2, 0.026, darkWood, bx + dx, 0.16, bz + 0.1));
  }
  // Верхняя обвязочная балка навеса
  m.add(box(0.34, 0.024, 0.24, darkWood, bx, 0.255, bz));

  // Невысокая двускатная черепичная крыша с коньком
  m.add(pitchedRoof(0.38, 0.13, 0.29, roofTerracotta, bx, 0.268, bz));
  m.add(box(0.028, 0.028, 0.31, darkWood, bx, 0.398, bz));

  // Деревянный настил и мешки с зерном под открытым навесом
  m.add(box(0.14, 0.016, 0.17, oakWood, bx - 0.06, 0.072, bz + 0.01));
  for (const [sx, sz, h] of [
    [-0.33, -0.22, 0.095],
    [-0.26, -0.25, 0.09],
  ]) {
    m.add(cyl(0.036, 0.042, h, 8, plasterWall, sx, 0.078 + h * 0.5, sz));
    m.add(cyl(0.039, 0.039, 0.011, 8, oakWood, sx, 0.078 + h * 0.72, sz));
  }

  // Тюки соломы в правой секции сарая
  m.add(box(0.09, 0.065, 0.12, wheatGold, bx + 0.085, 0.095, bz - 0.01));
  m.add(box(0.085, 0.06, 0.11, wheatRipe, bx + 0.085, 0.155, bz - 0.01));

  // Бочка с водой у угла сарая
  m.add(cyl(0.034, 0.032, 0.085, 8, oakWood, -0.04, 0.07, -0.31));
  m.add(cyl(0.036, 0.036, 0.01, 8, iron, -0.04, 0.09, -0.31));

  // 3. Живые куртины спелой пшеницы (разной высоты и оттенков)
  const wheatPatches = [
    // Справа-сзади (три борозды с разрывами)
    { x: 0.13, z: -0.32, w: 0.19, h: 0.14, col: wheatGold },
    { x: 0.31, z: -0.32, w: 0.14, h: 0.125, col: wheatLight },
    { x: 0.11, z: -0.2, w: 0.15, h: 0.13, col: wheatRipe },
    { x: 0.28, z: -0.2, w: 0.18, h: 0.145, col: wheatGold },
    { x: 0.14, z: -0.08, w: 0.21, h: 0.135, col: wheatLight },
    { x: 0.32, z: -0.08, w: 0.12, h: 0.12, col: wheatRipe },
    // Передний план (две неровные полосы колосьев)
    { x: -0.24, z: 0.2, w: 0.24, h: 0.14, col: wheatRipe },
    { x: 0.01, z: 0.2, w: 0.22, h: 0.13, col: wheatGold },
    { x: 0.25, z: 0.2, w: 0.22, h: 0.145, col: wheatLight },
    { x: -0.21, z: 0.32, w: 0.28, h: 0.135, col: wheatGold },
    { x: 0.06, z: 0.32, w: 0.2, h: 0.14, col: wheatRipe },
    { x: 0.27, z: 0.32, w: 0.18, h: 0.125, col: wheatGold },
  ];

  for (const p of wheatPatches) {
    m.add(box(p.w + 0.02, 0.018, 0.075, soilFurrow, p.x, 0.035, p.z));
    m.add(box(p.w, p.h, 0.06, p.col, p.x, 0.035 + p.h * 0.5, p.z));
  }

  // 4. Сжатый участок стерни, пирамидки снопов и небольшая копна соломы
  m.add(box(0.36, 0.014, 0.19, stubbleGold, -0.19, 0.034, 0.04));

  for (const s of [
    { x: -0.32, z: 0.01 },
    { x: -0.22, z: 0.07 },
    { x: -0.12, z: 0.02 },
  ]) {
    m.add(cyl(0.032, 0.058, 0.145, 8, wheatGold, s.x, 0.105, s.z));
    m.add(cyl(0.038, 0.038, 0.016, 8, oakWood, s.x, 0.115, s.z));
    m.add(cone(0.036, 0.038, 8, wheatRipe, s.x, 0.19, s.z));
  }

  // Копна обмолоченной соломы с деревянным шестом (справа в центре)
  m.add(cyl(0.07, 0.09, 0.11, 10, wheatRipe, 0.29, 0.08, 0.06));
  m.add(cone(0.075, 0.09, 10, wheatGold, 0.29, 0.18, 0.06));
  m.add(cyl(0.01, 0.012, 0.25, 6, darkWood, 0.29, 0.145, 0.06));

  // 5. Деревянная тележка со снопами и жёрнов-каток у сарая
  m.add(box(0.16, 0.055, 0.11, warmTimber, 0.06, 0.085, 0.05));
  m.add(box(0.14, 0.045, 0.09, wheatLight, 0.06, 0.13, 0.05));
  for (const oz of [-0.015, 0.115]) {
    const wheel = cyl(0.042, 0.042, 0.016, 10, darkWood, 0.06, 0.068, oz);
    wheel.rotation.x = Math.PI / 2;
    m.add(wheel);
  }
  m.add(box(0.1, 0.012, 0.012, darkWood, -0.05, 0.07, 0.025));
  m.add(box(0.1, 0.012, 0.012, darkWood, -0.05, 0.07, 0.075));

  const roller = cyl(0.032, 0.032, 0.11, 10, lightStone, -0.06, 0.06, -0.07);
  roller.rotation.z = Math.PI / 2;
  m.add(roller);

  // 6. Деревенский плетень по периметру
  m.add(
    fenceBox(
      FENCE_POSTS,
      FENCE_RAILS,
      darkWood,
      oakWood,
      0.028,
      0.12,
      0.08,
      Array.of(0.06, 0.105),
      0.016,
    ),
  );
  return m;
}

function buildIndustrialGrainFarm() {
  // Стадия II эпохи (Ренессанс — Агрономия и плодосменный севооборот)
  const m = new THREE.Group();
  const darkWood = 0x451a03;
  const oakWood = 0x78350f;
  const warmTimber = 0x92400e;
  const plasterWall = 0xfef3c7;
  const warmStucco = 0xfde68a;
  const roofTerracotta = 0xb91c1c;
  const roofDark = 0x991b1b;
  const stone = 0x64748b;
  const lightStone = 0x94a3b8;
  const soilDark = 0x713f12;
  const soilFurrow = 0x854d0e;
  const wheatGold = 0xfacc15;
  const wheatRipe = 0xeab308;
  const cloverGreen = 0x65a30d;
  const cloverLight = 0x84cc16;
  const iron = 0x334155;

  // 1. Вспаханная плодородная земля и мощёный дворик ренессансной усадьбы (с отступом от забора)
  m.add(box(0.88, 0.03, 0.88, soilDark, 0, 0.015, 0));
  m.add(box(0.38, 0.012, 0.36, lightStone, -0.18, 0.034, -0.17));

  // 2. Ренессансный каменный амбар-вилла с аркадой и чердачной люкарной (чистый зазор от забора!)
  const vx = -0.18;
  const vz = -0.19;

  // Каменный цоколь и первый ярус с арочной галереей
  m.add(box(0.34, 0.05, 0.28, stone, vx, 0.048, vz));
  m.add(box(0.32, 0.17, 0.04, plasterWall, vx, 0.155, vz - 0.11));
  for (const dx of [-0.138, 0.138]) {
    m.add(box(0.042, 0.17, 0.24, plasterWall, vx + dx, 0.155, vz));
  }
  // Колонны ренессансной аркады спереди и межэтажный каменный пояс
  for (const dx of [-0.138, 0, 0.138]) {
    m.add(box(0.036, 0.17, 0.036, lightStone, vx + dx, 0.155, vz + 0.108));
  }
  m.add(box(0.345, 0.026, 0.285, lightStone, vx, 0.252, vz));

  // Второй зерновой этаж с оконцами в каменных наличниках без крестов
  m.add(box(0.32, 0.14, 0.26, warmStucco, vx, 0.335, vz));
  m.add(box(0.345, 0.024, 0.285, stone, vx, 0.415, vz));
  for (const dx of [-0.075, 0.075]) {
    m.add(box(0.064, 0.072, 0.022, stone, vx + dx, 0.335, vz + 0.132));
    m.add(
      box(0.044, 0.05, 0.026, 0xfef08a, vx + dx, 0.335, vz + 0.135, 0xf59e0b),
    );
  }

  // Терракотовая ренессансная крыша с причелинами и слуховой люкарной
  m.add(pitchedRoof(0.38, 0.18, 0.32, roofTerracotta, vx, 0.427, vz));
  m.add(box(0.028, 0.028, 0.34, darkWood, vx, 0.607, vz));

  for (const [sx, rot] of [
    [-0.095, 0.74],
    [0.095, -0.74],
  ]) {
    const barge = box(0.25, 0.02, 0.024, darkWood, vx + sx, 0.515, vz + 0.156);
    barge.rotation.z = rot;
    m.add(barge);
  }

  // Слуховая люкарна на крыше
  m.add(box(0.085, 0.075, 0.085, plasterWall, vx, 0.505, vz + 0.145));
  m.add(pitchedRoof(0.11, 0.052, 0.105, roofDark, vx, 0.542, vz + 0.145));

  // Под открытой аркадой — мешки с отборным зерном
  for (const [sx, sz, h] of [
    [-0.24, -0.16, 0.095],
    [-0.12, -0.16, 0.09],
  ]) {
    m.add(cyl(0.034, 0.04, h, 8, plasterWall, sx, 0.075 + h * 0.5, sz));
    m.add(cyl(0.037, 0.037, 0.011, 8, oakWood, sx, 0.075 + h * 0.72, sz));
  }

  // 3. Каменный колодец с кованым воротом и оросительный каменный лоток-арык (по центру)
  const wx = 0.06;
  const wz = -0.25;
  m.add(cyl(0.064, 0.072, 0.095, 12, lightStone, wx, 0.075, wz));
  m.add(cyl(0.048, 0.048, 0.01, 12, 0x0ea5e9, wx, 0.125, wz));
  for (const dz of [-0.058, 0.058]) {
    m.add(box(0.018, 0.17, 0.018, darkWood, wx, 0.19, wz + dz));
  }
  m.add(pitchedRoof(0.14, 0.062, 0.15, roofDark, wx, 0.275, wz));

  // Каменный оросительный арык с водой вдоль поля
  m.add(box(0.052, 0.032, 0.36, lightStone, 0.06, 0.042, -0.02));
  m.add(box(0.026, 0.036, 0.34, 0x38bdf8, 0.06, 0.044, -0.02));

  // 4. Плодосменный севооборот: чередование спелой пшеницы и кормового клевера
  for (let z = -0.32; z <= 0.06; z += 0.125) {
    m.add(box(0.28, 0.02, 0.08, soilFurrow, 0.24, 0.035, z));
    m.add(box(0.26, 0.15, 0.065, wheatGold, 0.24, 0.11, z));
  }

  m.add(box(0.34, 0.02, 0.08, soilFurrow, -0.2, 0.035, 0.18));
  m.add(box(0.32, 0.1, 0.065, cloverGreen, -0.2, 0.085, 0.18));

  m.add(box(0.35, 0.02, 0.08, soilFurrow, 0.19, 0.035, 0.18));
  m.add(box(0.33, 0.155, 0.065, wheatRipe, 0.19, 0.112, 0.18));

  m.add(box(0.34, 0.02, 0.08, soilFurrow, -0.2, 0.035, 0.32));
  m.add(box(0.32, 0.15, 0.065, wheatGold, -0.2, 0.11, 0.32));

  m.add(box(0.35, 0.02, 0.08, soilFurrow, 0.19, 0.035, 0.32));
  m.add(box(0.33, 0.105, 0.065, cloverLight, 0.19, 0.088, 0.32));

  // 5. Агрономическая зубовая борона и двуколка с мешками зерна
  m.add(box(0.12, 0.014, 0.1, oakWood, -0.27, 0.052, 0.04));
  for (const dx of [-0.31, -0.27, -0.23]) {
    for (const dz of [0.01, 0.04, 0.07]) {
      m.add(box(0.01, 0.022, 0.01, iron, dx, 0.038, dz));
    }
  }

  m.add(box(0.14, 0.055, 0.1, warmTimber, -0.09, 0.085, 0.04));
  m.add(cyl(0.032, 0.038, 0.08, 8, plasterWall, -0.12, 0.145, 0.04));
  m.add(cyl(0.032, 0.038, 0.08, 8, 0xf8fafc, -0.06, 0.145, 0.04));
  for (const oz of [-0.02, 0.1]) {
    const wheel = cyl(0.042, 0.042, 0.016, 10, darkWood, -0.09, 0.068, oz);
    wheel.rotation.x = Math.PI / 2;
    m.add(wheel);
  }

  // 6. Каменно-деревянная ограда усадьбы по периметру
  m.add(
    fenceBox(
      FENCE_POSTS,
      FENCE_RAILS,
      stone,
      oakWood,
      0.032,
      0.13,
      0.085,
      Array.of(0.065, 0.11),
      0.016,
    ),
  );
  return m;
}
function buildModernGrainFarm() {
  const m = new THREE.Group();
  const soilDark = 0x713f12;
  const soilFurrow = 0x854d0e;
  const wheatGold = 0xfacc15;
  const wheatRipe = 0xeab308;
  const zinc = 0xcbd5e1;
  const steel = 0x334155;
  const iron = 0x1e293b;
  const wallWhite = 0xf8fafc;
  const tractorGreen = 0x15803d;
  m.add(box(0.88, 0.03, 0.88, soilDark, 0, 0.015, 0));
  for (const [sx, h] of [
    [-0.31, 0.52],
    [-0.14, 0.46],
  ]) {
    m.add(cyl(0.075, 0.075, h, 14, zinc, sx, h / 2 + 0.03, -0.28));
    m.add(cone(0.088, 0.1, 14, 0x0284c7, sx, h + 0.08, -0.28));
  }
  m.add(box(0.24, 0.2, 0.2, wallWhite, -0.22, 0.13, -0.11));
  m.add(pitchedRoof(0.27, 0.08, 0.23, 0x0284c7, -0.22, 0.23, -0.11));
  for (let z = -0.32; z <= 0.06; z += 0.12) {
    m.add(box(0.4, 0.02, 0.08, soilFurrow, 0.19, 0.035, z));
    m.add(box(0.38, 0.14, 0.065, wheatGold, 0.19, 0.105, z));
  }
  for (let z = 0.18; z <= 0.33; z += 0.13) {
    m.add(box(0.74, 0.02, 0.08, soilFurrow, -0.02, 0.035, z));
    m.add(box(0.72, 0.14, 0.065, wheatRipe, -0.02, 0.105, z));
  }
  m.add(box(0.14, 0.065, 0.09, tractorGreen, -0.22, 0.09, 0.05));
  m.add(cyl(0.01, 0.012, 0.08, 6, iron, -0.18, 0.15, 0.05));
  m.add(box(0.09, 0.1, 0.095, 0xbae6fd, -0.28, 0.125, 0.05, 0x38bdf8));
  m.add(box(0.1, 0.016, 0.105, wallWhite, -0.28, 0.18, 0.05));
  for (const dz of [-0.005, 0.105]) {
    const rearWheel = cyl(0.048, 0.048, 0.026, 12, iron, -0.28, 0.075, dz);
    rearWheel.rotation.x = Math.PI / 2;
    m.add(rearWheel);
    const frontWheel = cyl(0.032, 0.032, 0.02, 10, iron, -0.17, 0.06, dz);
    frontWheel.rotation.x = Math.PI / 2;
    m.add(frontWheel);
  }
  m.add(
    fenceBox(
      FENCE_POSTS,
      FENCE_RAILS,
      steel,
      zinc,
      0.024,
      0.12,
      0.08,
      Array.of(0.06, 0.105),
      0.014,
    ),
  );
  return m;
}
export function buildGrainFarm(g) {
  const medieval = buildMedievalGrainFarm();
  const industrial = buildIndustrialGrainFarm();
  const modern = buildModernGrainFarm();
  industrial.visible = false;
  modern.visible = false;
  g.add(medieval, industrial, modern);
  g.userData.eraModels = {
    medieval,
    industrial,
    modern,
  };
  return 0.65;
}
