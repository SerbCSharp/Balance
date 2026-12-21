import * as THREE from "three";
import { box, cyl, cone, pitchedRoof } from "../meshPrimitives.js";

function buildIndustrialSteamSawmill(g) {
  const m = new THREE.Group();
  const beam = 0x451a03;
  const oak = 0x78350f;
  const logBark = 0x92400e;
  const freshPlank = 0xfef3c7;
  const brick = 0x991b1b;
  const iron = 0x1e293b;
  const steel = 0x475569;

  // 1. Площадка лесопилки с опилками и настилом
  m.add(box(0.88, 0.03, 0.88, 0xd97706, 0, 0.015, 0));

  // 2. Двухэтажный лесопильный цех
  m.add(box(0.56, 0.16, 0.52, brick, -0.14, 0.1, -0.1));
  m.add(box(0.54, 0.24, 0.5, oak, -0.14, 0.3, -0.1));
  for (const dx of [-0.4, -0.14, 0.12]) {
    for (const dz of [-0.34, 0.14]) {
      m.add(box(0.035, 0.4, 0.035, beam, dx, 0.22, dz));
    }
  }
  m.add(pitchedRoof(0.62, 0.26, 0.58, steel, -0.14, 0.42, -0.1));
  m.add(box(0.035, 0.035, 0.6, beam, -0.14, 0.68, -0.1));

  // 3. Паровой котёл с топкой и дымовой трубой
  m.add(box(0.24, 0.14, 0.28, brick, 0.28, 0.09, -0.16));
  const boiler = cyl(0.095, 0.095, 0.28, 12, iron, 0.28, 0.24, -0.16);
  boiler.rotation.x = Math.PI / 2;
  m.add(boiler);
  m.add(cyl(0.036, 0.044, 0.68, 10, iron, 0.32, 0.58, -0.24));
  m.add(cyl(0.055, 0.055, 0.03, 10, steel, 0.32, 0.92, -0.24));

  // 4. Пильный стол с вращающейся дисковой пилой
  m.add(box(0.28, 0.12, 0.34, beam, 0.26, 0.08, 0.2));
  const feedLog = cyl(0.055, 0.055, 0.36, 10, logBark, 0.23, 0.18, 0.2);
  feedLog.rotation.x = Math.PI / 2;
  m.add(feedLog);

  const rotor = new THREE.Group();
  rotor.position.set(0.29, 0.19, 0.2);
  const sawDisc = cyl(0.11, 0.11, 0.012, 16, 0xcbd5e1, 0, 0, 0);
  sawDisc.rotation.z = Math.PI / 2;
  rotor.add(sawDisc);
  rotor.add(box(0.018, 0.18, 0.018, iron, 0, 0, 0));
  m.add(rotor);
  g.userData.rotor = rotor;
  g.userData.rotorAxis = "x";

  // 5. Штабель готовых досок и куча угля
  m.add(box(0.4, 0.025, 0.18, beam, -0.16, 0.04, 0.31));
  for (let row = 0; row < 4; row++) {
    m.add(box(0.38, 0.024, 0.16, freshPlank, -0.16, 0.065 + row * 0.034, 0.31));
  }
  m.add(box(0.16, 0.07, 0.14, 0x18181b, 0.32, 0.055, 0.02));

  return m;
}

function buildModernSawmill() {
  const m = new THREE.Group();
  const concrete = 0x78716c;
  const wallWhite = 0xf8fafc;
  const accentGreen = 0x15803d;
  const steel = 0x334155;
  const iron = 0x1e293b;
  const zinc = 0xcbd5e1;
  const copper = 0xd97706;
  const logBark = 0x92400e;
  const freshPlank = 0xfef3c7;

  // 1. Бетонно-асфальтовый двор деревообрабатывающего комбината
  m.add(box(0.9, 0.03, 0.9, concrete, 0, 0.015, 0));

  // 2. Светлый цех лесопиления с зелёным поясом и шедовой кровлей (слева-сзади)
  m.add(box(0.58, 0.4, 0.5, wallWhite, -0.13, 0.22, -0.12));
  m.add(box(0.6, 0.045, 0.52, accentGreen, -0.13, 0.4, -0.12));
  for (const rz of [-0.27, -0.12, 0.03]) {
    m.add(pitchedRoof(0.6, 0.12, 0.14, steel, -0.13, 0.425, rz));
  }

  // Окна цеха и ворота подачи брёвен
  m.add(box(0.16, 0.2, 0.026, iron, -0.26, 0.13, 0.135));
  m.add(box(0.18, 0.12, 0.025, 0xbae6fd, -0.02, 0.28, 0.135, 0x38bdf8));

  // 3. Бункер-силос для опилок с циклоном-пылеуловителем и трубопроводом (справа-сзади)
  m.add(cyl(0.095, 0.095, 0.54, 16, zinc, 0.3, 0.3, -0.2));
  m.add(cone(0.108, 0.1, 16, accentGreen, 0.3, 0.62, -0.2));
  const chipPipe = cyl(0.022, 0.022, 0.26, 8, steel, 0.17, 0.48, -0.2);
  chipPipe.rotation.z = Math.PI / 2;
  m.add(chipPipe);

  // 4. Электроподстанция и конвейер подачи брёвен (справа спереди)
  m.add(box(0.18, 0.18, 0.18, steel, 0.31, 0.11, 0.06));
  for (const dz of [0.01, 0.11]) {
    m.add(cyl(0.014, 0.018, 0.07, 8, copper, 0.31, 0.235, dz));
  }

  // Эстакада с брёвнами на подаче
  m.add(box(0.24, 0.07, 0.24, steel, 0.28, 0.055, 0.3));
  for (const dx of [0.22, 0.34]) {
    const log = cyl(0.042, 0.042, 0.22, 10, logBark, dx, 0.125, 0.3);
    log.rotation.x = Math.PI / 2;
    m.add(log);
  }

  // 5. Пакеты строганых досок в стяжке (слева спереди)
  m.add(box(0.42, 0.025, 0.18, steel, -0.15, 0.04, 0.31));
  for (let row = 0; row < 4; row++) {
    m.add(box(0.38, 0.024, 0.15, freshPlank, -0.15, 0.065 + row * 0.034, 0.31));
  }
  for (const sx of [-0.26, -0.04]) {
    m.add(box(0.014, 0.15, 0.16, accentGreen, sx, 0.115, 0.31));
  }

  return m;
}

export function buildSteamSawmill(g) {
  const industrial = buildIndustrialSteamSawmill(g);
  const modern = buildModernSawmill();
  modern.visible = false;

  g.add(industrial, modern);
  g.userData.eraModels = {
    medieval: industrial,
    industrial,
    modern,
  };
  g.userData.eraChimneys = {
    medieval: Array.of({ x: 0.32, y: 0.96, z: -0.24, color: "dark" }),
    industrial: Array.of({ x: 0.32, y: 0.96, z: -0.24, color: "dark" }),
    modern: Array.of(),
  };
  g.userData.chimneys = g.userData.eraChimneys.industrial;

  return 1.02;
}
