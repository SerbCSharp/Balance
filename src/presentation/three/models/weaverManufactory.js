import * as THREE from "three";
import { box, cyl, pitchedRoof } from "../meshPrimitives.js";

function buildMedievalWeaverManufactory() {
  const m = new THREE.Group();
  const beam = 0x451a03;
  const oak = 0x78350f;
  const plank = 0xb45309;
  const stone = 0x64748b;
  const roof = 0xbe123c;
  const darkRoof = 0x9f1239;

  // 1. Мощёный двор мануфактуры
  m.add(box(0.88, 0.03, 0.88, 0xcbd5e1, 0, 0.015, 0));

  // 2. Каменный цоколь и фахверковый цех
  m.add(box(0.8, 0.09, 0.5, stone, 0, 0.07, -0.12));
  m.add(box(0.76, 0.36, 0.46, 0xfef3c7, 0, 0.295, -0.12));
  for (const ky of [0.28, 0.46]) {
    m.add(box(0.78, 0.03, 0.48, beam, 0, ky, -0.12));
  }
  for (const dx of [-0.37, -0.12, 0.12, 0.37]) {
    for (const dz of [-0.34, 0.1]) {
      m.add(box(0.03, 0.37, 0.03, beam, dx, 0.295, dz));
    }
  }

  m.add(pitchedRoof(0.84, 0.28, 0.54, roof, 0, 0.48, -0.12));
  m.add(box(0.035, 0.035, 0.56, beam, 0, 0.76, -0.12));

  // Центральный световой фонарь для закройщиков
  m.add(box(0.24, 0.12, 0.14, 0xf8fafc, 0, 0.59, 0.05));
  m.add(pitchedRoof(0.28, 0.08, 0.16, darkRoof, 0, 0.65, 0.05));
  m.add(box(0.18, 0.07, 0.02, 0xfef08a, 0, 0.585, 0.124, 0xf59e0b));

  // Дверь и окна с переплётом
  m.add(box(0.13, 0.21, 0.026, oak, -0.24, 0.22, 0.122));
  for (const dx of [0.0, 0.24]) {
    m.add(box(0.12, 0.12, 0.024, 0xfef08a, dx, 0.35, 0.115, 0xf59e0b));
    m.add(box(0.125, 0.014, 0.032, beam, dx, 0.35, 0.121));
    m.add(box(0.014, 0.125, 0.032, beam, dx, 0.35, 0.121));
  }

  // Цеховая вывеска с полотном на кронштейне
  m.add(box(0.12, 0.018, 0.018, 0x334155, -0.36, 0.4, 0.18));
  m.add(box(0.08, 0.09, 0.016, 0x2563eb, -0.36, 0.33, 0.21));

  // 3. Рулоны сукна на поддоне (слева спереди)
  m.add(box(0.24, 0.025, 0.18, plank, -0.27, 0.042, 0.29));
  for (const [rx, ry, color] of [
    [-0.32, 0.085, 0x2563eb],
    [-0.22, 0.085, 0x1d4ed8],
    [-0.27, 0.142, 0x3b82f6],
  ]) {
    const roll = cyl(0.036, 0.036, 0.15, 10, color, rx, ry, 0.29);
    roll.rotation.x = Math.PI / 2;
    m.add(roll);
  }

  // 4. Ткацкий стан во дворе (по центру спереди)
  for (const dx of [-0.08, 0.12]) {
    for (const dz of [0.21, 0.37]) {
      m.add(box(0.022, 0.22, 0.022, beam, dx, 0.14, dz));
    }
  }
  m.add(box(0.22, 0.02, 0.18, oak, 0.02, 0.24, 0.29));
  const clothBeam = cyl(0.022, 0.022, 0.18, 8, plank, 0.02, 0.12, 0.36);
  clothBeam.rotation.z = Math.PI / 2;
  m.add(clothBeam);
  m.add(box(0.15, 0.012, 0.15, 0x60a5fa, 0.02, 0.135, 0.29));

  // 5. Вешало с готовой одеждой (справа спереди)
  for (const dx of [0.21, 0.39]) {
    m.add(box(0.022, 0.26, 0.022, beam, dx, 0.16, 0.29));
  }
  m.add(box(0.21, 0.02, 0.02, oak, 0.3, 0.28, 0.29));

  for (const [gx, color] of [
    [0.25, 0xec4899],
    [0.35, 0x10b981],
  ]) {
    m.add(box(0.075, 0.12, 0.024, color, gx, 0.19, 0.29));
    m.add(box(0.105, 0.038, 0.022, color, gx, 0.23, 0.29));
  }

  return m;
}

function buildModernWeaverManufactory() {
  const m = new THREE.Group();
  const asphalt = 0x64748b;
  const concrete = 0xcbd5e1;
  const wallWhite = 0xf8fafc;
  const accentRose = 0xe11d48;
  const steel = 0x334155;
  const iron = 0x1e293b;
  const copper = 0xd97706;

  // 1. Асфальтовый двор швейно-ткацкой фабрики
  m.add(box(0.88, 0.03, 0.88, asphalt, 0, 0.015, 0));

  // 2. Светлый швейно-раскройный корпус с шедовой кровлей (слева-сзади)
  m.add(box(0.64, 0.4, 0.5, wallWhite, -0.1, 0.22, -0.12));
  m.add(box(0.66, 0.04, 0.52, accentRose, -0.1, 0.41, -0.12));

  for (const rz of [-0.27, -0.12, 0.03]) {
    m.add(pitchedRoof(0.66, 0.12, 0.14, steel, -0.1, 0.43, rz));
  }

  // Ленточные окна цеха и ворота
  for (const dx of [-0.24, 0.05]) {
    m.add(box(0.18, 0.12, 0.025, 0xbae6fd, dx, 0.305, 0.135, 0x38bdf8));
  }
  m.add(box(0.16, 0.19, 0.026, steel, -0.24, 0.125, 0.137));

  // 3. Трансформаторная подстанция и опора ЛЭП (справа-сзади)
  m.add(box(0.18, 0.2, 0.22, steel, 0.33, 0.12, -0.14));
  for (const dz of [-0.19, -0.09]) {
    m.add(cyl(0.014, 0.018, 0.07, 8, copper, 0.33, 0.255, dz));
  }
  m.add(box(0.024, 0.52, 0.024, iron, 0.37, 0.28, -0.32));

  // 4. Рулоны сукна (слева спереди) и паллеты с коробками готовой одежды (справа спереди)
  m.add(box(0.26, 0.025, 0.18, concrete, -0.26, 0.04, 0.31));
  for (const [rx, col] of [
    [-0.31, 0x2563eb],
    [-0.21, 0x1d4ed8],
  ]) {
    const roll = cyl(0.038, 0.038, 0.15, 10, col, rx, 0.09, 0.31);
    roll.rotation.x = Math.PI / 2;
    m.add(roll);
  }

  m.add(box(0.36, 0.025, 0.18, concrete, 0.14, 0.04, 0.31));
  for (const [bx, by, col] of [
    [0.04, 0.09, 0xf8fafc],
    [0.18, 0.09, 0xfda4af],
    [0.11, 0.16, 0xf8fafc],
  ]) {
    m.add(box(0.12, 0.065, 0.13, col, bx, by, 0.31));
  }

  return m;
}

export function buildWeaverManufactory(g) {
  const medieval = buildMedievalWeaverManufactory();
  const modern = buildModernWeaverManufactory();
  modern.visible = false;

  g.add(medieval, modern);
  g.userData.eraModels = {
    medieval,
    industrial: medieval,
    modern,
  };

  return 0.82;
}
