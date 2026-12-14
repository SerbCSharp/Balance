import * as THREE from "three";
import { box, cyl, pitchedRoof } from "../meshPrimitives.js";

function buildMedievalQuarry() {
  const m = new THREE.Group();

  m.add(box(0.88, 0.03, 0.88, 0x94a3b8, 0, 0.015, 0));

  m.add(box(0.84, 0.42, 0.48, 0x64748b, 0, 0.22, -0.18));
  m.add(box(0.58, 0.34, 0.36, 0x475569, -0.12, 0.54, -0.22));
  m.add(box(0.36, 0.26, 0.28, 0x334155, -0.2, 0.78, -0.24));
  m.add(box(0.38, 0.28, 0.3, 0x64748b, 0.2, 0.48, -0.2));

  m.add(box(0.46, 0.34, 0.08, 0xcbd5e1, -0.04, 0.2, 0.05));
  m.add(box(0.3, 0.22, 0.07, 0xe2e8f0, -0.08, 0.44, -0.02));

  m.add(box(0.03, 0.28, 0.04, 0x78350f, -0.22, 0.17, 0.09));
  m.add(box(0.03, 0.28, 0.04, 0x78350f, 0.14, 0.17, 0.09));
  m.add(box(0.4, 0.035, 0.04, 0x92400e, -0.04, 0.3, 0.09));

  m.add(box(0.32, 0.04, 0.32, 0x451a03, 0.24, 0.04, 0.2));

  const mast = box(0.05, 0.74, 0.05, 0x78350f, 0.28, 0.38, 0.22);
  mast.rotation.z = 0.14;
  mast.rotation.x = -0.1;
  m.add(mast);

  const brace = box(0.04, 0.52, 0.04, 0x92400e, 0.33, 0.26, 0.12);
  brace.rotation.x = 0.42;
  m.add(brace);

  const boom = box(0.42, 0.045, 0.045, 0x78350f, 0.14, 0.68, 0.22);
  boom.rotation.z = 0.38;
  m.add(boom);

  const winch = cyl(0.045, 0.045, 0.16, 8, 0x451a03, 0.28, 0.24, 0.22);
  winch.rotation.x = Math.PI / 2;
  m.add(winch);

  m.add(box(0.015, 0.26, 0.015, 0x1e293b, -0.01, 0.48, 0.22));
  m.add(box(0.14, 0.12, 0.14, 0xe2e8f0, -0.01, 0.3, 0.22));

  for (const dx of [-0.36, -0.16]) {
    for (const dz of [0.16, 0.36]) {
      m.add(box(0.03, 0.3, 0.03, 0x451a03, dx, 0.17, dz));
    }
  }
  m.add(pitchedRoof(0.28, 0.11, 0.26, 0x92400e, -0.26, 0.32, 0.26));
  m.add(box(0.16, 0.12, 0.14, 0x94a3b8, -0.26, 0.08, 0.26));

  m.add(box(0.26, 0.025, 0.18, 0x78350f, -0.01, 0.04, 0.35));
  m.add(box(0.11, 0.09, 0.14, 0xcbd5e1, -0.07, 0.095, 0.35));
  m.add(box(0.11, 0.09, 0.14, 0xe2e8f0, 0.05, 0.095, 0.35));
  m.add(box(0.12, 0.08, 0.13, 0xf1f5f9, -0.01, 0.18, 0.35));

  return m;
}

function buildIndustrialQuarry() {
  const m = new THREE.Group();
  const iron = 0x1e293b;
  const steel = 0x475569;
  const brick = 0x991b1b;
  const brass = 0xd97706;

  m.add(box(0.88, 0.03, 0.88, 0x94a3b8, 0, 0.015, 0));

  m.add(box(0.84, 0.42, 0.48, 0x64748b, 0, 0.22, -0.18));
  m.add(box(0.58, 0.34, 0.36, 0x475569, -0.12, 0.54, -0.22));
  m.add(box(0.36, 0.26, 0.28, 0x334155, -0.2, 0.78, -0.24));
  m.add(box(0.38, 0.28, 0.3, 0x64748b, 0.2, 0.48, -0.2));

  m.add(box(0.46, 0.34, 0.08, 0xcbd5e1, -0.04, 0.2, 0.05));
  m.add(box(0.3, 0.22, 0.07, 0xe2e8f0, -0.08, 0.44, -0.02));

  m.add(box(0.3, 0.05, 0.3, iron, 0.25, 0.045, 0.22));
  m.add(box(0.22, 0.18, 0.2, brick, 0.28, 0.15, 0.24));
  m.add(pitchedRoof(0.25, 0.08, 0.23, steel, 0.28, 0.24, 0.24));
  m.add(cyl(0.022, 0.026, 0.28, 8, iron, 0.34, 0.4, 0.28));

  m.add(box(0.045, 0.72, 0.045, steel, 0.21, 0.38, 0.16));
  const boom = box(0.42, 0.04, 0.04, brass, 0.08, 0.66, 0.18);
  boom.rotation.z = 0.38;
  m.add(boom);

  m.add(box(0.014, 0.26, 0.014, iron, -0.07, 0.46, 0.19));
  m.add(box(0.14, 0.12, 0.14, 0xe2e8f0, -0.07, 0.28, 0.19));

  for (let z = 0.12; z <= 0.4; z += 0.07) {
    m.add(box(0.22, 0.014, 0.022, 0x451a03, -0.25, 0.032, z));
  }
  m.add(box(0.018, 0.018, 0.34, 0x94a3b8, -0.31, 0.045, 0.26));
  m.add(box(0.018, 0.018, 0.34, 0x94a3b8, -0.19, 0.045, 0.26));

  m.add(box(0.16, 0.04, 0.2, steel, -0.25, 0.08, 0.28));
  m.add(box(0.13, 0.1, 0.15, 0xcbd5e1, -0.25, 0.15, 0.28));

  m.add(box(0.24, 0.025, 0.18, 0x78350f, -0.01, 0.04, 0.35));
  m.add(box(0.1, 0.09, 0.14, 0xcbd5e1, -0.06, 0.095, 0.35));
  m.add(box(0.1, 0.09, 0.14, 0xe2e8f0, 0.05, 0.095, 0.35));
  m.add(box(0.12, 0.08, 0.13, 0xf1f5f9, -0.01, 0.18, 0.35));

  return m;
}

function buildModernQuarry() {
  const m = new THREE.Group();
  const iron = 0x1e293b;
  const steel = 0x334155;
  const wallWhite = 0xf8fafc;
  const craneYellow = 0xeab308;
  const accentBlue = 0x0284c7;

  // 1. Бетонно-щебёночная площадка электрифицированного карьера
  m.add(box(0.88, 0.03, 0.88, 0x94a3b8, 0, 0.015, 0));

  // 2. Уступчатый скальный массив со свежим срезом известняка
  m.add(box(0.84, 0.42, 0.48, 0x64748b, 0, 0.22, -0.18));
  m.add(box(0.58, 0.34, 0.36, 0x475569, -0.12, 0.54, -0.22));
  m.add(box(0.36, 0.26, 0.28, 0x334155, -0.2, 0.78, -0.24));
  m.add(box(0.38, 0.28, 0.3, 0x64748b, 0.2, 0.48, -0.2));

  m.add(box(0.46, 0.34, 0.08, 0xcbd5e1, -0.04, 0.2, 0.05));
  m.add(box(0.3, 0.22, 0.07, 0xe2e8f0, -0.08, 0.44, -0.02));

  // 3. Электрический башенно-стреловой кран с противовесом и кабиной (справа)
  m.add(box(0.3, 0.05, 0.3, steel, 0.25, 0.045, 0.22));
  m.add(box(0.05, 0.74, 0.05, craneYellow, 0.23, 0.39, 0.18));
  // Остеклённая кабина крановщика и противовес
  m.add(box(0.11, 0.11, 0.11, 0xbae6fd, 0.18, 0.68, 0.23, 0x38bdf8));
  m.add(box(0.14, 0.08, 0.09, iron, 0.34, 0.74, 0.18));

  const boom = box(0.46, 0.042, 0.042, craneYellow, 0.06, 0.74, 0.18);
  boom.rotation.z = 0.22;
  m.add(boom);

  // Трос и крупный пиленый блок камня
  m.add(box(0.014, 0.36, 0.014, iron, -0.11, 0.52, 0.18));
  m.add(box(0.15, 0.13, 0.15, 0xe2e8f0, -0.11, 0.28, 0.18));

  // 4. Трансформаторная будка и электродробилка щебня с конвейером (слева спереди)
  m.add(box(0.2, 0.2, 0.18, wallWhite, -0.28, 0.12, 0.16));
  m.add(box(0.22, 0.03, 0.2, accentBlue, -0.28, 0.22, 0.16));

  const conveyor = box(0.07, 0.045, 0.28, steel, -0.26, 0.14, 0.32);
  conveyor.rotation.x = 0.36;
  m.add(conveyor);

  // 5. Аккуратные паллеты пиленого камня по центру спереди
  m.add(box(0.26, 0.025, 0.18, steel, 0.02, 0.04, 0.35));
  m.add(box(0.11, 0.09, 0.14, 0xcbd5e1, -0.04, 0.095, 0.35));
  m.add(box(0.11, 0.09, 0.14, 0xe2e8f0, 0.08, 0.095, 0.35));
  m.add(box(0.13, 0.08, 0.13, 0xf1f5f9, 0.02, 0.18, 0.35));

  return m;
}

export function buildQuarry(g) {
  const medieval = buildMedievalQuarry();
  const industrial = buildIndustrialQuarry();
  const modern = buildModernQuarry();
  industrial.visible = false;
  modern.visible = false;

  g.add(medieval, industrial, modern);
  g.userData.modernAfterTech = "electrification";
  g.userData.eraModels = {
    medieval,
    industrial,
    modern,
  };
  g.userData.eraChimneys = {
    medieval: [],
    industrial: [{ x: 0.34, y: 0.56, z: 0.28, color: "dark", scale: 0.55 }],
    modern: [],
  };
  g.userData.chimneys = g.userData.eraChimneys.medieval;

  return 0.94;
}
