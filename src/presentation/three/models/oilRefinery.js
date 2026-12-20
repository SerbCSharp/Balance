import * as THREE from "three";
import { box, cyl, pitchedRoof } from "../meshPrimitives.js";

function buildModernOilRefinery() {
  const m = new THREE.Group();
  const concrete = 0x64748b;
  const steel = 0x475569;
  const iron = 0x1e293b;
  const silver = 0xcbd5e1;
  const orange = 0xea580c;
  const blue = 0x1d4ed8;

  // 1. Бетонная площадка комбината
  m.add(box(0.9, 0.03, 0.9, concrete, 0, 0.015, 0));

  // 2. Две высокие ректификационные колонны крекинга (слева-сзади)
  m.add(cyl(0.085, 0.095, 0.88, 16, silver, -0.28, 0.47, -0.18));
  m.add(cyl(0.068, 0.075, 0.72, 16, silver, -0.1, 0.39, -0.22));

  // Кольцевые площадки обслуживания вокруг колонн
  for (const py of [0.38, 0.68]) {
    m.add(cyl(0.125, 0.125, 0.018, 14, iron, -0.28, py, -0.18));
  }
  m.add(cyl(0.105, 0.105, 0.018, 14, iron, -0.1, 0.54, -0.22));

  // Трубопроводы между колоннами и теплообменником
  const topPipe = cyl(0.018, 0.018, 0.22, 8, orange, -0.19, 0.72, -0.2);
  topPipe.rotation.z = Math.PI / 2;
  m.add(topPipe);

  const midPipe = cyl(0.022, 0.022, 0.48, 8, steel, -0.02, 0.34, -0.14);
  midPipe.rotation.z = Math.PI / 2;
  m.add(midPipe);

  // 3. Факельная вышка попутного газа с горящим факелом (справа-сзади)
  m.add(cyl(0.024, 0.042, 0.96, 10, iron, 0.33, 0.51, -0.26));
  m.add(cyl(0.045, 0.03, 0.09, 10, 0xf97316, 0.33, 1.03, -0.26));
  m.add(cyl(0.025, 0.018, 0.07, 10, 0xfef08a, 0.33, 1.07, -0.26));

  // 4. Цех полимеризации и упаковки (справа по центру)
  m.add(box(0.46, 0.34, 0.42, 0xf1f5f9, 0.17, 0.2, 0.02));
  m.add(pitchedRoof(0.5, 0.16, 0.46, blue, 0.17, 0.37, 0.02));
  m.add(box(0.14, 0.18, 0.025, iron, 0.08, 0.13, 0.235));
  m.add(box(0.14, 0.1, 0.025, 0xbae6fd, 0.26, 0.24, 0.235, 0x38bdf8));

  // 5. Резервуар сырой нефти и поддоны с мешками гранул полимеров (спереди)
  m.add(cyl(0.13, 0.13, 0.28, 14, iron, -0.26, 0.17, 0.24));
  m.add(cyl(0.134, 0.134, 0.025, 14, orange, -0.26, 0.24, 0.24));

  // Паллеты с белыми и синими мешками полимеров (справа спереди)
  m.add(box(0.32, 0.025, 0.18, 0x78350f, 0.18, 0.042, 0.34));
  for (const [bx, by, col] of [
    [0.1, 0.085, 0xffffff],
    [0.24, 0.085, 0x38bdf8],
    [0.17, 0.14, 0xffffff],
  ]) {
    m.add(box(0.11, 0.05, 0.13, col, bx, by, 0.34));
  }

  return m;
}

function buildFuturisticOilRefinery() {
  const m = new THREE.Group();
  const concrete = 0x94a3b8;
  const wallWhite = 0xf8fafc;
  const ecoTeal = 0x14b8a6;
  const darkTeal = 0x0f766e;
  const steel = 0x334155;

  // Без факельной вышки: синтез полимеров из атмосферного углерода
  m.add(box(0.9, 0.03, 0.9, concrete, 0, 0.015, 0));
  m.add(box(0.54, 0.4, 0.48, wallWhite, -0.14, 0.22, -0.14));
  m.add(box(0.56, 0.045, 0.5, ecoTeal, -0.14, 0.4, -0.14, darkTeal));

  for (const rz of [-0.26, -0.02]) {
    m.add(cyl(0.085, 0.085, 0.54, 16, 0xcbd5e1, 0.29, 0.3, rz));
    m.add(cyl(0.09, 0.09, 0.028, 16, ecoTeal, 0.29, 0.45, rz));
  }

  m.add(box(0.46, 0.035, 0.2, steel, 0, 0.042, 0.31));
  for (const [bx, col] of [
    [-0.12, wallWhite],
    [0.12, ecoTeal],
  ]) {
    m.add(box(0.14, 0.08, 0.13, col, bx, 0.098, 0.31));
  }

  return m;
}

export function buildOilRefinery(g) {
  const modern = buildModernOilRefinery();
  const futuristic = buildFuturisticOilRefinery();
  futuristic.visible = false;

  g.add(modern, futuristic);
  g.userData.eraModels = {
    medieval: modern,
    industrial: modern,
    modern,
    futuristic,
  };
  g.userData.eraChimneys = {
    medieval: [{ x: 0.33, y: 1.12, z: -0.26, color: "dark", scale: 0.65 }],
    industrial: [{ x: 0.33, y: 1.12, z: -0.26, color: "dark", scale: 0.65 }],
    modern: [{ x: 0.33, y: 1.12, z: -0.26, color: "dark", scale: 0.65 }],
    futuristic: [],
  };
  g.userData.chimneys = g.userData.eraChimneys.modern;

  return 1.16;
}
