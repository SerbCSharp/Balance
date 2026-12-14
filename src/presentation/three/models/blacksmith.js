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

  // 1. Бетонно-шлаковый двор механической мастерской
  m.add(box(0.88, 0.03, 0.88, 0x475569, 0, 0.015, 0));

  // 2. Кирпичный кузнечно-слесарный цех
  m.add(box(0.62, 0.4, 0.52, brick, -0.11, 0.22, -0.12));
  for (const dx of [-0.4, -0.11, 0.18]) {
    m.add(box(0.045, 0.42, 0.55, darkBrick, dx, 0.22, -0.12));
  }
  m.add(pitchedRoof(0.68, 0.24, 0.58, steel, -0.11, 0.42, -0.12));
  m.add(box(0.035, 0.035, 0.6, iron, -0.11, 0.66, -0.12));

  // Широкие ворота и жар горна внутри
  m.add(box(0.18, 0.24, 0.028, iron, -0.24, 0.15, 0.145));
  m.add(box(0.11, 0.1, 0.032, 0xf97316, -0.24, 0.13, 0.148, 0xef4444));
  m.add(box(0.14, 0.13, 0.028, 0xfef08a, 0.03, 0.27, 0.145, 0xf59e0b));

  // 3. Высокая кирпичная дымовая труба кузнечного горна (справа-сзади)
  m.add(box(0.22, 0.28, 0.22, darkBrick, 0.31, 0.16, -0.18));
  m.add(cyl(0.055, 0.075, 0.66, 12, brick, 0.31, 0.62, -0.18));
  m.add(cyl(0.075, 0.075, 0.03, 12, iron, 0.31, 0.95, -0.18));

  // 4. Механический приводной молот / пресс на чугунной станине (справа спереди)
  m.add(box(0.26, 0.06, 0.22, iron, 0.24, 0.05, 0.25));
  m.add(box(0.08, 0.28, 0.1, steel, 0.28, 0.2, 0.25));
  m.add(box(0.14, 0.06, 0.08, iron, 0.21, 0.31, 0.25));
  m.add(box(0.09, 0.07, 0.08, brightSteel, 0.19, 0.11, 0.25));

  // 5. Угольный бункер (каменный уголь) и стеллаж со стальными инструментами (слева спереди)
  m.add(box(0.24, 0.09, 0.18, steel, -0.26, 0.065, 0.3));
  m.add(box(0.2, 0.06, 0.14, 0x18181b, -0.26, 0.12, 0.3));

  m.add(box(0.22, 0.03, 0.16, 0x78350f, -0.01, 0.04, 0.32));
  m.add(box(0.18, 0.06, 0.12, brightSteel, -0.01, 0.085, 0.32));
  m.add(box(0.14, 0.05, 0.1, 0xcbd5e1, -0.01, 0.135, 0.32));

  return m;
}

export function buildBlacksmith(g) {
  const medieval = buildMedievalBlacksmith();
  const industrial = buildIndustrialBlacksmith();
  industrial.visible = false;

  g.add(medieval, industrial);
  g.userData.eraModels = {
    medieval,
    industrial,
    modern: industrial,
  };
  g.userData.eraChimneys = {
    medieval: [{ x: 0.26, y: 0.91, z: -0.14, color: "dark" }],
    industrial: [{ x: 0.31, y: 0.99, z: -0.18, color: "dark" }],
    modern: [{ x: 0.31, y: 0.99, z: -0.18, color: "dark" }],
  };
  g.userData.chimneys = g.userData.eraChimneys.medieval;

  return 0.96;
}
