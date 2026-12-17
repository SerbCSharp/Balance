import * as THREE from "three";
import { box, cyl, pitchedRoof } from "../meshPrimitives.js";

function buildMedievalPrintingPress() {
  const m = new THREE.Group();
  const beam = 0x451a03;
  const oak = 0x78350f;
  const plank = 0xb45309;
  const stone = 0x64748b;
  const roof = 0x7c2d12;

  // 1. Мощёный двор типографии
  m.add(box(0.88, 0.03, 0.88, 0xcbd5e1, 0, 0.015, 0));

  // 2. Печатный дом (цоколь + фахверк + черепица)
  m.add(box(0.76, 0.09, 0.54, stone, 0, 0.07, -0.1));
  m.add(box(0.72, 0.36, 0.5, 0xfef3c7, 0, 0.295, -0.1));
  for (const ky of [0.28, 0.46]) {
    m.add(box(0.74, 0.032, 0.52, beam, 0, ky, -0.1));
  }
  for (const dx of [-0.35, -0.12, 0.12, 0.35]) {
    for (const dz of [-0.34, 0.14]) {
      m.add(box(0.032, 0.37, 0.032, beam, dx, 0.295, dz));
    }
  }

  m.add(pitchedRoof(0.82, 0.32, 0.58, roof, 0, 0.48, -0.1));
  m.add(box(0.035, 0.035, 0.6, beam, 0, 0.8, -0.1));

  // Слуховое окно для подъёма кип бумаги
  m.add(box(0.14, 0.13, 0.14, 0xf8fafc, -0.16, 0.6, 0.08));
  m.add(pitchedRoof(0.18, 0.08, 0.16, 0x9a3412, -0.16, 0.665, 0.08));
  m.add(box(0.075, 0.075, 0.02, 0x334155, -0.16, 0.59, 0.155));

  // Дверь и светящиеся окна мастерской
  m.add(box(0.13, 0.22, 0.028, oak, -0.23, 0.225, 0.162));
  for (const dx of [0.0, 0.23]) {
    m.add(box(0.11, 0.12, 0.025, 0xfef08a, dx, 0.35, 0.155, 0xf59e0b));
    m.add(box(0.115, 0.014, 0.03, beam, dx, 0.35, 0.155));
  }

  // Цеховая вывеска печатника на кронштейне
  m.add(box(0.14, 0.02, 0.02, 0x334155, -0.35, 0.4, 0.22));
  m.add(box(0.09, 0.09, 0.016, 0xf59e0b, -0.35, 0.33, 0.26));

  // 3. Винтовой печатный пресс во дворе (справа спереди)
  m.add(box(0.24, 0.04, 0.2, beam, 0.22, 0.05, 0.29));
  for (const dx of [0.13, 0.31]) {
    m.add(box(0.032, 0.28, 0.036, oak, dx, 0.19, 0.29));
  }
  m.add(box(0.22, 0.038, 0.05, beam, 0.22, 0.31, 0.29));
  m.add(box(0.2, 0.03, 0.24, plank, 0.22, 0.14, 0.3));
  m.add(box(0.13, 0.01, 0.12, 0xffffff, 0.22, 0.16, 0.31));
  m.add(box(0.14, 0.022, 0.12, 0x334155, 0.22, 0.21, 0.29));
  m.add(cyl(0.018, 0.018, 0.14, 8, 0x475569, 0.22, 0.28, 0.29));
  const lever = box(0.22, 0.018, 0.018, oak, 0.14, 0.25, 0.34);
  lever.rotation.y = 0.45;
  m.add(lever);

  // 4. Прилавок переплётчика с книгами и наборная касса (слева спереди)
  m.add(box(0.36, 0.11, 0.18, oak, -0.15, 0.085, 0.3));
  m.add(box(0.38, 0.02, 0.2, plank, -0.15, 0.148, 0.3));
  m.add(box(0.095, 0.045, 0.12, 0xdc2626, -0.26, 0.18, 0.3));
  m.add(box(0.095, 0.06, 0.12, 0x2563eb, -0.15, 0.188, 0.3));
  m.add(box(0.095, 0.035, 0.12, 0x166534, -0.04, 0.175, 0.3));

  const typeCase = box(0.16, 0.025, 0.12, 0x94a3b8, -0.15, 0.175, 0.22);
  typeCase.rotation.x = 0.4;
  m.add(typeCase);

  return m;
}

function buildModernPrintingPress() {
  const m = new THREE.Group();
  const asphalt = 0x64748b;
  const concrete = 0xcbd5e1;
  const wallWhite = 0xf8fafc;
  const accentIndigo = 0x4338ca;
  const steel = 0x334155;
  const iron = 0x1e293b;
  const copper = 0xd97706;

  // 1. Асфальтовый двор полиграфического комбината
  m.add(box(0.88, 0.03, 0.88, asphalt, 0, 0.015, 0));

  // 2. Офсетно-ротационный печатный корпус (слева-сзади)
  m.add(box(0.64, 0.42, 0.5, wallWhite, -0.1, 0.23, -0.12));
  m.add(box(0.66, 0.045, 0.52, accentIndigo, -0.1, 0.42, -0.12));
  m.add(pitchedRoof(0.68, 0.14, 0.54, steel, -0.1, 0.445, -0.12));

  // Ленточное остекление печатного цеха и роллетные ворота
  for (const dx of [-0.24, 0.05]) {
    m.add(box(0.18, 0.12, 0.025, 0xbae6fd, dx, 0.305, 0.135, 0x38bdf8));
  }
  m.add(box(0.18, 0.19, 0.026, steel, -0.24, 0.125, 0.137));

  // 3. Трансформаторная подстанция и опора ЛЭП (справа-сзади)
  m.add(box(0.18, 0.2, 0.22, steel, 0.33, 0.12, -0.14));
  for (const dz of [-0.19, -0.09]) {
    m.add(cyl(0.014, 0.018, 0.07, 8, copper, 0.33, 0.255, dz));
  }
  m.add(box(0.024, 0.52, 0.024, iron, 0.37, 0.28, -0.32));

  // 4. Рулоны офсетной бумаги на поддоне (слева спереди)
  m.add(box(0.32, 0.025, 0.18, concrete, -0.23, 0.04, 0.31));
  for (const rx of [-0.3, -0.16]) {
    m.add(cyl(0.055, 0.055, 0.13, 14, 0xffffff, rx, 0.115, 0.31));
    m.add(cyl(0.018, 0.018, 0.136, 10, iron, rx, 0.115, 0.31));
  }

  // 5. Паллеты с пачками отпечатанных книг (справа спереди)
  m.add(box(0.34, 0.025, 0.18, concrete, 0.16, 0.04, 0.31));
  for (const [bx, by, col] of [
    [0.07, 0.09, 0xdc2626],
    [0.21, 0.09, 0x2563eb],
    [0.14, 0.16, 0xf8fafc],
  ]) {
    m.add(box(0.12, 0.065, 0.13, col, bx, by, 0.31));
  }

  return m;
}

export function buildPrintingPress(g) {
  const medieval = buildMedievalPrintingPress();
  const modern = buildModernPrintingPress();
  modern.visible = false;

  g.add(medieval, modern);
  g.userData.eraModels = {
    medieval,
    industrial: medieval,
    modern,
  };

  return 0.88;
}