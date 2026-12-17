import * as THREE from "three";
import { box, cyl, pitchedRoof } from "../meshPrimitives.js";

function buildMedievalPaperMill(g) {
  const m = new THREE.Group();
  const beam = 0x451a03;
  const oak = 0x78350f;
  const plank = 0xb45309;
  const stone = 0x64748b;
  const darkStone = 0x475569;
  const roof = 0x0d9488;

  // 1. Двор и приводной канал с каменной стенкой (справа)
  m.add(box(0.56, 0.03, 0.88, 0xcbd5e1, -0.16, 0.015, 0));
  m.add(box(0.32, 0.022, 0.88, 0x0369a1, 0.28, 0.011, 0));
  m.add(box(0.22, 0.014, 0.24, 0xe0f2fe, 0.28, 0.025, 0.08));
  m.add(box(0.04, 0.075, 0.88, darkStone, 0.12, 0.038, 0));

  // 2. Каменный нижний ярус и фахверковый сушильный чердак с жалюзи
  m.add(box(0.5, 0.2, 0.5, stone, -0.14, 0.115, -0.12));
  m.add(box(0.48, 0.26, 0.48, 0xf1f5f9, -0.14, 0.345, -0.12));
  for (const ky of [0.22, 0.47]) {
    m.add(box(0.51, 0.032, 0.51, beam, -0.14, ky, -0.12));
  }
  for (const dx of [-0.37, -0.14, 0.09]) {
    for (const dz of [-0.35, 0.11]) {
      m.add(box(0.032, 0.27, 0.032, beam, dx, 0.345, dz));
    }
  }
  for (const dx of [-0.25, -0.02]) {
    m.add(box(0.11, 0.12, 0.02, 0x334155, dx, 0.35, 0.125));
    for (const ly of [0.31, 0.35, 0.39]) {
      m.add(box(0.115, 0.014, 0.026, oak, dx, ly, 0.128));
    }
  }

  m.add(pitchedRoof(0.56, 0.28, 0.56, roof, -0.14, 0.48, -0.12));
  m.add(box(0.032, 0.032, 0.58, beam, -0.14, 0.76, -0.12));
  m.add(box(0.12, 0.18, 0.025, oak, -0.24, 0.12, 0.135));

  // 3. Черпальный чан с белой бумажной массой (по центру спереди)
  m.add(cyl(0.105, 0.095, 0.15, 12, oak, 0.0, 0.1, 0.24));
  m.add(cyl(0.11, 0.11, 0.018, 12, 0x334155, 0.0, 0.07, 0.24));
  m.add(cyl(0.09, 0.09, 0.01, 12, 0xf8fafc, 0.0, 0.178, 0.24));

  // 4. Вешала с просушиваемыми листами и стопки готовой бумаги (слева спереди)
  for (const dx of [-0.36, -0.14]) {
    m.add(box(0.025, 0.26, 0.025, beam, dx, 0.15, 0.28));
  }
  m.add(box(0.25, 0.022, 0.022, oak, -0.25, 0.27, 0.28));
  for (const dx of [-0.3, -0.2]) {
    m.add(box(0.075, 0.14, 0.012, 0xffffff, dx, 0.19, 0.28));
  }

  m.add(box(0.24, 0.025, 0.16, plank, -0.22, 0.04, 0.38));
  m.add(box(0.095, 0.08, 0.12, 0xffffff, -0.27, 0.09, 0.38));
  m.add(box(0.095, 0.065, 0.12, 0xfef3c7, -0.16, 0.082, 0.38));

  // 5. Вал и водяное колесо толчеи тряпья (крутится по X)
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

function buildModernPaperMill() {
  const m = new THREE.Group();
  const asphalt = 0x64748b;
  const concrete = 0xcbd5e1;
  const wallWhite = 0xf8fafc;
  const accentTeal = 0x0d9488;
  const steel = 0x334155;
  const iron = 0x1e293b;
  const copper = 0xd97706;

  // 1. Асфальтовый двор целлюлозно-бумажного комбината
  m.add(box(0.88, 0.03, 0.88, asphalt, 0, 0.015, 0));

  // 2. Длинный бумагоделательный корпус с бирюзовым фризом (слева-сзади)
  m.add(box(0.6, 0.4, 0.5, wallWhite, -0.12, 0.22, -0.12));
  m.add(box(0.62, 0.04, 0.52, accentTeal, -0.12, 0.41, -0.12));
  m.add(pitchedRoof(0.64, 0.14, 0.54, steel, -0.12, 0.43, -0.12));

  // Вытяжные колпаки сушильной части бумагоделательной машины
  for (const dx of [-0.25, 0.01]) {
    m.add(box(0.16, 0.07, 0.2, concrete, dx, 0.54, -0.12));
    m.add(box(0.18, 0.14, 0.025, 0xbae6fd, dx, 0.28, 0.135, 0x38bdf8));
  }

  // 3. Вертикальный варочный котёл целлюлозы и электроподстанция (справа)
  m.add(cyl(0.085, 0.095, 0.64, 14, steel, 0.31, 0.34, -0.18));
  m.add(cyl(0.098, 0.098, 0.025, 14, accentTeal, 0.31, 0.52, -0.18));
  const pipe = cyl(0.022, 0.022, 0.2, 8, concrete, 0.22, 0.46, -0.18);
  pipe.rotation.z = Math.PI / 2;
  m.add(pipe);

  m.add(box(0.18, 0.18, 0.2, steel, 0.31, 0.11, 0.14));
  for (const dz of [0.09, 0.19]) {
    m.add(cyl(0.014, 0.018, 0.07, 8, copper, 0.31, 0.235, dz));
  }
  m.add(box(0.024, 0.5, 0.024, iron, 0.36, 0.27, 0.32));

  // 4. Крупные промышленные рулоны (бобины) белой бумаги на отгрузке (спереди)
  m.add(box(0.54, 0.025, 0.18, concrete, -0.06, 0.04, 0.31));
  for (const rx of [-0.24, -0.06, 0.12]) {
    m.add(cyl(0.065, 0.065, 0.14, 14, 0xffffff, rx, 0.122, 0.31));
    m.add(cyl(0.02, 0.02, 0.146, 10, iron, rx, 0.122, 0.31));
  }

  return m;
}

export function buildPaperMill(g) {
  const medieval = buildMedievalPaperMill(g);
  const modern = buildModernPaperMill();
  modern.visible = false;

  g.add(medieval, modern);
  g.userData.eraModels = {
    medieval,
    industrial: medieval,
    modern,
  };

  return 0.84;
}
