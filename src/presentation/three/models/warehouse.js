import * as THREE from "three";
import { box, cyl, cone, pitchedRoof, windowBox } from "../meshPrimitives.js";

function addLouveredWindow(parent, w, h, x, y, z, frameColor, slatColor) {
  parent.add(box(w + 0.02, h + 0.02, 0.022, frameColor, x, y, z));
  parent.add(box(w, h, 0.026, 0x1e293b, x, y, z + 0.002));
  const slatCount = 3;
  for (let i = 0; i < slatCount; i++) {
    const sy = y - h * 0.28 + i * (h * 0.28);
    parent.add(box(w - 0.014, 0.012, 0.032, slatColor, x, sy, z + 0.004));
  }
}

function buildMedievalWarehouse() {
  const m = new THREE.Group();
  const darkWood = 0x451a03;
  const oakWood = 0x78350f;
  const warmTimber = 0xb45309;
  const plankGold = 0xd97706;
  const lightWall = 0xfef3c7;
  const roofRed = 0xb91c1c;
  const roofDark = 0x991b1b;
  const stone = 0x64748b;
  const lightStone = 0x94a3b8;
  const iron = 0x334155;
  const brass = 0xf59e0b;

  // 1. Мощёный купеческий двор и высокий каменный цоколь с контрфорсами
  m.add(box(0.92, 0.03, 0.92, 0xcbd5e1, 0, 0.015, 0));
  m.add(box(0.66, 0.12, 0.72, lightStone, -0.09, 0.08, -0.04));

  for (const dx of [-0.41, 0.23]) {
    for (const dz of [-0.32, 0.22]) {
      m.add(box(0.05, 0.14, 0.07, stone, dx, 0.09, dz));
    }
  }

  // 2. Главный двухъярусный фахверковый амбар (слева-сзади)
  m.add(box(0.6, 0.23, 0.66, warmTimber, -0.09, 0.255, -0.04));
  // Верхний ярус слегка нависает над первым
  m.add(box(0.63, 0.19, 0.69, lightWall, -0.09, 0.465, -0.04));

  for (const ky of [0.37, 0.56]) {
    m.add(box(0.66, 0.032, 0.72, darkWood, -0.09, ky, -0.04));
  }
  for (const dx of [-0.39, -0.09, 0.21]) {
    for (const dz of [-0.37, 0.29]) {
      m.add(box(0.04, 0.43, 0.04, darkWood, dx, 0.36, dz));
    }
  }

  // Вентиляционные слуховые окна второго яруса со ставнями-жалюзи
  for (const dx of [-0.24, 0.06]) {
    addLouveredWindow(m, 0.1, 0.095, dx, 0.465, 0.305, darkWood, oakWood);
  }
  m.add(pitchedRoof(0.72, 0.34, 0.74, roofRed, -0.09, 0.57, -0.04));
  m.add(box(0.042, 0.042, 0.76, darkWood, -0.09, 0.91, -0.04));

  // Деревянные ветровые доски (причелины) на переднем фронтоне
  for (const [sx, rot] of [
    [-0.27, 0.74],
    [0.09, -0.74],
  ]) {
    const barge = box(0.49, 0.028, 0.032, darkWood, sx, 0.745, 0.33);
    barge.rotation.z = rot;
    m.add(barge);
  }

  // Фронтонный загрузочный люк с рамой, кран-балкой, шкивом и тюком
  m.add(box(0.16, 0.16, 0.028, darkWood, -0.09, 0.7, 0.33));
  m.add(box(0.13, 0.13, 0.032, oakWood, -0.09, 0.7, 0.334));
  m.add(box(0.042, 0.042, 0.24, darkWood, -0.09, 0.85, 0.41));
  const pulley = cyl(0.028, 0.028, 0.024, 10, iron, -0.09, 0.815, 0.49);
  pulley.rotation.z = Math.PI / 2;
  m.add(pulley);
  m.add(box(0.012, 0.15, 0.012, iron, -0.09, 0.73, 0.49));
  m.add(box(0.12, 0.11, 0.12, 0xfde68a, -0.09, 0.62, 0.49));
  m.add(box(0.126, 0.016, 0.126, oakWood, -0.09, 0.62, 0.49));

  // 3. Открытая разгрузочная галерея-навес справа
  m.add(box(0.24, 0.07, 0.56, stone, 0.32, 0.055, -0.08));
  for (const dz of [-0.32, -0.08, 0.16]) {
    m.add(box(0.032, 0.32, 0.032, darkWood, 0.41, 0.24, dz));
  }
  const galleryRoof = box(0.28, 0.028, 0.58, roofDark, 0.33, 0.38, -0.08);
  galleryRoof.rotation.z = -0.26;
  m.add(galleryRoof);

  m.add(box(0.16, 0.07, 0.22, plankGold, 0.32, 0.125, -0.2));
  m.add(box(0.14, 0.09, 0.14, 0xf8fafc, 0.32, 0.135, 0.04));

  // 4. Вращающийся флюгер-анемометр на шпиле амбара
  m.add(cyl(0.014, 0.02, 0.15, 8, darkWood, -0.09, 0.99, -0.26));
  const medRotor = new THREE.Group();
  medRotor.position.set(-0.09, 1.07, -0.26);
  medRotor.add(box(0.16, 0.012, 0.012, brass, 0, 0, 0));
  medRotor.add(box(0.012, 0.012, 0.16, brass, 0, 0, 0));
  for (const [cx, cz] of [
    [-0.08, 0],
    [0.08, 0],
    [0, -0.08],
    [0, 0.08],
  ]) {
    medRotor.add(cyl(0.018, 0.014, 0.022, 8, brass, cx, 0, cz));
  }
  m.add(medRotor);

  // 5. Двустворчатые ворота с коваными петлями, козырёк и крыльцо
  m.add(box(0.28, 0.27, 0.024, oakWood, -0.09, 0.255, 0.315));
  m.add(box(0.02, 0.27, 0.026, darkWood, -0.09, 0.255, 0.322));
  for (const hy of [0.195, 0.315]) {
    m.add(box(0.24, 0.016, 0.028, iron, -0.09, hy, 0.324));
  }
  const canopy = box(0.38, 0.028, 0.16, roofDark, -0.09, 0.42, 0.36);
  canopy.rotation.x = 0.22;
  m.add(canopy);
  m.add(box(0.36, 0.06, 0.1, oakWood, -0.09, 0.055, 0.375));

  // 6. Детализированные бочки с обручами, мешки с перевязкой и ящики с рейками
  for (const [bx, bz, col] of [
    [-0.36, 0.37, oakWood],
    [-0.27, 0.39, warmTimber],
  ]) {
    m.add(cyl(0.048, 0.048, 0.14, 10, col, bx, 0.1, bz));
    m.add(cyl(0.051, 0.051, 0.014, 10, iron, bx, 0.065, bz));
    m.add(cyl(0.051, 0.051, 0.014, 10, iron, bx, 0.135, bz));
  }

  m.add(cyl(0.045, 0.055, 0.12, 8, 0xfef3c7, 0.17, 0.09, 0.37));
  m.add(cyl(0.048, 0.048, 0.014, 8, oakWood, 0.17, 0.125, 0.37));

  m.add(box(0.13, 0.11, 0.13, plankGold, 0.31, 0.085, 0.36));
  m.add(box(0.138, 0.018, 0.138, darkWood, 0.31, 0.135, 0.36));
  m.add(box(0.138, 0.018, 0.138, darkWood, 0.31, 0.04, 0.36));

  return { group: m, rotor: medRotor };
}

function buildIndustrialWarehouse() {
  const m = new THREE.Group();
  const brick = 0x991b1b;
  const darkBrick = 0x7f1d1d;
  const stone = 0x64748b;
  const trim = 0xcbd5e1;
  const steel = 0x334155;
  const iron = 0x1e293b;
  const timber = 0x78350f;
  const brass = 0xd97706;

  m.add(box(0.92, 0.03, 0.92, 0x94a3b8, 0, 0.015, 0));
  m.add(box(0.86, 0.12, 0.74, stone, 0, 0.08, -0.04));
  m.add(box(0.88, 0.025, 0.76, trim, 0, 0.145, -0.04));

  m.add(box(0.62, 0.48, 0.6, brick, -0.1, 0.39, -0.06));
  for (const dx of [-0.4, -0.18, 0.04, 0.2]) {
    m.add(box(0.045, 0.5, 0.64, darkBrick, dx, 0.39, -0.06));
  }
  m.add(box(0.66, 0.03, 0.64, trim, -0.1, 0.64, -0.06));

  for (const dx of [-0.28, 0.08]) {
    m.add(windowBox(0.12, 0.12, dx, 0.5, 0.245, iron));
  }

  m.add(pitchedRoof(0.68, 0.24, 0.66, steel, -0.1, 0.65, -0.06));
  m.add(box(0.32, 0.07, 0.4, iron, -0.1, 0.88, -0.06));
  m.add(box(0.28, 0.038, 0.42, 0xbae6fd, -0.1, 0.87, -0.06, 0x38bdf8));
  m.add(pitchedRoof(0.36, 0.065, 0.44, steel, -0.1, 0.915, -0.06));

  m.add(box(0.22, 0.56, 0.46, darkBrick, 0.31, 0.43, -0.1));
  m.add(box(0.25, 0.03, 0.49, trim, 0.31, 0.72, -0.1));
  const clock = cyl(0.055, 0.055, 0.02, 14, 0xfef08a, 0.31, 0.58, 0.135);
  clock.rotation.x = Math.PI / 2;
  m.add(clock);
  const towerCap = cone(0.16, 0.2, 4, steel, 0.31, 0.83, -0.1);
  towerCap.rotation.y = Math.PI / 4;
  m.add(towerCap);

  m.add(cyl(0.045, 0.055, 0.08, 12, iron, -0.26, 0.99, -0.18));
  const indRotor = new THREE.Group();
  indRotor.position.set(-0.26, 1.05, -0.18);
  indRotor.add(cyl(0.065, 0.065, 0.055, 12, brass, 0, 0, 0));
  indRotor.add(box(0.15, 0.014, 0.024, trim, 0, 0.01, 0));
  indRotor.add(box(0.024, 0.014, 0.15, trim, 0, 0.01, 0));
  m.add(indRotor);

  m.add(box(0.28, 0.31, 0.024, iron, -0.1, 0.31, 0.245));
  m.add(box(0.24, 0.27, 0.02, steel, -0.1, 0.31, 0.26));
  m.add(box(0.04, 0.05, 0.24, brass, -0.1, 0.55, 0.32));
  m.add(box(0.014, 0.14, 0.014, iron, -0.1, 0.47, 0.42));
  m.add(box(0.12, 0.1, 0.12, timber, -0.1, 0.36, 0.42));

  const canopy = box(0.62, 0.025, 0.18, steel, -0.1, 0.48, 0.32);
  canopy.rotation.x = 0.14;
  m.add(canopy);

  m.add(box(0.13, 0.12, 0.13, timber, -0.32, 0.21, 0.3));
  m.add(box(0.11, 0.1, 0.11, brass, -0.32, 0.32, 0.3));
  m.add(cyl(0.045, 0.045, 0.13, 10, iron, 0.24, 0.22, 0.28));
  m.add(cyl(0.045, 0.045, 0.13, 10, 0x1d4ed8, 0.34, 0.22, 0.28));

  return { group: m, rotor: indRotor };
}

function buildModernWarehouse() {
  const m = new THREE.Group();
  const asphalt = 0x475569;
  const concrete = 0xcbd5e1;
  const wallLight = 0xf8fafc;
  const trimBlue = 0x0284c7;
  const brightCyan = 0x38bdf8;
  const steel = 0x334155;
  const iron = 0x1e293b;
  const amber = 0xf59e0b;
  const solarBlue = 0x1e3a8a;

  m.add(box(0.92, 0.03, 0.92, asphalt, 0, 0.015, 0));
  m.add(box(0.86, 0.1, 0.74, concrete, 0, 0.07, -0.03));

  m.add(box(0.6, 0.46, 0.58, wallLight, -0.11, 0.35, -0.07));
  m.add(box(0.62, 0.045, 0.6, trimBlue, -0.11, 0.56, -0.07));
  for (const dx of [-0.4, -0.11, 0.18]) {
    m.add(box(0.03, 0.48, 0.62, steel, dx, 0.35, -0.07));
  }

  m.add(pitchedRoof(0.64, 0.15, 0.64, steel, -0.11, 0.58, -0.07));
  const solar = box(0.24, 0.016, 0.44, solarBlue, -0.24, 0.68, -0.07, 0x2563eb);
  solar.rotation.z = 0.42;
  m.add(solar);

  m.add(box(0.24, 0.52, 0.48, wallLight, 0.31, 0.38, -0.1));
  m.add(box(0.26, 0.04, 0.5, trimBlue, 0.31, 0.62, -0.1));
  m.add(box(0.18, 0.12, 0.024, 0xbae6fd, 0.31, 0.48, 0.145, brightCyan));
  m.add(box(0.18, 0.12, 0.024, 0xbae6fd, 0.31, 0.28, 0.145, brightCyan));

  m.add(cyl(0.065, 0.075, 0.04, 14, steel, 0.31, 0.66, -0.1));
  m.add(cyl(0.055, 0.055, 0.044, 14, iron, 0.31, 0.662, -0.1));
  const modRotor = new THREE.Group();
  modRotor.position.set(0.31, 0.69, -0.1);
  modRotor.add(box(0.1, 0.01, 0.018, brightCyan, 0, 0, 0, trimBlue));
  modRotor.add(box(0.018, 0.01, 0.1, brightCyan, 0, 0, 0, trimBlue));
  m.add(modRotor);

  for (const dx of [-0.25, 0.03]) {
    m.add(box(0.2, 0.28, 0.025, steel, dx, 0.26, 0.225));
    m.add(box(0.22, 0.024, 0.035, amber, dx, 0.41, 0.225));
  }
  m.add(box(0.6, 0.024, 0.16, trimBlue, -0.11, 0.46, 0.3));

  m.add(box(0.16, 0.02, 0.14, 0x78350f, -0.28, 0.13, 0.31));
  m.add(box(0.13, 0.11, 0.11, 0xe2e8f0, -0.28, 0.195, 0.31));
  m.add(box(0.13, 0.09, 0.11, amber, 0.26, 0.185, 0.31));

  return { group: m, rotor: modRotor };
}

function buildFuturisticWarehouse() {
  const m = new THREE.Group();
  const concrete = 0x94a3b8;
  const deckSlab = 0xcbd5e1;
  const wallWhite = 0xf8fafc;
  const steel = 0x334155;
  const darkHull = 0x0f172a;
  const hydroCyan = 0x38bdf8;
  const deepCyan = 0x0284c7;
  const ecoTeal = 0x14b8a6;

  m.add(box(0.92, 0.03, 0.92, concrete, 0, 0.015, 0));
  m.add(box(0.86, 0.016, 0.86, deckSlab, 0, 0.034, 0));

  m.add(box(0.58, 0.48, 0.56, wallWhite, -0.12, 0.28, -0.09));
  m.add(box(0.6, 0.04, 0.58, hydroCyan, -0.12, 0.53, -0.09, deepCyan));
  for (const dx of [-0.39, -0.12, 0.15]) {
    m.add(box(0.028, 0.5, 0.6, steel, dx, 0.28, -0.09));
  }
  for (const dx of [-0.26, 0.02]) {
    m.add(box(0.045, 0.32, 0.024, hydroCyan, dx, 0.29, 0.195, deepCyan));
  }
  m.add(box(0.24, 0.58, 0.46, wallWhite, 0.31, 0.33, -0.12));
  m.add(box(0.26, 0.036, 0.48, ecoTeal, 0.31, 0.63, -0.12, 0x0f766e));
  m.add(box(0.18, 0.16, 0.024, 0xbae6fd, 0.31, 0.46, 0.115, hydroCyan));
  m.add(cyl(0.024, 0.032, 0.08, 12, steel, 0.31, 0.69, -0.12));
  const futRotor = new THREE.Group();
  futRotor.position.set(0.31, 0.75, -0.12);
  futRotor.add(cyl(0.026, 0.026, 0.04, 12, hydroCyan, 0, 0, 0, deepCyan));
  futRotor.add(box(0.18, 0.022, 0.018, wallWhite, 0, 0, 0));
  futRotor.add(box(0.19, 0.01, 0.022, hydroCyan, 0, 0.012, 0, deepCyan));
  m.add(futRotor);
  m.add(box(0.32, 0.24, 0.026, darkHull, -0.12, 0.16, 0.195));
  m.add(box(0.38, 0.026, 0.16, hydroCyan, -0.12, 0.3, 0.25, deepCyan));
  m.add(box(0.68, 0.04, 0.22, steel, 0, 0.06, 0.31));
  for (const [cx, col] of [
    [-0.22, wallWhite],
    [0.0, ecoTeal],
    [0.22, wallWhite],
  ]) {
    m.add(box(0.14, 0.09, 0.15, col, cx, 0.125, 0.31));
    m.add(box(0.146, 0.018, 0.156, hydroCyan, cx, 0.14, 0.31, deepCyan));
  }
  return { group: m, rotor: futRotor };
}
export function buildWarehouse(g) {
  const med = buildMedievalWarehouse();
  const ind = buildIndustrialWarehouse();
  const mod = buildModernWarehouse();
  const fut = buildFuturisticWarehouse();
  ind.group.visible = false;
  mod.group.visible = false;
  fut.group.visible = false;
  const rotor = new THREE.Group();
  rotor.position.set(0, 0, 0);
  rotor.userData.subRotors = Array.of(
    med.rotor,
    ind.rotor,
    mod.rotor,
    fut.rotor,
  );
  g.add(rotor);
  g.userData.rotor = rotor;
  g.userData.rotorAxis = "y";
  g.add(med.group, ind.group, mod.group, fut.group);
  g.userData.eraModels = {
    medieval: med.group,
    industrial: ind.group,
    modern: mod.group,
    futuristic: fut.group,
  };
  return 1.18;
}
