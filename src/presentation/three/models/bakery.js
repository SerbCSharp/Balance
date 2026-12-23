import * as THREE from "three";
import { box, cyl, pitchedRoof } from "../meshPrimitives.js";

function buildMedievalBakery() {
  const m = new THREE.Group();
  const darkWood = 0x451a03;
  const oakWood = 0x78350f;
  const warmTimber = 0x92400e;
  const wallColor = 0xfef3c7;
  const roofColor = 0xc2410c;
  const roofDark = 0x9a3412;
  const brickColor = 0x991b1b;
  const darkBrick = 0x7f1d1d;
  const stone = 0x64748b;
  const lightStone = 0x94a3b8;
  const iron = 0x1e293b;
  const breadGold = 0xd97706;
  const breadCrust = 0xf59e0b;

  // 1. Мощёный двор пекарни
  m.add(box(0.9, 0.03, 0.9, lightStone, 0, 0.015, 0));

  // 2. Главный двухъярусный фахверковый корпус пекарни (слева-сзади)
  const bx = -0.14;
  const bz = -0.1;

  m.add(box(0.54, 0.09, 0.54, stone, bx, 0.065, bz));
  for (const dx of [-0.4, 0.12]) {
    for (const dz of [-0.35, 0.15]) {
      m.add(box(0.045, 0.1, 0.055, 0x475569, dx, 0.07, dz));
    }
  }

  // Первый этаж и слегка нависающий второй ярус
  m.add(box(0.49, 0.18, 0.49, wallColor, bx, 0.2, bz));
  m.add(box(0.52, 0.16, 0.52, wallColor, bx, 0.37, bz));

  m.add(box(0.54, 0.03, 0.54, darkWood, bx, 0.29, bz));
  m.add(box(0.54, 0.03, 0.54, darkWood, bx, 0.45, bz));
  for (const dx of [-0.39, -0.14, 0.11]) {
    for (const dz of [-0.35, 0.15]) {
      m.add(box(0.034, 0.35, 0.034, darkWood, dx, 0.28, dz));
    }
  }

  // 3. Черепичная крыша с причелинами и чердачным окошком
  m.add(pitchedRoof(0.6, 0.3, 0.58, roofColor, bx, 0.465, bz));
  m.add(box(0.038, 0.038, 0.6, darkWood, bx, 0.765, bz));

  for (const [sx, rot] of [
    [-0.29, 0.78],
    [0.01, -0.78],
  ]) {
    const barge = box(0.42, 0.024, 0.028, darkWood, sx, 0.615, bz + 0.282);
    barge.rotation.z = rot;
    m.add(barge);
  }

  // Чердачное окошко на фронтоне
  m.add(box(0.08, 0.08, 0.024, darkWood, bx, 0.57, bz + 0.282));
  m.add(box(0.056, 0.056, 0.028, oakWood, bx, 0.57, bz + 0.284));

  // Дверь пекарни, окно второго этажа и вывеска-крендель
  m.add(box(0.125, 0.18, 0.026, oakWood, -0.25, 0.2, 0.152));
  m.add(box(0.016, 0.18, 0.028, darkWood, -0.25, 0.2, 0.155));

  m.add(box(0.11, 0.1, 0.024, darkWood, -0.02, 0.37, 0.165));
  m.add(box(0.086, 0.076, 0.028, 0xfef08a, -0.02, 0.37, 0.168, 0xf59e0b));

  // Цеховая вывеска пекаря на кованом кронштейне слева
  m.add(box(0.11, 0.016, 0.016, iron, -0.37, 0.41, 0.21));
  const signMedallion = cyl(
    0.042,
    0.042,
    0.016,
    12,
    breadCrust,
    -0.37,
    0.35,
    0.24,
  );
  signMedallion.rotation.z = Math.PI / 2;
  m.add(signMedallion);

  // 4. Сводчатая кирпичная хлебопекарная печь с шестком и трубой (справа)
  const ox = 0.27;
  const oz = -0.06;

  // Каменный подиум печи и кирпичный корпус
  m.add(box(0.28, 0.08, 0.34, stone, ox, 0.06, oz));
  m.add(box(0.26, 0.22, 0.32, brickColor, ox, 0.21, oz));
  // Полукруглый свод слегка выступает спереди, сзади и по бокам, чтобы не было z-fighting
  const ovenVault = cyl(0.132, 0.132, 0.326, 14, darkBrick, ox, 0.32, oz);
  ovenVault.rotation.x = Math.PI / 2;
  m.add(ovenVault);

  // Каменная столешница-шесток перед устьем печи
  m.add(box(0.28, 0.032, 0.11, lightStone, ox, 0.135, oz + 0.18));

  // Пылающее устье топки
  m.add(box(0.16, 0.12, 0.024, darkBrick, ox, 0.21, oz + 0.164));
  m.add(box(0.11, 0.08, 0.028, 0xf97316, ox, 0.195, oz + 0.168, 0xef4444));
  m.add(box(0.07, 0.05, 0.032, 0xfef08a, ox, 0.185, oz + 0.171, 0xf59e0b));

  // Прислонённая к печи деревянная хлебная лопата (сажалка)
  const peelHandle = box(0.014, 0.26, 0.014, oakWood, 0.14, 0.19, 0.14);
  peelHandle.rotation.z = -0.16;
  m.add(peelHandle);
  m.add(box(0.055, 0.065, 0.012, warmTimber, 0.12, 0.08, 0.14));

  // Ступенчатая кирпичная дымовая труба печи
  m.add(box(0.17, 0.26, 0.17, darkBrick, ox, 0.52, oz - 0.06));
  m.add(box(0.13, 0.22, 0.13, brickColor, ox, 0.76, oz - 0.06));
  m.add(box(0.17, 0.034, 0.17, stone, ox, 0.88, oz - 0.06));

  // 5. Торговый прилавок с козырьком и свежей выпечкой (спереди)
  const awning = box(0.36, 0.024, 0.2, roofDark, -0.12, 0.36, 0.24);
  awning.rotation.x = 0.22;
  m.add(awning);

  m.add(box(0.32, 0.11, 0.16, oakWood, -0.12, 0.085, 0.29));
  m.add(box(0.34, 0.018, 0.18, darkWood, -0.12, 0.148, 0.29));

  // Круглые караваи и плетёная корзина с буханками на прилавке
  for (const bxPos of [-0.21, -0.13]) {
    m.add(cyl(0.034, 0.038, 0.028, 10, breadGold, bxPos, 0.17, 0.27));
    m.add(cyl(0.026, 0.032, 0.018, 10, breadCrust, bxPos, 0.19, 0.27));
  }
  m.add(cyl(0.044, 0.034, 0.045, 8, warmTimber, -0.02, 0.178, 0.29));
  m.add(cyl(0.036, 0.036, 0.02, 8, breadCrust, -0.02, 0.205, 0.29));
  m.add(box(0.18, 0.026, 0.04, breadCrust, -0.17, 0.17, 0.335));

  // 6. Перевязанные мешки с белой мукой, бочка и поленница дров
  for (const [sx, sz, h, col] of [
    [-0.35, 0.25, 0.115, 0xffffff],
    [-0.34, 0.36, 0.105, wallColor],
  ]) {
    m.add(cyl(0.046, 0.054, h, 8, col, sx, 0.03 + h * 0.5, sz));
    m.add(cyl(0.049, 0.049, 0.012, 8, oakWood, sx, 0.03 + h * 0.72, sz));
  }

  // Бочка с водой у угла прилавка
  m.add(cyl(0.04, 0.038, 0.11, 10, oakWood, 0.1, 0.085, 0.34));
  m.add(cyl(0.043, 0.043, 0.012, 10, iron, 0.1, 0.06, 0.34));
  m.add(cyl(0.043, 0.043, 0.012, 10, iron, 0.1, 0.11, 0.34));

  // Поленница дров для печи (справа спереди)
  m.add(box(0.22, 0.13, 0.14, warmTimber, 0.26, 0.095, 0.31));
  m.add(box(0.24, 0.022, 0.16, darkWood, 0.26, 0.17, 0.31));

  return m;
}

function buildIndustrialBakery() {
  const m = new THREE.Group();
  const brick = 0x991b1b;
  const darkBrick = 0x7f1d1d;
  const stone = 0x64748b;
  const trim = 0xe2e8f0;
  const steel = 0x334155;
  const iron = 0x1e293b;
  const oak = 0x78350f;
  const breadGold = 0xd97706;
  const breadCrust = 0xf59e0b;

  m.add(box(0.88, 0.03, 0.88, 0x94a3b8, 0, 0.015, 0));
  m.add(box(0.68, 0.08, 0.54, stone, -0.08, 0.06, -0.1));

  m.add(box(0.64, 0.44, 0.5, brick, -0.08, 0.31, -0.1));
  for (const dx of [-0.38, -0.08, 0.22]) {
    m.add(box(0.045, 0.46, 0.53, darkBrick, dx, 0.31, -0.1));
  }
  m.add(box(0.68, 0.03, 0.54, trim, -0.08, 0.54, -0.1));

  for (const dx of [-0.23, 0.07]) {
    m.add(box(0.13, 0.14, 0.025, 0xfef08a, dx, 0.41, 0.155, 0xf59e0b));
    m.add(box(0.14, 0.018, 0.036, trim, dx, 0.485, 0.162));
    m.add(box(0.014, 0.145, 0.036, iron, dx, 0.41, 0.162));
  }

  m.add(pitchedRoof(0.72, 0.22, 0.56, steel, -0.08, 0.55, -0.1));
  m.add(box(0.32, 0.06, 0.16, iron, -0.08, 0.77, -0.1));
  m.add(pitchedRoof(0.36, 0.06, 0.18, trim, -0.08, 0.8, -0.1));

  m.add(box(0.2, 0.3, 0.2, darkBrick, 0.32, 0.17, -0.18));
  m.add(cyl(0.052, 0.072, 0.68, 12, brick, 0.32, 0.64, -0.18));
  m.add(cyl(0.072, 0.072, 0.03, 12, trim, 0.32, 0.98, -0.18));

  m.add(box(0.14, 0.21, 0.028, iron, -0.23, 0.205, 0.162));
  const canopy = box(0.46, 0.025, 0.18, steel, -0.14, 0.33, 0.23);
  canopy.rotation.x = 0.16;
  m.add(canopy);

  m.add(box(0.42, 0.07, 0.18, oak, -0.15, 0.065, 0.3));
  for (const [lx, ly] of [
    [-0.25, 0.125],
    [-0.08, 0.125],
    [-0.17, 0.185],
  ]) {
    m.add(box(0.14, 0.045, 0.12, 0x92400e, lx, ly, 0.3));
    m.add(box(0.11, 0.025, 0.09, breadGold, lx, ly + 0.034, 0.3));
    m.add(box(0.09, 0.015, 0.07, breadCrust, lx, ly + 0.05, 0.3));
  }

  m.add(cyl(0.055, 0.062, 0.12, 8, 0xf8fafc, 0.15, 0.09, 0.31));
  m.add(cyl(0.055, 0.062, 0.11, 8, 0xfef3c7, 0.26, 0.085, 0.33));
  m.add(box(0.18, 0.12, 0.14, oak, 0.34, 0.09, 0.18));

  return m;
}

function buildModernBakery() {
  const m = new THREE.Group();
  const asphalt = 0x64748b;
  const concrete = 0xcbd5e1;
  const wallWhite = 0xf8fafc;
  const accentOrange = 0xea580c;
  const steel = 0x334155;
  const breadGold = 0xd97706;
  const breadCrust = 0xf59e0b;

  m.add(box(0.88, 0.03, 0.88, asphalt, 0, 0.015, 0));

  m.add(box(0.62, 0.46, 0.5, wallWhite, -0.1, 0.25, -0.1));
  m.add(box(0.64, 0.045, 0.52, accentOrange, -0.1, 0.46, -0.1));
  m.add(box(0.66, 0.03, 0.54, steel, -0.1, 0.495, -0.1));

  for (const dx of [-0.25, 0.05]) {
    m.add(box(0.18, 0.14, 0.025, 0xfef08a, dx, 0.35, 0.155, 0xf59e0b));
  }
  m.add(box(0.28, 0.07, 0.2, concrete, -0.1, 0.545, -0.12));

  for (const [sx, sz] of [
    [0.31, -0.22],
    [0.31, -0.02],
  ]) {
    m.add(cyl(0.075, 0.075, 0.56, 14, concrete, sx, 0.3, sz));
    m.add(cyl(0.08, 0.08, 0.025, 14, accentOrange, sx, 0.58, sz));
  }

  m.add(box(0.56, 0.07, 0.2, concrete, -0.1, 0.065, 0.27));
  m.add(box(0.58, 0.024, 0.2, accentOrange, -0.1, 0.32, 0.27));

  for (const [lx, ly] of [
    [-0.24, 0.125],
    [-0.08, 0.125],
    [-0.16, 0.185],
    [0.12, 0.125],
  ]) {
    m.add(box(0.13, 0.042, 0.11, 0x0284c7, lx, ly, 0.29));
    m.add(box(0.1, 0.022, 0.08, breadGold, lx, ly + 0.032, 0.29));
    m.add(box(0.08, 0.014, 0.06, breadCrust, lx, ly + 0.048, 0.29));
  }

  return m;
}

export function buildBakery(g) {
  const medieval = buildMedievalBakery();
  const industrial = buildIndustrialBakery();
  const modern = buildModernBakery();
  industrial.visible = false;
  modern.visible = false;

  g.add(medieval, industrial, modern);
  g.userData.eraModels = {
    medieval,
    industrial,
    modern,
  };
  g.userData.eraChimneys = {
    medieval: [{ x: 0.27, y: 0.92, z: -0.12, color: "light" }],
    industrial: [{ x: 0.32, y: 1.02, z: -0.18, color: "light" }],
    modern: Array.of(),
  };
  g.userData.chimneys = g.userData.eraChimneys.medieval;

  return 0.96;
}
