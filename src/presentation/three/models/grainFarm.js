import * as THREE from "three";
import { box, cyl, cone, pitchedRoof } from "../meshPrimitives.js";

function buildMedievalGrainFarm() {
  const m = new THREE.Group();
  const darkWood = 0x451a03;
  const oakWood = 0x78350f;
  const soilDark = 0x713f12;
  const soilFurrow = 0x854d0e;
  const wheatGold = 0xfacc15;
  const wheatRipe = 0xeab308;
  const sackCream = 0xfef3c7;

  m.add(box(0.88, 0.03, 0.88, soilDark, 0, 0.015, 0));

  for (const dx of [-0.38, -0.14]) {
    for (const dz of [-0.38, -0.16]) {
      m.add(box(0.03, 0.28, 0.03, darkWood, dx, 0.16, dz));
    }
  }
  m.add(pitchedRoof(0.32, 0.12, 0.28, oakWood, -0.26, 0.3, -0.27));

  m.add(cyl(0.05, 0.055, 0.11, 8, sackCream, -0.31, 0.08, -0.24));
  m.add(cyl(0.05, 0.055, 0.1, 8, 0xfde68a, -0.21, 0.075, -0.26));
  m.add(box(0.14, 0.08, 0.1, wheatRipe, -0.26, 0.065, -0.34));

  for (let z = -0.32; z <= 0.06; z += 0.12) {
    m.add(box(0.42, 0.02, 0.08, soilFurrow, 0.16, 0.035, z));
    m.add(box(0.4, 0.13, 0.065, wheatGold, 0.16, 0.1, z));
  }

  for (let z = 0.18; z <= 0.33; z += 0.13) {
    m.add(box(0.74, 0.02, 0.08, soilFurrow, -0.02, 0.035, z));
    m.add(box(0.72, 0.13, 0.065, wheatRipe, -0.02, 0.1, z));
  }

  const sheaves = [
    { x: -0.28, z: 0.02 },
    { x: -0.15, z: 0.04 },
  ];
  for (const s of sheaves) {
    m.add(cyl(0.035, 0.065, 0.16, 8, wheatGold, s.x, 0.1, s.z));
    m.add(cyl(0.042, 0.042, 0.02, 8, oakWood, s.x, 0.11, s.z));
  }

  m.add(box(0.03, 0.34, 0.03, darkWood, 0.3, 0.19, 0.25));
  m.add(box(0.24, 0.045, 0.045, 0x2563eb, 0.3, 0.25, 0.25));
  m.add(box(0.08, 0.11, 0.055, 0x1d4ed8, 0.3, 0.22, 0.25));
  m.add(box(0.075, 0.075, 0.075, 0xfde047, 0.3, 0.33, 0.25));
  m.add(cyl(0.11, 0.11, 0.015, 10, wheatGold, 0.3, 0.37, 0.25));
  m.add(cone(0.065, 0.06, 10, wheatRipe, 0.3, 0.4, 0.25));

  const posts = [
    [-0.41, -0.41],
    [0.0, -0.41],
    [0.41, -0.41],
    [-0.41, 0.0],
    [-0.41, 0.41],
    [0.41, 0.0],
    [0.41, 0.41],
  ];
  for (const [px, pz] of posts) {
    m.add(box(0.028, 0.12, 0.028, darkWood, px, 0.08, pz));
  }
  for (const ry of [0.06, 0.105]) {
    m.add(box(0.84, 0.016, 0.016, oakWood, 0, ry, -0.41));
    m.add(box(0.016, 0.016, 0.84, oakWood, -0.41, ry, 0));
    m.add(box(0.016, 0.016, 0.84, oakWood, 0.41, ry, 0));
  }

  return m;
}

function buildIndustrialGrainFarm() {
  const m = new THREE.Group();
  const soilDark = 0x713f12;
  const soilFurrow = 0x854d0e;
  const wheatGold = 0xfacc15;
  const wheatRipe = 0xeab308;
  const steel = 0x64748b;
  const iron = 0x1e293b;
  const brick = 0x991b1b;
  const timber = 0x78350f;

  m.add(box(0.88, 0.03, 0.88, soilDark, 0, 0.015, 0));

  m.add(cyl(0.11, 0.11, 0.48, 14, steel, -0.28, 0.27, -0.26));
  m.add(cone(0.125, 0.12, 14, 0x334155, -0.28, 0.57, -0.26));
  for (const hy of [0.18, 0.34, 0.48]) {
    m.add(cyl(0.114, 0.114, 0.016, 14, iron, -0.28, hy, -0.26));
  }

  m.add(box(0.22, 0.2, 0.22, brick, -0.1, 0.13, -0.27));
  m.add(pitchedRoof(0.26, 0.09, 0.26, 0x334155, -0.1, 0.23, -0.27));

  for (let z = -0.32; z <= 0.06; z += 0.12) {
    m.add(box(0.38, 0.02, 0.08, soilFurrow, 0.2, 0.035, z));
    m.add(box(0.36, 0.14, 0.065, wheatGold, 0.2, 0.105, z));
  }

  for (let z = 0.18; z <= 0.33; z += 0.13) {
    m.add(box(0.74, 0.02, 0.08, soilFurrow, -0.02, 0.035, z));
    m.add(box(0.72, 0.14, 0.065, wheatRipe, -0.02, 0.105, z));
  }

  m.add(box(0.18, 0.07, 0.14, 0xdc2626, -0.24, 0.09, 0.02));
  m.add(box(0.12, 0.06, 0.1, timber, -0.24, 0.14, 0.02));
  for (const dz of [-0.05, 0.09]) {
    const wheel = cyl(0.055, 0.055, 0.02, 10, iron, -0.24, 0.075, dz);
    wheel.rotation.x = Math.PI / 2;
    m.add(wheel);
  }
  const reel = cyl(0.04, 0.04, 0.16, 8, 0xd97706, -0.12, 0.09, 0.02);
  reel.rotation.x = Math.PI / 2;
  m.add(reel);

  m.add(box(0.18, 0.02, 0.12, timber, -0.09, 0.04, -0.1));
  m.add(cyl(0.04, 0.045, 0.09, 8, 0xfef3c7, -0.13, 0.09, -0.1));
  m.add(cyl(0.04, 0.045, 0.09, 8, 0xf8fafc, -0.05, 0.09, -0.1));

  const posts = [
    [-0.41, -0.41],
    [0.0, -0.41],
    [0.41, -0.41],
    [-0.41, 0.0],
    [-0.41, 0.41],
    [0.41, 0.0],
    [0.41, 0.41],
  ];
  for (const [px, pz] of posts) {
    m.add(box(0.024, 0.12, 0.024, iron, px, 0.08, pz));
  }
  for (const ry of [0.06, 0.105]) {
    m.add(box(0.84, 0.014, 0.014, steel, 0, ry, -0.41));
    m.add(box(0.014, 0.014, 0.84, steel, -0.41, ry, 0));
    m.add(box(0.014, 0.014, 0.84, steel, 0.41, ry, 0));
  }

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

  // 1. Вспаханная земля
  m.add(box(0.88, 0.03, 0.88, soilDark, 0, 0.015, 0));

  // 2. Два современных оцинкованных зерновых силоса и загрузочный элеватор
  for (const [sx, h] of [
    [-0.31, 0.52],
    [-0.14, 0.46],
  ]) {
    m.add(cyl(0.075, 0.075, h, 14, zinc, sx, h / 2 + 0.03, -0.28));
    m.add(cone(0.088, 0.1, 14, 0x0284c7, sx, h + 0.08, -0.28));
  }

  // Бетонно-панельный склад-зернохранилище рядом с силосами
  m.add(box(0.24, 0.2, 0.2, wallWhite, -0.22, 0.13, -0.11));
  m.add(pitchedRoof(0.27, 0.08, 0.23, 0x0284c7, -0.22, 0.23, -0.11));

  // 3. Ровные полосы высокоурожайной пшеницы
  for (let z = -0.32; z <= 0.06; z += 0.12) {
    m.add(box(0.4, 0.02, 0.08, soilFurrow, 0.19, 0.035, z));
    m.add(box(0.38, 0.14, 0.065, wheatGold, 0.19, 0.105, z));
  }

  for (let z = 0.18; z <= 0.33; z += 0.13) {
    m.add(box(0.74, 0.02, 0.08, soilFurrow, -0.02, 0.035, z));
    m.add(box(0.72, 0.14, 0.065, wheatRipe, -0.02, 0.105, z));
  }

  // 4. Колёсный трактор XX века с прицепной сеялкой/жаткой (слева по центру)
  // Капот и рама трактора
  m.add(box(0.14, 0.065, 0.09, tractorGreen, -0.22, 0.09, 0.05));
  m.add(cyl(0.01, 0.012, 0.08, 6, iron, -0.18, 0.15, 0.05));
  // Остеклённая кабина трактора
  m.add(box(0.09, 0.1, 0.095, 0xbae6fd, -0.28, 0.125, 0.05, 0x38bdf8));
  m.add(box(0.1, 0.016, 0.105, wallWhite, -0.28, 0.18, 0.05));

  // Крупные задние и меньшие передние колёса трактора
  for (const dz of [-0.005, 0.105]) {
    const rearWheel = cyl(0.048, 0.048, 0.026, 12, iron, -0.28, 0.075, dz);
    rearWheel.rotation.x = Math.PI / 2;
    m.add(rearWheel);

    const frontWheel = cyl(0.032, 0.032, 0.02, 10, iron, -0.17, 0.06, dz);
    frontWheel.rotation.x = Math.PI / 2;
    m.add(frontWheel);
  }

  // 5. Аккуратный металлический забор по периметру
  const posts = [
    [-0.41, -0.41],
    [0.0, -0.41],
    [0.41, -0.41],
    [-0.41, 0.0],
    [-0.41, 0.41],
    [0.41, 0.0],
    [0.41, 0.41],
  ];
  for (const [px, pz] of posts) {
    m.add(box(0.024, 0.12, 0.024, steel, px, 0.08, pz));
  }
  for (const ry of [0.06, 0.105]) {
    m.add(box(0.84, 0.014, 0.014, zinc, 0, ry, -0.41));
    m.add(box(0.014, 0.014, 0.84, zinc, -0.41, ry, 0));
    m.add(box(0.014, 0.014, 0.84, zinc, 0.41, ry, 0));
  }

  return m;
}

export function buildGrainFarm(g) {
  const medieval = buildMedievalGrainFarm();
  const industrial = buildIndustrialGrainFarm();
  const modern = buildModernGrainFarm();
  industrial.visible = false;
  modern.visible = false;

  g.add(medieval, industrial, modern);
  g.userData.modernAfterTech = "petrochemistry";
  g.userData.eraModels = {
    medieval,
    industrial,
    modern,
  };

  return 0.65;
}
