import * as THREE from "three";
import { box, cyl, pitchedRoof } from "../meshPrimitives.js";

function buildMedievalFullingMill(g) {
  const m = new THREE.Group();
  const beam = 0x451a03;
  const oak = 0x78350f;
  const plank = 0xb45309;
  const stone = 0x64748b;
  const darkStone = 0x475569;
  const roof = 0x0369a1;

  // 1. Двор и приводной жёлоб с каменной стенкой (справа)
  m.add(box(0.56, 0.03, 0.88, 0x94a3b8, -0.16, 0.015, 0));
  m.add(box(0.32, 0.022, 0.88, 0x0369a1, 0.28, 0.011, 0));
  m.add(box(0.22, 0.014, 0.24, 0xe0f2fe, 0.28, 0.025, 0.08));
  m.add(box(0.04, 0.075, 0.88, darkStone, 0.12, 0.038, 0));

  // 2. Каменный цоколь и фахверковая сукновальня
  m.add(box(0.5, 0.11, 0.5, stone, -0.14, 0.07, -0.12));
  m.add(box(0.46, 0.3, 0.46, 0xf8fafc, -0.14, 0.275, -0.12));
  for (const ky of [0.27, 0.42]) {
    m.add(box(0.49, 0.03, 0.49, beam, -0.14, ky, -0.12));
  }
  for (const dx of [-0.36, -0.14, 0.08]) {
    for (const dz of [-0.34, 0.1]) {
      m.add(box(0.03, 0.31, 0.03, beam, dx, 0.275, dz));
    }
  }

  m.add(pitchedRoof(0.54, 0.28, 0.54, roof, -0.14, 0.43, -0.12));
  m.add(box(0.032, 0.032, 0.56, beam, -0.14, 0.71, -0.12));
  m.add(box(0.12, 0.2, 0.025, oak, -0.24, 0.16, 0.115));
  m.add(box(0.095, 0.095, 0.025, 0xfef08a, -0.02, 0.33, 0.115, 0xf59e0b));

  // 3. Чан для замочки и валяния шерсти (по центру)
  m.add(cyl(0.095, 0.085, 0.14, 12, oak, 0.01, 0.095, 0.22));
  m.add(cyl(0.098, 0.098, 0.016, 12, 0x334155, 0.01, 0.065, 0.22));
  m.add(cyl(0.082, 0.082, 0.01, 12, 0x38bdf8, 0.01, 0.168, 0.22));

  // 4. Ширильные рамы с растянутым сукном (слева спереди)
  for (const [fx, fz, cloth] of [
    [-0.27, 0.26, 0x2563eb],
    [-0.22, 0.37, 0x1d4ed8],
  ]) {
    m.add(box(0.024, 0.25, 0.024, beam, fx - 0.12, 0.15, fz));
    m.add(box(0.024, 0.25, 0.024, beam, fx + 0.12, 0.15, fz));
    m.add(box(0.27, 0.022, 0.026, oak, fx, 0.27, fz));
    m.add(box(0.27, 0.022, 0.026, oak, fx, 0.08, fz));
    m.add(box(0.21, 0.16, 0.014, cloth, fx, 0.175, fz));
  }

  // 5. Вал и водяное колесо сукновальных молотов (крутится по X)
  const axle = cyl(0.036, 0.036, 0.28, 8, beam, 0.19, 0.21, -0.06);
  axle.rotation.z = Math.PI / 2;
  m.add(axle);

  const rotor = new THREE.Group();
  rotor.position.set(0.28, 0.21, -0.06);
  for (let i = 0; i < 8; i++) {
    const spoke = new THREE.Group();
    spoke.rotation.x = (i * Math.PI) / 4;
    spoke.add(box(0.032, 0.44, 0.022, oak, 0, 0, 0));
    spoke.add(box(0.13, 0.022, 0.065, plank, 0, 0.22, 0));
    rotor.add(spoke);
  }
  for (const ox of [-0.05, 0.05]) {
    const rim = cyl(0.22, 0.22, 0.02, 16, beam, ox, 0, 0);
    rim.rotation.z = Math.PI / 2;
    rotor.add(rim);
  }

  m.add(rotor);
  g.userData.rotor = rotor;
  g.userData.rotorAxis = "x";

  return m;
}

function buildModernFullingMill() {
  const m = new THREE.Group();
  const asphalt = 0x64748b;
  const concrete = 0xcbd5e1;
  const wallWhite = 0xf8fafc;
  const clothBlue = 0x1d4ed8;
  const steel = 0x334155;
  const iron = 0x1e293b;
  const copper = 0xd97706;

  // 1. Асфальтовый двор суконной фабрики
  m.add(box(0.88, 0.03, 0.88, asphalt, 0, 0.015, 0));

  // 2. Светлый цех валки и отделки тканей с шедовой кровлей (слева-сзади)
  m.add(box(0.62, 0.4, 0.5, wallWhite, -0.11, 0.22, -0.12));
  m.add(box(0.64, 0.04, 0.52, clothBlue, -0.11, 0.41, -0.12));

  for (const rz of [-0.27, -0.12, 0.03]) {
    m.add(pitchedRoof(0.64, 0.12, 0.14, steel, -0.11, 0.43, rz));
  }

  // Широкие цеховые окна и ворота (разнесены по высоте, без перекрытия)
  for (const dx of [-0.25, 0.03]) {
    m.add(box(0.18, 0.12, 0.025, 0xbae6fd, dx, 0.305, 0.135, 0x38bdf8));
  }
  m.add(box(0.16, 0.19, 0.026, steel, -0.25, 0.125, 0.137));

  // 3. Электроподстанция и бак технологической воды с трубопроводом (справа)
  m.add(cyl(0.095, 0.095, 0.38, 14, concrete, 0.32, 0.21, -0.18));
  m.add(cyl(0.1, 0.1, 0.024, 14, clothBlue, 0.32, 0.36, -0.18));

  m.add(box(0.18, 0.18, 0.2, steel, 0.32, 0.11, 0.14));
  for (const dz of [0.09, 0.19]) {
    m.add(cyl(0.014, 0.018, 0.07, 8, copper, 0.32, 0.235, dz));
  }
  m.add(box(0.024, 0.5, 0.024, iron, 0.37, 0.27, 0.32));

  // 4. Паллеты с кипами шерсти и рулонами готового синего сукна (спереди)
  m.add(box(0.24, 0.025, 0.18, 0x78350f, -0.26, 0.04, 0.31));
  m.add(box(0.19, 0.1, 0.14, 0xf8fafc, -0.26, 0.1, 0.31));

  m.add(box(0.32, 0.025, 0.18, concrete, 0.08, 0.04, 0.31));
  for (const [rx, ry, col] of [
    [0.01, 0.085, 0x2563eb],
    [0.15, 0.085, 0x1d4ed8],
    [0.08, 0.145, 0x3b82f6],
  ]) {
    const roll = cyl(0.036, 0.036, 0.15, 10, col, rx, ry, 0.31);
    roll.rotation.x = Math.PI / 2;
    m.add(roll);
  }

  return m;
}

export function buildFullingMill(g) {
  const medieval = buildMedievalFullingMill(g);
  const modern = buildModernFullingMill();
  modern.visible = false;

  g.add(medieval, modern);
  g.userData.eraModels = {
    medieval,
    industrial: medieval,
    modern,
  };

  return 0.78;
}
