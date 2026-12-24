import * as THREE from "three";
import { box, cyl, pitchedRoof } from "../meshPrimitives.js";

function addSmithyShutterWindow(parent, x, y, z, frameColor, shutterColor) {
  parent.add(box(0.105, 0.105, 0.022, frameColor, x, y, z));
  parent.add(box(0.082, 0.082, 0.026, 0xfef08a, x, y, z + 0.002, 0xf59e0b));
  parent.add(box(0.022, 0.092, 0.024, shutterColor, x - 0.058, y, z + 0.002));
  parent.add(box(0.022, 0.092, 0.024, shutterColor, x + 0.058, y, z + 0.002));
}

function buildMedievalBlacksmith() {
  const m = new THREE.Group();
  const darkWood = 0x451a03;
  const oakWood = 0x78350f;
  const warmTimber = 0x92400e;
  const plankGold = 0xb45309;
  const wallCream = 0xfef3c7;
  const stone = 0x64748b;
  const lightStone = 0x94a3b8;
  const iron = 0x1e293b;
  const steel = 0x334155;
  const brightSteel = 0xcbd5e1;

  // 1. Мощёный булыжником и угольной крошкой кузнечный двор
  m.add(box(0.88, 0.03, 0.88, stone, 0, 0.015, 0));
  m.add(box(0.76, 0.01, 0.72, 0x475569, 0, 0.035, 0.02));

  // 2. Фахверковая мастерская с каменным цоколем (слева-сзади)
  const bx = -0.14;
  const bz = -0.11;

  m.add(box(0.52, 0.09, 0.5, stone, bx, 0.085, bz));
  m.add(box(0.48, 0.33, 0.46, wallCream, bx, 0.295, bz));

  m.add(box(0.5, 0.032, 0.48, darkWood, bx, 0.285, bz));
  m.add(box(0.5, 0.032, 0.48, darkWood, bx, 0.455, bz));
  for (const dx of [-0.37, -0.14, 0.09]) {
    for (const dz of [-0.33, 0.11]) {
      m.add(box(0.034, 0.34, 0.034, darkWood, dx, 0.295, dz));
    }
  }

  // Черепично-сланцевая крыша с причелинами и слуховым окошком
  m.add(pitchedRoof(0.58, 0.28, 0.54, 0x475569, bx, 0.47, bz));
  m.add(box(0.036, 0.036, 0.56, darkWood, bx, 0.75, bz));

  for (const [sx, rot] of [
    [-0.145, 0.78],
    [0.145, -0.78],
  ]) {
    const barge = box(0.39, 0.024, 0.028, darkWood, bx + sx, 0.61, bz + 0.262);
    barge.rotation.z = rot;
    m.add(barge);
  }
  m.add(box(0.075, 0.075, 0.022, darkWood, bx, 0.57, bz + 0.262));
  m.add(box(0.052, 0.052, 0.026, oakWood, bx, 0.57, bz + 0.264));

  // Окованная дверь, окно со ставнями и кованая вывеска кузнеца
  m.add(box(0.13, 0.22, 0.028, oakWood, -0.24, 0.23, 0.125));
  for (const hy of [0.18, 0.28]) {
    m.add(box(0.11, 0.016, 0.032, iron, -0.24, hy, 0.127));
  }
  addSmithyShutterWindow(m, -0.02, 0.35, 0.125, darkWood, plankGold);

  // Цеховая вывеска с молотом и подковой на кованом кронштейне
  m.add(box(0.12, 0.016, 0.016, iron, -0.37, 0.42, 0.18));
  m.add(box(0.075, 0.085, 0.014, 0xf59e0b, -0.37, 0.35, 0.21));

  // 3. Каменный кузнечный горн с пылающим устьем и высокой трубой (справа-сзади)
  const fx = 0.26;
  const fz = -0.14;
  m.add(box(0.28, 0.36, 0.3, stone, fx, 0.21, fz));
  m.add(box(0.16, 0.13, 0.04, 0xf97316, fx, 0.22, fz + 0.155, 0xef4444));
  m.add(box(0.1, 0.07, 0.046, 0xfef08a, fx, 0.2, fz + 0.16, 0xf59e0b));

  m.add(box(0.22, 0.28, 0.22, lightStone, fx, 0.53, fz));
  m.add(box(0.16, 0.24, 0.16, stone, fx, 0.77, fz));
  m.add(box(0.2, 0.038, 0.2, 0x991b1b, fx, 0.9, fz));

  // 4. Козырёк-навес над устьем горна (не перекрывает наковальню спереди!)
  for (const dx of [0.12, 0.39]) {
    m.add(box(0.032, 0.34, 0.032, darkWood, dx, 0.2, 0.18));
  }
  const awning = box(0.34, 0.024, 0.22, oakWood, 0.255, 0.37, 0.1);
  awning.rotation.x = 0.18;
  m.add(awning);

  // Дубовый стул-колода и рогатая наковальня на открытом воздухе перед навесом (z = 0.30)
  m.add(cyl(0.075, 0.085, 0.13, 10, oakWood, 0.25, 0.095, 0.3));
  m.add(box(0.14, 0.055, 0.068, steel, 0.25, 0.185, 0.3));
  m.add(box(0.065, 0.036, 0.038, iron, 0.34, 0.195, 0.3));
  m.add(box(0.07, 0.018, 0.03, 0xf97316, 0.25, 0.22, 0.3, 0xef4444));

  // Дубовая кадка закалки с водой и железными обручами
  m.add(cyl(0.07, 0.064, 0.15, 10, warmTimber, 0.06, 0.105, 0.28));
  m.add(cyl(0.073, 0.073, 0.014, 10, iron, 0.06, 0.075, 0.28));
  m.add(cyl(0.073, 0.073, 0.014, 10, iron, 0.06, 0.135, 0.28));
  m.add(cyl(0.06, 0.06, 0.01, 10, 0x0ea5e9, 0.06, 0.182, 0.28));

  // 5. Живая анимация: вращающийся точильный круг на станине с корытом (слева спереди)
  const grindX = -0.31;
  const grindZ = 0.3;
  m.add(box(0.13, 0.1, 0.09, oakWood, grindX, 0.08, grindZ));
  m.add(box(0.11, 0.02, 0.07, 0x0ea5e9, grindX, 0.132, grindZ));

  const medRotor = new THREE.Group();
  medRotor.position.set(grindX, 0.175, grindZ);
  const stoneDisc = cyl(0.078, 0.078, 0.028, 16, brightSteel, 0, 0, 0);
  stoneDisc.rotation.z = Math.PI / 2;
  medRotor.add(stoneDisc);
  const hubAxle = cyl(0.014, 0.014, 0.15, 8, iron, 0, 0, 0);
  hubAxle.rotation.z = Math.PI / 2;
  medRotor.add(hubAxle);
  medRotor.add(box(0.03, 0.045, 0.014, iron, 0.082, 0.018, 0));
  medRotor.add(box(0.036, 0.014, 0.014, warmTimber, 0.098, 0.038, 0));
  m.add(medRotor);

  // 6. Стойка с откованными инструментами и заготовками полосового железа (по центру спереди)
  m.add(box(0.18, 0.16, 0.028, darkWood, -0.12, 0.11, 0.34));
  for (const ox of [-0.17, -0.12, -0.07]) {
    m.add(box(0.018, 0.2, 0.014, brightSteel, ox, 0.14, 0.36));
  }

  return { group: m, rotor: medRotor };
}

function buildIndustrialBlacksmith() {
  const m = new THREE.Group();
  const brick = 0x991b1b;
  const darkBrick = 0x7f1d1d;
  const iron = 0x1e293b;
  const steel = 0x475569;
  const brightSteel = 0x94a3b8;

  m.add(box(0.88, 0.03, 0.88, 0x475569, 0, 0.015, 0));

  m.add(box(0.62, 0.4, 0.52, brick, -0.11, 0.22, -0.12));
  for (const dx of [-0.4, -0.11, 0.18]) {
    m.add(box(0.045, 0.42, 0.55, darkBrick, dx, 0.22, -0.12));
  }
  m.add(pitchedRoof(0.68, 0.24, 0.58, steel, -0.11, 0.42, -0.12));
  m.add(box(0.035, 0.035, 0.6, iron, -0.11, 0.66, -0.12));

  m.add(box(0.18, 0.24, 0.028, iron, -0.24, 0.15, 0.145));
  m.add(box(0.11, 0.1, 0.032, 0xf97316, -0.24, 0.13, 0.148, 0xef4444));
  m.add(box(0.14, 0.13, 0.028, 0xfef08a, 0.03, 0.27, 0.145, 0xf59e0b));

  m.add(box(0.22, 0.28, 0.22, darkBrick, 0.31, 0.16, -0.18));
  m.add(cyl(0.055, 0.075, 0.66, 12, brick, 0.31, 0.62, -0.18));
  m.add(cyl(0.075, 0.075, 0.03, 12, iron, 0.31, 0.95, -0.18));

  m.add(box(0.26, 0.06, 0.22, iron, 0.24, 0.05, 0.25));
  m.add(box(0.08, 0.28, 0.1, steel, 0.28, 0.2, 0.25));
  m.add(box(0.14, 0.06, 0.08, iron, 0.21, 0.31, 0.25));
  m.add(box(0.09, 0.07, 0.08, brightSteel, 0.19, 0.11, 0.25));

  m.add(box(0.24, 0.09, 0.18, steel, -0.26, 0.065, 0.3));
  m.add(box(0.2, 0.06, 0.14, 0x18181b, -0.26, 0.12, 0.3));

  m.add(box(0.22, 0.03, 0.16, 0x78350f, -0.01, 0.04, 0.32));
  m.add(box(0.18, 0.06, 0.12, brightSteel, -0.01, 0.085, 0.32));
  m.add(box(0.14, 0.05, 0.1, 0xcbd5e1, -0.01, 0.135, 0.32));
  return m;
}

function buildModernBlacksmith() {
  const m = new THREE.Group();
  const concrete = 0x64748b;
  const wallLight = 0xf1f5f9;
  const accentBlue = 0x1d4ed8;
  const steel = 0x334155;
  const iron = 0x1e293b;
  const brightSteel = 0xcbd5e1;
  m.add(box(0.88, 0.03, 0.88, concrete, 0, 0.015, 0));
  m.add(box(0.62, 0.42, 0.52, wallLight, -0.11, 0.23, -0.12));
  m.add(box(0.64, 0.04, 0.54, accentBlue, -0.11, 0.425, -0.12));
  m.add(pitchedRoof(0.68, 0.16, 0.58, steel, -0.11, 0.445, -0.12));
  for (const dx of [-0.25, 0.04]) {
    m.add(box(0.18, 0.14, 0.025, 0xbae6fd, dx, 0.3, 0.145, 0x38bdf8));
  }
  m.add(box(0.18, 0.22, 0.025, steel, -0.25, 0.14, 0.145));
  m.add(box(0.2, 0.24, 0.22, steel, 0.31, 0.14, -0.16));
  for (const dz of [-0.21, -0.11]) {
    m.add(cyl(0.016, 0.02, 0.08, 8, 0xd97706, 0.31, 0.3, dz));
  }
  m.add(box(0.028, 0.56, 0.028, iron, 0.34, 0.3, -0.32));
  m.add(box(0.16, 0.02, 0.02, iron, 0.34, 0.56, -0.32));
  m.add(box(0.24, 0.05, 0.2, iron, 0.24, 0.045, 0.25));
  m.add(box(0.1, 0.3, 0.12, accentBlue, 0.26, 0.2, 0.25));
  m.add(box(0.14, 0.05, 0.1, brightSteel, 0.22, 0.12, 0.25));
  m.add(box(0.28, 0.025, 0.18, 0x78350f, -0.18, 0.04, 0.31));
  m.add(box(0.11, 0.08, 0.14, brightSteel, -0.25, 0.09, 0.31));
  m.add(box(0.11, 0.08, 0.14, 0x0284c7, -0.11, 0.09, 0.31));
  return m;
}

export function buildBlacksmith(g) {
  const med = buildMedievalBlacksmith();
  const industrial = buildIndustrialBlacksmith();
  const modern = buildModernBlacksmith();
  industrial.visible = false;
  modern.visible = false;

  g.add(med.group, industrial, modern);
  g.userData.rotor = med.rotor;
  g.userData.rotorAxis = "x";
  g.userData.eraModels = {
    medieval: med.group,
    industrial,
    modern,
  };
  g.userData.eraChimneys = {
    medieval: [{ x: 0.26, y: 0.93, z: -0.14, color: "dark" }],
    industrial: [{ x: 0.31, y: 0.99, z: -0.18, color: "dark" }],
    modern: Array.of(),
  };
  g.userData.chimneys = g.userData.eraChimneys.medieval;
  g.userData.sparks = [{ x: 0.25, y: 0.225, z: 0.3, scale: 0.18 }];
  return 0.96;
}
