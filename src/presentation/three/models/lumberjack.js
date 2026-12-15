import * as THREE from "three";
import { box, cyl, pitchedRoof } from "../meshPrimitives.js";

function buildMedievalLumberjack() {
  const m = new THREE.Group();
  const darkWood = 0x451a03;
  const wallWood = 0x92400e;
  const logBark = 0x78350f;
  const logCut = 0xfef3c7;

  m.add(box(0.88, 0.03, 0.88, 0x854d0e, 0, 0.015, 0));
  m.add(box(0.48, 0.07, 0.46, 0x64748b, -0.16, 0.055, -0.12));

  m.add(box(0.44, 0.34, 0.42, wallWood, -0.16, 0.26, -0.12));
  for (const dx of [-0.37, 0.05]) {
    for (const dz of [-0.32, 0.08]) {
      m.add(box(0.05, 0.34, 0.05, darkWood, dx, 0.26, dz));
    }
  }

  m.add(pitchedRoof(0.54, 0.28, 0.52, 0x4d7c0f, -0.16, 0.43, -0.12));
  m.add(box(0.035, 0.035, 0.54, darkWood, -0.16, 0.71, -0.12));

  m.add(box(0.09, 0.26, 0.09, 0x64748b, -0.26, 0.62, -0.2));
  m.add(box(0.11, 0.03, 0.11, 0x475569, -0.26, 0.75, -0.2));

  // Дверь поставлена ровно на верхнюю грань фундамента (y = 0.09) и вынесена чуть вперёд (z = 0.098), без Z-fighting
  m.add(box(0.12, 0.22, 0.03, darkWood, -0.22, 0.2, 0.098));
  m.add(box(0.18, 0.03, 0.1, darkWood, -0.22, 0.32, 0.13));
  m.add(box(0.09, 0.09, 0.03, 0xfef08a, -0.04, 0.28, 0.098, 0xf59e0b));

  for (const dx of [0.14, 0.4]) {
    for (const dz of [-0.28, 0.24]) {
      m.add(box(0.035, 0.38, 0.035, darkWood, dx, 0.21, dz));
    }
  }
  const shedRoof = box(0.34, 0.03, 0.6, 0x78350f, 0.27, 0.41, -0.02);
  shedRoof.rotation.z = -0.18;
  m.add(shedRoof);

  for (let row = 0; row < 3; row++) {
    for (let col = 0; col < 3 - row; col++) {
      const lx = 0.19 + col * 0.08 + row * 0.04;
      const ly = 0.07 + row * 0.07;
      const log = cyl(0.04, 0.04, 0.46, 8, logBark, lx, ly, -0.02);
      log.rotation.x = Math.PI / 2;
      m.add(log);

      const cut = cyl(0.032, 0.032, 0.465, 8, logCut, lx, ly, -0.02);
      cut.rotation.x = Math.PI / 2;
      m.add(cut);
    }
  }

  m.add(cyl(0.085, 0.095, 0.14, 10, logBark, -0.24, 0.09, 0.29));
  m.add(cyl(0.075, 0.075, 0.01, 10, logCut, -0.24, 0.16, 0.29));
  m.add(box(0.02, 0.09, 0.07, 0x94a3b8, -0.24, 0.19, 0.29));
  const handle = box(0.022, 0.22, 0.025, 0xb45309, -0.24, 0.27, 0.33);
  handle.rotation.x = 0.45;
  m.add(handle);

  m.add(box(0.09, 0.035, 0.04, logCut, -0.35, 0.04, 0.33));
  m.add(box(0.08, 0.035, 0.04, logBark, -0.13, 0.04, 0.36));

  for (const dz of [0.28, 0.4]) {
    const leg1 = box(0.025, 0.22, 0.025, darkWood, 0.02, 0.12, dz);
    leg1.rotation.z = 0.35;
    m.add(leg1);

    const leg2 = box(0.025, 0.22, 0.025, darkWood, 0.02, 0.12, dz);
    leg2.rotation.z = -0.35;
    m.add(leg2);
  }
  const sawnLog = cyl(0.042, 0.042, 0.28, 8, logBark, 0.02, 0.19, 0.34);
  sawnLog.rotation.x = Math.PI / 2;
  m.add(sawnLog);

  m.add(cyl(0.07, 0.09, 0.11, 8, logBark, 0.3, 0.07, 0.36));
  m.add(cyl(0.062, 0.062, 0.01, 8, logCut, 0.3, 0.125, 0.36));

  return m;
}

function buildIndustrialLumberjack() {
  const m = new THREE.Group();
  const brick = 0x991b1b;
  const darkBrick = 0x7f1d1d;
  const iron = 0x1e293b;
  const steel = 0x475569;
  const beam = 0x451a03;
  const logBark = 0x78350f;
  const logCut = 0xfef3c7;

  m.add(box(0.88, 0.03, 0.88, 0x78716c, 0, 0.015, 0));

  m.add(box(0.46, 0.34, 0.42, brick, -0.18, 0.19, -0.14));
  for (const dx of [-0.39, 0.03]) {
    m.add(box(0.04, 0.36, 0.45, darkBrick, dx, 0.19, -0.14));
  }
  m.add(pitchedRoof(0.52, 0.22, 0.48, steel, -0.18, 0.36, -0.14));
  m.add(box(0.11, 0.21, 0.025, iron, -0.26, 0.14, 0.075));
  m.add(box(0.1, 0.1, 0.025, 0xfef08a, -0.07, 0.24, 0.075, 0xf59e0b));

  m.add(box(0.24, 0.05, 0.26, iron, 0.19, 0.05, -0.22));
  m.add(cyl(0.075, 0.08, 0.26, 12, iron, 0.19, 0.2, -0.26));
  m.add(cyl(0.026, 0.032, 0.34, 8, steel, 0.19, 0.48, -0.26));
  const drum = cyl(0.055, 0.055, 0.14, 10, 0xd97706, 0.19, 0.13, -0.14);
  drum.rotation.z = Math.PI / 2;
  m.add(drum);

  for (const dz of [-0.02, 0.34]) {
    m.add(box(0.03, 0.44, 0.03, iron, 0.14, 0.24, dz));
    m.add(box(0.03, 0.44, 0.03, iron, 0.4, 0.24, dz));
    m.add(box(0.3, 0.03, 0.03, steel, 0.27, 0.45, dz));
  }
  m.add(box(0.03, 0.03, 0.4, steel, 0.27, 0.46, 0.16));

  for (let row = 0; row < 3; row++) {
    for (let col = 0; col < 3 - row; col++) {
      const lx = 0.19 + col * 0.08 + row * 0.04;
      const ly = 0.07 + row * 0.07;
      const log = cyl(0.04, 0.04, 0.44, 8, logBark, lx, ly, 0.16);
      log.rotation.x = Math.PI / 2;
      m.add(log);

      const cut = cyl(0.032, 0.032, 0.445, 8, logCut, lx, ly, 0.16);
      cut.rotation.x = Math.PI / 2;
      m.add(cut);
    }
  }

  for (let x = -0.38; x <= 0.02; x += 0.08) {
    m.add(box(0.022, 0.014, 0.2, beam, x, 0.032, 0.31));
  }
  m.add(box(0.42, 0.018, 0.018, 0x94a3b8, -0.18, 0.045, 0.25));
  m.add(box(0.42, 0.018, 0.018, 0x94a3b8, -0.18, 0.045, 0.37));

  m.add(box(0.24, 0.04, 0.15, steel, -0.18, 0.08, 0.31));
  const cartLog = cyl(0.045, 0.045, 0.26, 8, logBark, -0.18, 0.14, 0.31);
  cartLog.rotation.z = Math.PI / 2;
  m.add(cartLog);

  m.add(box(0.14, 0.07, 0.12, 0x18181b, 0.02, 0.055, -0.22));

  return m;
}

function buildModernLumberjack() {
  const m = new THREE.Group();
  const concrete = 0x78716c;
  const wallLight = 0xf1f5f9;
  const accentGreen = 0x15803d;
  const steel = 0x334155;
  const iron = 0x1e293b;
  const yellow = 0xeab308;
  const logBark = 0x78350f;
  const logCut = 0xfef3c7;

  // 1. Бетонно-гравийная площадка нижнего склада леса
  m.add(box(0.88, 0.03, 0.88, concrete, 0, 0.015, 0));

  // 2. Бетонно-панельная диспетчерская и мастерская электропил (слева-сзади)
  m.add(box(0.44, 0.32, 0.4, wallLight, -0.19, 0.18, -0.15));
  m.add(box(0.46, 0.04, 0.42, accentGreen, -0.19, 0.33, -0.15));
  m.add(pitchedRoof(0.5, 0.15, 0.46, steel, -0.19, 0.35, -0.15));
  m.add(box(0.14, 0.11, 0.025, 0xbae6fd, -0.14, 0.22, 0.055, 0x38bdf8));

  // 3. Электрическая трелёвочная лебёдка и опора ЛЭП (по центру-сзади, без парового котла)
  m.add(box(0.22, 0.06, 0.22, steel, 0.18, 0.05, -0.22));
  const motor = cyl(0.055, 0.055, 0.14, 12, 0x1d4ed8, 0.18, 0.13, -0.25);
  motor.rotation.z = Math.PI / 2;
  m.add(motor);
  const drum = cyl(0.055, 0.055, 0.14, 10, yellow, 0.18, 0.13, -0.14);
  drum.rotation.z = Math.PI / 2;
  m.add(drum);

  m.add(box(0.026, 0.56, 0.026, iron, 0.35, 0.3, -0.32));
  m.add(box(0.15, 0.02, 0.02, iron, 0.35, 0.56, -0.32));

  // 4. Козловой электрокран и штабель круглого леса (справа)
  for (const dz of [-0.02, 0.34]) {
    m.add(box(0.032, 0.48, 0.032, yellow, 0.14, 0.26, dz));
    m.add(box(0.032, 0.48, 0.032, yellow, 0.4, 0.26, dz));
    m.add(box(0.32, 0.035, 0.035, yellow, 0.27, 0.49, dz));
  }
  m.add(box(0.035, 0.035, 0.42, steel, 0.27, 0.51, 0.16));

  for (let row = 0; row < 3; row++) {
    for (let col = 0; col < 3 - row; col++) {
      const lx = 0.19 + col * 0.08 + row * 0.04;
      const ly = 0.07 + row * 0.07;
      const log = cyl(0.04, 0.04, 0.44, 8, logBark, lx, ly, 0.16);
      log.rotation.x = Math.PI / 2;
      m.add(log);

      const cut = cyl(0.032, 0.032, 0.445, 8, logCut, lx, ly, 0.16);
      cut.rotation.x = Math.PI / 2;
      m.add(cut);
    }
  }

  // 5. Платформа с брёвнами под погрузку (слева спереди)
  m.add(box(0.36, 0.04, 0.2, steel, -0.18, 0.05, 0.3));
  for (const dz of [0.25, 0.35]) {
    const log = cyl(0.042, 0.042, 0.32, 8, logBark, -0.18, 0.11, dz);
    log.rotation.z = Math.PI / 2;
    m.add(log);
  }

  return m;
}

export function buildLumberjack(g) {
  const medieval = buildMedievalLumberjack();
  const industrial = buildIndustrialLumberjack();
  const modern = buildModernLumberjack();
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
    medieval: [{ x: -0.26, y: 0.77, z: -0.2, color: "light" }],
    industrial: [{ x: 0.19, y: 0.68, z: -0.26, color: "dark", scale: 0.65 }],
    modern: [],
  };
  g.userData.chimneys = g.userData.eraChimneys.medieval;

  return 0.85;
}
