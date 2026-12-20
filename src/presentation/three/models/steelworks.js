import * as THREE from "three";
import { box, cyl, pitchedRoof } from "../meshPrimitives.js";

function buildIndustrialSteelworks() {
  const m = new THREE.Group();
  const brick = 0x991b1b;
  const darkBrick = 0x7f1d1d;
  const iron = 0x1e293b;
  const steel = 0x475569;
  const brightSteel = 0x94a3b8;

  // 1. Тяжёлая бетонно-шлаковая площадка сталелитейного цеха
  m.add(box(0.88, 0.03, 0.88, 0x334155, 0, 0.015, 0));

  // 2. Высокий главный пролёт цеха с мостовым фонарём (слева-сзади)
  m.add(box(0.58, 0.47, 0.56, brick, -0.13, 0.265, -0.1));
  for (const dx of [-0.4, -0.13, 0.14]) {
    m.add(box(0.045, 0.47, 0.6, iron, dx, 0.265, -0.1));
  }
  m.add(pitchedRoof(0.64, 0.26, 0.62, steel, -0.13, 0.5, -0.1));
  m.add(box(0.34, 0.09, 0.16, iron, -0.13, 0.765, -0.1));
  m.add(pitchedRoof(0.38, 0.07, 0.18, brightSteel, -0.13, 0.81, -0.1));

  // 3. Бессемеровский грушевидный конвертер с заревом продувки (справа-сзади)
  for (const dx of [0.16, 0.4]) {
    m.add(box(0.036, 0.31, 0.06, iron, dx, 0.185, -0.12));
  }
  // Цапфы и корпус конвертера
  const trunnion = cyl(0.024, 0.024, 0.26, 8, brightSteel, 0.28, 0.28, -0.12);
  trunnion.rotation.z = Math.PI / 2;
  m.add(trunnion);

  m.add(cyl(0.11, 0.09, 0.2, 14, iron, 0.28, 0.24, -0.12));
  m.add(cyl(0.065, 0.106, 0.14, 14, steel, 0.28, 0.41, -0.12));
  // Ослепительное пламя продувки стали из горловины конвертера
  m.add(cyl(0.075, 0.05, 0.12, 10, 0xf97316, 0.28, 0.53, -0.12));
  m.add(cyl(0.045, 0.03, 0.08, 10, 0xfef08a, 0.28, 0.56, -0.12));

  // Вытяжной зонт и труба над конвертером
  m.add(cyl(0.08, 0.15, 0.14, 12, iron, 0.28, 0.72, -0.12));
  m.add(cyl(0.07, 0.08, 0.34, 12, darkBrick, 0.28, 0.94, -0.12));

  // 4. Изложницы со слитками и штабель стальных балок (спереди)
  for (const dx of [0.18, 0.32]) {
    m.add(box(0.09, 0.14, 0.09, iron, dx, 0.1, 0.28));
    m.add(box(0.06, 0.026, 0.06, 0xf97316, dx, 0.175, 0.28, 0xef4444));
  }

  // Штабель стального проката на поддоне слева спереди
  g_addSteelStack(m, brightSteel);

  return m;
}

function g_addSteelStack(m, brightSteel) {
  m.add(box(0.38, 0.025, 0.18, 0x78350f, -0.18, 0.0425, 0.32));
  for (let row = 0; row < 3; row++) {
    for (let col = 0; col < 3; col++) {
      const bx = -0.3 + col * 0.12;
      const by = 0.072 + row * 0.042;
      m.add(box(0.095, 0.032, 0.15, brightSteel, bx, by, 0.32));
    }
  }
}

function buildFuturisticSteelworks() {
  const m = new THREE.Group();
  const concrete = 0x94a3b8;
  const wallWhite = 0xf8fafc;
  const hydroCyan = 0x38bdf8;
  const deepCyan = 0x0284c7;
  const steel = 0x334155;

  m.add(box(0.9, 0.03, 0.9, concrete, 0, 0.015, 0));
  m.add(box(0.58, 0.44, 0.52, wallWhite, -0.13, 0.24, -0.12));
  m.add(box(0.6, 0.045, 0.54, hydroCyan, -0.13, 0.44, -0.12, deepCyan));

  // Закрытая электродуговая печь с водородным подводом
  m.add(cyl(0.14, 0.15, 0.42, 18, steel, 0.28, 0.24, -0.12));
  m.add(cyl(0.152, 0.152, 0.04, 18, hydroCyan, 0.28, 0.36, -0.12, deepCyan));
  for (const ox of [0.23, 0.33]) {
    m.add(cyl(0.018, 0.018, 0.2, 8, 0x1e293b, ox, 0.53, -0.12));
  }

  g_addSteelStack(m, 0xcbd5e1);

  return m;
}

export function buildSteelworks(g) {
  const industrial = buildIndustrialSteelworks();
  const futuristic = buildFuturisticSteelworks();
  futuristic.visible = false;

  g.add(industrial, futuristic);
  g.userData.eraModels = {
    medieval: industrial,
    industrial,
    modern: industrial,
    futuristic,
  };
  g.userData.eraChimneys = {
    medieval: [{ x: 0.28, y: 1.14, z: -0.12, color: "dark" }],
    industrial: [{ x: 0.28, y: 1.14, z: -0.12, color: "dark" }],
    modern: [{ x: 0.28, y: 1.14, z: -0.12, color: "dark" }],
    futuristic: [],
  };
  g.userData.chimneys = g.userData.eraChimneys.industrial;
  g.userData.sparks = [
    { x: 0.28, y: 0.58, z: -0.12, scale: 0.3 },
    { x: 0.28, y: 1.13, z: -0.12, scale: 0.24 },
  ];
  return 1.2;
}
