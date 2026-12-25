import * as THREE from "three";
import {
  box,
  cyl,
  cone,
  pitchedRoof,
  fenceBox,
  romanArch,
  renaissanceColumn,
  pedimentWindow,
  tiledRoof,
} from "../meshPrimitives.js";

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
  // Стадия II эпохи (Ренессанс — Историческое сельское хозяйство XVI века: плодосмен, орошение и полевой стан)
  const m = new THREE.Group();
  const darkWood = 0x451a03;
  const oakWood = 0x78350f;
  const warmTimber = 0x92400e;
  const thatchStraw = 0xd97706;
  const thatchLight = 0xeab308;
  const sackCloth = 0xfef3c7;
  const fieldStone = 0x78716c;
  const warmStone = 0xa8a29e;
  const soilDark = 0x713f12;
  const soilFurrow = 0x854d0e;
  const stubbleColor = 0xb45309;
  const wheatGold = 0xfacc15;
  const wheatRipe = 0xeab308;
  const cloverGreen = 0x65a30d;
  const cloverLight = 0x84cc16;
  const waterBlue = 0x0284c7;
  const waterLight = 0x38bdf8;
  const iron = 0x334155;

  // 1. Вспаханная земля с утоптанным током для обмолота (слева-сзади)
  m.add(box(0.88, 0.03, 0.88, soilDark, 0, 0.015, 0));
  m.add(box(0.34, 0.01, 0.34, 0x78716c, -0.22, 0.033, -0.19));

  // 2. Низкий полевой навес из жердей под соломенной крышей (сдвинут левее на sx = -0.24, правый свес до x = -0.07)
  const sx = -0.24;
  const sz = -0.22;

  m.add(box(0.28, 0.022, 0.24, oakWood, sx, 0.045, sz));

  for (const dx of [-0.125, 0, 0.125]) {
    for (const dz of [-0.105, 0.105]) {
      m.add(cyl(0.013, 0.015, 0.19, 6, darkWood, sx + dx, 0.14, sz + dz));
    }
  }
  m.add(box(0.26, 0.14, 0.016, warmTimber, sx, 0.125, sz - 0.105));
  m.add(box(0.016, 0.14, 0.21, warmTimber, sx - 0.125, 0.125, sz));

  // Толстая двускатная соломенная крыша (ширина 0.34 -> края от -0.41 до -0.07)
  m.add(pitchedRoof(0.34, 0.145, 0.28, thatchStraw, sx, 0.245, sz));
  m.add(pitchedRoof(0.31, 0.13, 0.26, thatchLight, sx, 0.249, sz));
  const ridgePole = cyl(0.013, 0.013, 0.3, 6, darkWood, sx, 0.39, sz);
  ridgePole.rotation.x = Math.PI / 2;
  m.add(ridgePole);

  // Перевязанные холщовые мешки с зерном и плетёная корзина под навесом
  for (const [mx, mz, h] of [
    [-0.29, -0.24, 0.095],
    [-0.21, -0.25, 0.09],
    [-0.25, -0.18, 0.085],
  ]) {
    m.add(cyl(0.032, 0.038, h, 8, sackCloth, mx, 0.056 + h * 0.5, mz));
    m.add(cyl(0.035, 0.035, 0.01, 8, oakWood, mx, 0.056 + h * 0.72, mz));
  }
  m.add(cyl(0.04, 0.03, 0.058, 8, warmTimber, -0.14, 0.084, -0.19));

  // 3. Открытый каменный полевой колодец с «журавлём» (точное сочленение по вектору коромысла)
  const wx = 0.07;
  const wz = -0.25;

  // Каменный сруб с открытой водой наверху
  m.add(cyl(0.062, 0.07, 0.09, 10, fieldStone, wx, 0.072, wz));
  m.add(cyl(0.066, 0.066, 0.014, 10, warmStone, wx, 0.121, wz));
  m.add(cyl(0.048, 0.048, 0.008, 10, waterBlue, wx, 0.126, wz));

  // Стойка-рогатина слева от колодца
  const pivotX = wx - 0.085;
  const pivotY = 0.235;
  m.add(
    cyl(
      0.013,
      0.017,
      pivotY - 0.03,
      6,
      darkWood,
      pivotX,
      (pivotY + 0.03) / 2,
      wz,
    ),
  );

  // Коромысло журавля: tilt < 0 поднимает длинное правое плечо над колодцем и опускает левое с противовесом
  const tilt = -0.42;
  const dirX = -Math.sin(tilt); // > 0 (вправо, к колодцу)
  const dirY = Math.cos(tilt); // > 0 (вверх)
  const shortArm = 0.085; // длина плеча к противовесу (влево-вниз)
  const longArm = 0.145; // длина плеча к бадье (вправо-вверх, точно над центром колодца)

  const beamLen = shortArm + longArm;
  const beamCenterOffset = (longArm - shortArm) / 2;
  const craneBeam = cyl(
    0.007,
    0.011,
    beamLen,
    6,
    oakWood,
    pivotX + dirX * beamCenterOffset,
    pivotY + dirY * beamCenterOffset,
    wz,
  );
  craneBeam.rotation.z = tilt;
  m.add(craneBeam);

  // Камень-противовес строго на левом конце коромысла (вдали от навеса)
  const weightX = pivotX - dirX * shortArm;
  const weightY = pivotY - dirY * shortArm;
  m.add(box(0.03, 0.032, 0.03, fieldStone, weightX, weightY - 0.014, wz));

  // Тонкая верёвка и бадья строго на правом конце коромысла над водой колодца
  const tipX = pivotX + dirX * longArm;
  const tipY = pivotY + dirY * longArm;
  const ropeLen = 0.105;
  m.add(cyl(0.003, 0.003, ropeLen, 4, darkWood, tipX, tipY - ropeLen / 2, wz));
  m.add(
    cyl(0.018, 0.015, 0.032, 8, warmTimber, tipX, tipY - ropeLen - 0.014, wz),
  );

  // Земляной оросительный арык с водой от колодца вдоль грядок
  m.add(box(0.048, 0.022, 0.42, fieldStone, wx, 0.034, 0.02));
  m.add(box(0.024, 0.026, 0.4, waterLight, wx, 0.036, 0.02));

  // 4. Агрономический плодосмен (4 клина с чистой межой от колодца и арыка)
  for (let z = -0.32; z <= 0.06; z += 0.125) {
    m.add(box(0.24, 0.018, 0.075, soilFurrow, 0.255, 0.034, z));
    m.add(box(0.22, 0.135, 0.058, wheatGold, 0.255, 0.102, z));
  }

  m.add(box(0.33, 0.018, 0.075, soilFurrow, -0.2, 0.034, 0.18));
  m.add(box(0.31, 0.085, 0.06, cloverGreen, -0.2, 0.076, 0.18));

  m.add(box(0.33, 0.018, 0.075, soilFurrow, 0.2, 0.034, 0.18));
  m.add(box(0.31, 0.14, 0.06, wheatRipe, 0.2, 0.104, 0.18));

  m.add(box(0.33, 0.018, 0.075, soilFurrow, -0.2, 0.034, 0.31));
  m.add(box(0.31, 0.135, 0.06, wheatGold, -0.2, 0.102, 0.31));

  m.add(box(0.33, 0.018, 0.075, soilFurrow, 0.2, 0.034, 0.31));
  m.add(box(0.31, 0.09, 0.06, cloverLight, 0.2, 0.078, 0.31));

  // 5. Сжатая полоса со снопами, зубовая борона и крестьянская двуколка
  m.add(box(0.28, 0.012, 0.13, stubbleColor, -0.18, 0.032, 0.03));
  for (const [bx, bz] of [
    [-0.28, 0.01],
    [-0.21, 0.05],
  ]) {
    m.add(cyl(0.028, 0.048, 0.125, 8, wheatGold, bx, 0.094, bz));
    m.add(cyl(0.034, 0.034, 0.014, 8, oakWood, bx, 0.104, bz));
    m.add(cone(0.032, 0.034, 8, wheatRipe, bx, 0.17, bz));
  }

  m.add(box(0.11, 0.014, 0.095, oakWood, -0.11, 0.052, 0.04));
  for (const dx of [-0.145, -0.11, -0.075]) {
    for (const dz of [0.01, 0.04, 0.07]) {
      m.add(box(0.009, 0.022, 0.009, iron, dx, 0.038, dz));
    }
  }

  m.add(box(0.13, 0.05, 0.095, warmTimber, -0.02, 0.082, 0.17));
  m.add(cyl(0.03, 0.036, 0.075, 8, sackCloth, -0.02, 0.138, 0.17));
  for (const oz of [0.115, 0.225]) {
    const wheel = cyl(0.04, 0.04, 0.015, 10, darkWood, -0.02, 0.066, oz);
    wheel.rotation.x = Math.PI / 2;
    m.add(wheel);
  }

  // 6. Деревенский плетень на необработанных кольях по периметру участка
  m.add(
    fenceBox(
      FENCE_POSTS,
      FENCE_RAILS,
      darkWood,
      oakWood,
      0.028,
      0.125,
      0.082,
      Array.of(0.062, 0.108),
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
