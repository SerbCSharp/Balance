import * as THREE from "three";
import { box, cyl, cone, pitchedRoof } from "../meshPrimitives.js";

function buildMedievalMarket() {
  const m = new THREE.Group();
  const darkWood = 0x451a03;
  const oakWood = 0x78350f;
  const timberWood = 0x92400e;
  const cobbleLight = 0xcbd5e1;
  const cobbleBorder = 0x94a3b8;
  const stoneGray = 0x64748b;

  m.add(box(0.9, 0.03, 0.9, cobbleBorder, 0, 0.015, 0));
  m.add(box(0.84, 0.012, 0.84, cobbleLight, 0, 0.036, 0));

  m.add(cyl(0.115, 0.125, 0.13, 12, stoneGray, 0.02, 0.1, 0.02));
  m.add(cyl(0.088, 0.088, 0.008, 12, 0x0ea5e9, 0.02, 0.168, 0.02));

  g_addWellRoof(m, darkWood, oakWood);

  const stalls = [
    {
      x: -0.25,
      z: -0.24,
      roofMain: 0xdc2626,
      roofStripe: 0xfef3c7,
      goods: [
        { ox: -0.07, color: 0xf59e0b },
        { ox: 0.0, color: 0xd97706 },
        { ox: 0.07, color: 0xfde047 },
      ],
    },
    {
      x: 0.25,
      z: -0.24,
      roofMain: 0x2563eb,
      roofStripe: 0xf8fafc,
      goods: [
        { ox: -0.07, color: 0xec4899 },
        { ox: 0.0, color: 0xa855f7 },
        { ox: 0.07, color: 0x38bdf8 },
      ],
    },
    {
      x: -0.25,
      z: 0.25,
      roofMain: 0xd97706,
      roofStripe: 0xfef08a,
      goods: [
        { ox: -0.07, color: 0xef4444 },
        { ox: 0.0, color: 0x65a30d },
        { ox: 0.07, color: 0xf97316 },
      ],
    },
  ];

  for (const s of stalls) {
    m.add(box(0.32, 0.11, 0.22, oakWood, s.x, 0.095, s.z));
    m.add(box(0.34, 0.02, 0.24, timberWood, s.x, 0.158, s.z));

    for (const item of s.goods) {
      m.add(box(0.06, 0.045, 0.14, item.color, s.x + item.ox, 0.19, s.z));
    }

    for (const ox of [-0.14, 0.14]) {
      for (const oz of [-0.09, 0.09]) {
        m.add(box(0.022, 0.28, 0.022, darkWood, s.x + ox, 0.23, s.z + oz));
      }
    }

    m.add(pitchedRoof(0.36, 0.15, 0.28, s.roofMain, s.x, 0.36, s.z));
    m.add(pitchedRoof(0.366, 0.153, 0.09, s.roofStripe, s.x, 0.361, s.z));
    m.add(box(0.025, 0.025, 0.3, darkWood, s.x, 0.515, s.z));
  }

  m.add(cyl(0.042, 0.048, 0.1, 8, 0xfef3c7, -0.04, 0.09, -0.28));
  m.add(cyl(0.042, 0.048, 0.095, 8, 0xfde68a, 0.05, 0.088, -0.26));

  m.add(cyl(0.045, 0.045, 0.12, 8, oakWood, 0.04, 0.1, 0.33));
  m.add(cyl(0.045, 0.045, 0.12, 8, timberWood, -0.05, 0.1, 0.35));

  m.add(box(0.22, 0.08, 0.15, timberWood, 0.26, 0.12, 0.22));
  m.add(box(0.09, 0.06, 0.11, 0xf59e0b, 0.22, 0.185, 0.22));
  m.add(cyl(0.04, 0.045, 0.08, 8, 0xfef3c7, 0.31, 0.19, 0.22));

  for (const oz of [0.135, 0.305]) {
    const wheel = cyl(0.055, 0.055, 0.02, 10, darkWood, 0.26, 0.095, oz);
    wheel.rotation.x = Math.PI / 2;
    m.add(wheel);
  }
  m.add(box(0.14, 0.016, 0.016, darkWood, 0.11, 0.1, 0.18));
  m.add(box(0.14, 0.016, 0.016, darkWood, 0.11, 0.1, 0.26));

  m.add(box(0.03, 0.42, 0.03, darkWood, 0.37, 0.25, 0.36));
  m.add(box(0.08, 0.025, 0.025, darkWood, 0.34, 0.45, 0.36));
  m.add(box(0.05, 0.06, 0.05, 0xfef08a, 0.31, 0.41, 0.36, 0xf59e0b));

  return m;
}

function g_addWellRoof(m, darkWood, oakWood) {
  m.add(box(0.024, 0.24, 0.024, darkWood, -0.08, 0.25, 0.02));
  m.add(box(0.024, 0.24, 0.024, darkWood, 0.12, 0.25, 0.02));
  const windlass = cyl(0.016, 0.016, 0.18, 8, oakWood, 0.02, 0.26, 0.02);
  windlass.rotation.z = Math.PI / 2;
  m.add(windlass);

  m.add(pitchedRoof(0.28, 0.12, 0.24, 0xb45309, 0.02, 0.36, 0.02));
  m.add(box(0.025, 0.025, 0.26, darkWood, 0.02, 0.48, 0.02));
}

function buildIndustrialMarket() {
  const m = new THREE.Group();
  const brick = 0x991b1b;
  const darkBrick = 0x7f1d1d;
  const stone = 0x64748b;
  const trim = 0xe2e8f0;
  const steel = 0x334155;
  const iron = 0x1e293b;
  const glass = 0xbae6fd;

  m.add(box(0.9, 0.03, 0.9, 0x94a3b8, 0, 0.015, 0));
  m.add(box(0.82, 0.07, 0.68, stone, 0, 0.065, -0.04));

  m.add(box(0.76, 0.38, 0.6, brick, 0, 0.29, -0.04));
  for (const dx of [-0.36, -0.14, 0.14, 0.36]) {
    m.add(box(0.045, 0.4, 0.63, darkBrick, dx, 0.29, -0.04));
  }
  m.add(box(0.8, 0.03, 0.64, trim, 0, 0.49, -0.04));

  for (const dx of [-0.25, 0.25]) {
    m.add(box(0.14, 0.22, 0.025, 0xfef08a, dx, 0.27, 0.265, 0xf59e0b));
    m.add(box(0.15, 0.02, 0.03, trim, dx, 0.39, 0.265));
  }
  for (const dz of [-0.18, 0.1]) {
    m.add(box(0.025, 0.2, 0.14, 0xfef08a, -0.385, 0.28, dz, 0xf59e0b));
    m.add(box(0.025, 0.2, 0.14, 0xfef08a, 0.385, 0.28, dz, 0xf59e0b));
  }

  m.add(box(0.18, 0.26, 0.03, iron, 0, 0.23, 0.265));
  const awning = box(0.24, 0.025, 0.14, 0xdc2626, 0, 0.37, 0.32);
  awning.rotation.x = 0.25;
  m.add(awning);

  m.add(pitchedRoof(0.82, 0.22, 0.66, steel, 0, 0.5, -0.04));
  m.add(box(0.46, 0.07, 0.22, glass, 0, 0.69, -0.08, 0x38bdf8));
  m.add(pitchedRoof(0.5, 0.07, 0.24, iron, 0, 0.725, -0.08));

  m.add(box(0.18, 0.22, 0.18, brick, 0, 0.72, 0.16));
  m.add(box(0.21, 0.025, 0.21, trim, 0, 0.83, 0.16));
  const clock = cyl(0.055, 0.055, 0.02, 12, 0xfef08a, 0, 0.73, 0.252);
  clock.rotation.x = Math.PI / 2;
  m.add(clock);
  const cupola = cone(0.13, 0.18, 4, steel, 0, 0.93, 0.16);
  cupola.rotation.y = Math.PI / 4;
  m.add(cupola);

  m.add(box(0.2, 0.09, 0.12, 0x78350f, -0.25, 0.075, 0.37));
  m.add(box(0.07, 0.04, 0.09, 0xf59e0b, -0.3, 0.14, 0.37));
  m.add(box(0.07, 0.04, 0.09, 0xef4444, -0.2, 0.14, 0.37));

  m.add(cyl(0.015, 0.022, 0.36, 8, iron, 0.34, 0.21, 0.37));
  m.add(box(0.05, 0.065, 0.05, 0xfef08a, 0.34, 0.41, 0.37, 0xf59e0b));

  return m;
}

function buildModernMarket() {
  const m = new THREE.Group();
  const pavement = 0xcbd5e1;
  const concrete = 0x94a3b8;
  const wallWhite = 0xf8fafc;
  const accentTeal = 0x0d9488;
  const steel = 0x334155;
  const iron = 0x1e293b;
  const glass = 0xbae6fd;

  // 1. Благоустроенная городская площадь с тротуарной плиткой
  m.add(box(0.9, 0.03, 0.9, pavement, 0, 0.015, 0));
  m.add(box(0.84, 0.05, 0.68, concrete, 0, 0.055, -0.04));

  // 2. Двухэтажный стеклянно-бетонный универмаг середины XX века
  m.add(box(0.8, 0.44, 0.62, wallWhite, 0, 0.3, -0.04));
  // Вертикальные бетонные пилоны фасада
  for (const dx of [-0.38, -0.14, 0.14, 0.38]) {
    m.add(box(0.035, 0.46, 0.64, concrete, dx, 0.3, -0.04));
  }

  // Панорамные витрины 1-го и 2-го этажей
  for (const fy of [0.2, 0.39]) {
    for (const dx of [-0.26, 0.26]) {
      m.add(box(0.18, 0.13, 0.025, 0xfef08a, dx, fy, 0.275, 0xf59e0b));
    }
  }
  // Центральный стеклянный вход и вывеска универмага
  m.add(box(0.22, 0.24, 0.028, glass, 0, 0.2, 0.275, 0x38bdf8));
  m.add(box(0.26, 0.026, 0.16, accentTeal, 0, 0.34, 0.33));
  m.add(box(0.46, 0.075, 0.035, accentTeal, 0, 0.56, 0.26));

  // 3. Плоская кровля с парапетом и вентиляционной надстройкой
  m.add(box(0.84, 0.035, 0.66, steel, 0, 0.535, -0.04));
  m.add(box(0.34, 0.08, 0.24, concrete, 0, 0.59, -0.12));

  // 4. Клумбы и современные уличные фонари перед входом
  for (const dx of [-0.34, 0.34]) {
    m.add(box(0.12, 0.05, 0.1, concrete, dx, 0.055, 0.37));
    m.add(box(0.09, 0.04, 0.07, 0x16a34a, dx, 0.095, 0.37));
    m.add(cyl(0.014, 0.018, 0.4, 8, iron, dx, 0.23, 0.37));
    m.add(box(0.06, 0.02, 0.03, 0xfef08a, dx, 0.43, 0.37, 0xf59e0b));
  }

  return m;
}

export function buildMarket(g) {
  const medieval = buildMedievalMarket();
  const industrial = buildIndustrialMarket();
  const modern = buildModernMarket();
  industrial.visible = false;
  modern.visible = false;

  g.add(medieval, industrial, modern);
  g.userData.modernAfterTech = "electrification";
  g.userData.eraModels = {
    medieval,
    industrial,
    modern,
  };

  return 0.62;
}
