import * as THREE from "three";
import { box, cyl, pitchedRoof } from "../meshPrimitives.js";

function buildMedievalBlacksmith() {
  const m = new THREE.Group();
  const beamColor = 0x451a03;

  m.add(box(0.88, 0.03, 0.88, 0x64748b, 0, 0.015, 0));

  m.add(box(0.54, 0.1, 0.54, 0x64748b, -0.14, 0.07, -0.1));
  m.add(box(0.5, 0.34, 0.5, 0xf1f5f9, -0.14, 0.29, -0.1));

  m.add(box(0.52, 0.035, 0.52, beamColor, -0.14, 0.28, -0.1));
  m.add(box(0.52, 0.035, 0.52, beamColor, -0.14, 0.45, -0.1));
  for (const dx of [-0.38, -0.14, 0.1]) {
    for (const dz of [-0.34, 0.14]) {
      m.add(box(0.035, 0.35, 0.035, beamColor, dx, 0.29, dz));
    }
  }

  m.add(pitchedRoof(0.6, 0.3, 0.58, 0x475569, -0.14, 0.46, -0.1));
  m.add(box(0.04, 0.04, 0.6, beamColor, -0.14, 0.76, -0.1));

  m.add(box(0.13, 0.24, 0.03, 0x78350f, -0.24, 0.22, 0.15));
  m.add(box(0.11, 0.11, 0.03, 0xfef08a, -0.02, 0.32, 0.15, 0xf59e0b));

  m.add(box(0.28, 0.36, 0.3, 0x64748b, 0.26, 0.2, -0.14));
  m.add(box(0.16, 0.13, 0.04, 0xf97316, 0.26, 0.22, 0.015, 0xef4444));
  m.add(box(0.1, 0.07, 0.05, 0xfef08a, 0.26, 0.2, 0.02, 0xf59e0b));

  m.add(box(0.22, 0.28, 0.22, 0x94a3b8, 0.26, 0.52, -0.14));
  m.add(box(0.16, 0.24, 0.16, 0x64748b, 0.26, 0.76, -0.14));
  m.add(box(0.2, 0.04, 0.2, 0x991b1b, 0.26, 0.88, -0.14));

  for (const dx of [0.1, 0.4]) {
    m.add(box(0.035, 0.36, 0.035, beamColor, dx, 0.2, 0.36));
  }
  const awning = box(0.36, 0.03, 0.38, 0x78350f, 0.24, 0.38, 0.2);
  awning.rotation.x = 0.18;
  m.add(awning);

  m.add(cyl(0.075, 0.085, 0.13, 8, 0x78350f, 0.24, 0.085, 0.2));
  m.add(box(0.14, 0.06, 0.07, 0x334155, 0.24, 0.18, 0.2));
  m.add(box(0.06, 0.04, 0.04, 0x475569, 0.33, 0.19, 0.2));

  m.add(cyl(0.075, 0.07, 0.16, 10, 0x92400e, 0.06, 0.1, 0.28));
  m.add(cyl(0.065, 0.065, 0.01, 10, 0x0ea5e9, 0.06, 0.178, 0.28));

  m.add(box(0.12, 0.1, 0.08, 0x78350f, -0.32, 0.07, 0.3));
  const grindstone = cyl(0.075, 0.075, 0.03, 12, 0xcbd5e1, -0.32, 0.15, 0.3);
  grindstone.rotation.z = Math.PI / 2;
  m.add(grindstone);

  m.add(box(0.18, 0.16, 0.03, beamColor, -0.14, 0.1, 0.34));
  for (const ox of [-0.19, -0.14, -0.09]) {
    m.add(box(0.018, 0.2, 0.015, 0xe2e8f0, ox, 0.13, 0.36));
  }

  return m;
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

  // 1. Бетонная площадка инструментального цеха
  m.add(box(0.88, 0.03, 0.88, concrete, 0, 0.015, 0));

  // 2. Бетонно-панельный корпус цеха с индукционной печью и ленточными окнами
  m.add(box(0.62, 0.42, 0.52, wallLight, -0.11, 0.23, -0.12));
  m.add(box(0.64, 0.04, 0.54, accentBlue, -0.11, 0.42, -0.12));
  m.add(pitchedRoof(0.68, 0.16, 0.58, steel, -0.11, 0.44, -0.12));

  // Окна с голубым светом электродуги/освещения
  for (const dx of [-0.25, 0.04]) {
    m.add(box(0.18, 0.14, 0.025, 0xbae6fd, dx, 0.3, 0.145, 0x38bdf8));
  }
  m.add(box(0.18, 0.22, 0.025, steel, -0.25, 0.14, 0.145));

  // 3. Трансформаторная подстанция и опора ЛЭП (справа-сзади, вместо трубы)
  m.add(box(0.2, 0.24, 0.22, steel, 0.31, 0.14, -0.16));
  for (const dz of [-0.21, -0.11]) {
    m.add(cyl(0.016, 0.02, 0.08, 8, 0xd97706, 0.31, 0.3, dz));
  }
  m.add(box(0.028, 0.56, 0.028, iron, 0.34, 0.3, -0.32));
  m.add(box(0.16, 0.02, 0.02, iron, 0.34, 0.56, -0.32));

  // 4. Гидравлический штамповочный пресс и паллеты с инструментом (спереди)
  m.add(box(0.24, 0.05, 0.2, iron, 0.24, 0.045, 0.25));
  m.add(box(0.1, 0.3, 0.12, accentBlue, 0.26, 0.2, 0.25));
  m.add(box(0.14, 0.05, 0.1, brightSteel, 0.22, 0.12, 0.25));

  // Ящики и стеллаж со стальными заготовками и инструментом
  m.add(box(0.28, 0.025, 0.18, 0x78350f, -0.18, 0.04, 0.31));
  m.add(box(0.11, 0.08, 0.14, brightSteel, -0.25, 0.09, 0.31));
  m.add(box(0.11, 0.08, 0.14, 0x0284c7, -0.11, 0.09, 0.31));

  return m;
}

function buildFuturisticBlacksmith() {
  const m = new THREE.Group();
  const concrete = 0x94a3b8;
  const wallWhite = 0xf8fafc;
  const hydroCyan = 0x38bdf8;
  const deepCyan = 0x0284c7;
  const steel = 0x1e293b;

  m.add(box(0.9, 0.03, 0.9, concrete, 0, 0.015, 0));
  m.add(box(0.6, 0.4, 0.48, wallWhite, -0.12, 0.22, -0.14));
  m.add(box(0.62, 0.04, 0.5, hydroCyan, -0.12, 0.4, -0.14, deepCyan));
  m.add(box(0.4, 0.16, 0.025, 0xbae6fd, -0.12, 0.23, 0.105, hydroCyan));

  // Баллоны водорода H2 для плазменного нагрева
  for (const rz of [-0.26, -0.04]) {
    m.add(cyl(0.07, 0.07, 0.44, 14, wallWhite, 0.31, 0.25, rz));
    m.add(cyl(0.074, 0.074, 0.025, 14, hydroCyan, 0.31, 0.38, rz));
  }

  // Паллеты с прецизионным инструментом
  m.add(box(0.56, 0.04, 0.2, steel, 0, 0.045, 0.3));
  for (const bx of [-0.18, 0, 0.18]) {
    m.add(box(0.12, 0.08, 0.13, wallWhite, bx, 0.1, 0.3));
    m.add(box(0.125, 0.015, 0.135, hydroCyan, bx, 0.115, 0.3));
  }

  return m;
}

export function buildBlacksmith(g) {
  const medieval = buildMedievalBlacksmith();
  const industrial = buildIndustrialBlacksmith();
  const modern = buildModernBlacksmith();
  const futuristic = buildFuturisticBlacksmith();
  industrial.visible = false;
  modern.visible = false;
  futuristic.visible = false;

  g.add(medieval, industrial, modern, futuristic);
  g.userData.eraModels = {
    medieval,
    industrial,
    modern,
    futuristic,
  };
  g.userData.eraChimneys = {
    medieval: [{ x: 0.26, y: 0.91, z: -0.14, color: "dark" }],
    industrial: [{ x: 0.31, y: 0.99, z: -0.18, color: "dark" }],
    modern: [],
    futuristic: [],
  };
  g.userData.chimneys = g.userData.eraChimneys.medieval;
  g.userData.sparks = [{ x: 0.24, y: 0.22, z: 0.2, scale: 0.2 }];

  return 0.96;
}
