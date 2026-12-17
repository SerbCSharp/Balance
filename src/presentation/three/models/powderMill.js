import * as THREE from "three";
import { box, cyl, pitchedRoof } from "../meshPrimitives.js";

function buildMedievalPowderMill() {
  const m = new THREE.Group();
  const beam = 0x451a03;
  const oak = 0x78350f;
  const wall = 0xf1f5f9;
  const trim = 0x94a3b8;
  const slate = 0x475569;
  const roof = 0xb45309;

  // 1. Светлый щебёночный двор пороховой мельницы
  m.add(box(0.88, 0.03, 0.88, 0xcbd5e1, 0, 0.015, 0));

  // 2. Известняковый толчейный цех с контрфорсами и лёгкой кровлей
  m.add(box(0.56, 0.38, 0.5, wall, -0.12, 0.22, -0.12));
  for (const dx of [-0.38, -0.12, 0.14]) {
    m.add(box(0.055, 0.36, 0.54, trim, dx, 0.21, -0.12));
  }
  m.add(pitchedRoof(0.62, 0.24, 0.56, roof, -0.12, 0.41, -0.12));
  m.add(box(0.032, 0.032, 0.58, beam, -0.12, 0.65, -0.12));

  // Окованная дверь без очага и открытого огня
  m.add(box(0.14, 0.22, 0.03, 0x92400e, -0.24, 0.14, 0.135));
  m.add(box(0.14, 0.02, 0.034, slate, -0.24, 0.19, 0.135));
  m.add(box(0.14, 0.02, 0.034, slate, -0.24, 0.1, 0.135));

  // 3. Защитный земляной вал справа (отводит взрывную волну)
  m.add(box(0.24, 0.26, 0.64, 0x78716c, 0.32, 0.16, -0.06));
  m.add(box(0.2, 0.05, 0.62, 0x65a30d, 0.32, 0.305, -0.06));

  // 4. Толчея: ступа и 3 вертикальных песта под рамой (по центру спереди)
  for (const dx of [-0.12, 0.14]) {
    m.add(box(0.028, 0.28, 0.028, beam, dx, 0.17, 0.24));
  }
  m.add(box(0.3, 0.028, 0.032, beam, 0.01, 0.3, 0.24));
  m.add(box(0.26, 0.1, 0.13, oak, 0.01, 0.08, 0.24));
  m.add(box(0.22, 0.02, 0.09, 0x27272a, 0.01, 0.135, 0.24));

  for (const [dx, py] of [
    [-0.06, 0.23],
    [0.01, 0.27],
    [0.08, 0.22],
  ]) {
    m.add(box(0.026, 0.2, 0.026, beam, dx, py, 0.24));
    m.add(box(0.036, 0.04, 0.036, 0xb45309, dx, py - 0.09, 0.24));
  }

  // 5. Ящики с серой и селитрой у входа
  m.add(box(0.12, 0.08, 0.11, oak, -0.01, 0.07, 0.08));
  m.add(box(0.09, 0.03, 0.08, 0xfacc15, -0.01, 0.115, 0.08));
  m.add(box(0.12, 0.08, 0.11, oak, 0.12, 0.07, 0.08));
  m.add(box(0.09, 0.03, 0.08, 0xffffff, 0.12, 0.115, 0.08));

  // 6. Пороховые бочонки с медными обручами (в стороне от пестов)
  for (const [bx, bz] of [
    [-0.34, 0.29],
    [-0.22, 0.33],
    [0.3, 0.34],
  ]) {
    m.add(cyl(0.052, 0.052, 0.14, 10, 0x92400e, bx, 0.1, bz));
    m.add(cyl(0.055, 0.055, 0.016, 10, 0xf59e0b, bx, 0.065, bz));
    m.add(cyl(0.055, 0.055, 0.016, 10, 0xf59e0b, bx, 0.135, bz));
  }

  return m;
}

function buildIndustrialPowderMill(g) {
  const m = new THREE.Group();
  const brick = 0x991b1b;
  const darkBrick = 0x7f1d1d;
  const stone = 0x64748b;
  const iron = 0x1e293b;
  const steel = 0x334155;
  const timber = 0x92400e;
  const brass = 0xd97706;

  // 1. Индустриальный двор порохового завода
  m.add(box(0.88, 0.03, 0.88, 0x94a3b8, 0, 0.015, 0));

  // 2. Производственный корпус с лёгкой «вышибной» кровлей (слева-сзади)
  // Ширина 0.46 с центром -0.19 -> боковые грани стен на -0.42 и +0.04; пилястры шириной 0.05 выступают на 0.005
  m.add(box(0.46, 0.34, 0.48, timber, -0.19, 0.19, -0.12));
  for (const dx of [-0.4, -0.19, 0.02]) {
    m.add(box(0.05, 0.36, 0.51, stone, dx, 0.19, -0.12));
  }
  m.add(pitchedRoof(0.5, 0.18, 0.52, steel, -0.19, 0.36, -0.12));
  m.add(box(0.13, 0.21, 0.026, iron, -0.27, 0.13, 0.125));
  m.add(box(0.11, 0.1, 0.025, 0xbae6fd, -0.09, 0.25, 0.125, 0x38bdf8));

  // 3. Массивный земляной траверс (вал безопасности) по центру, отделяющий котельную
  m.add(box(0.16, 0.3, 0.62, 0x78716c, 0.12, 0.17, -0.08));
  m.add(box(0.13, 0.05, 0.6, 0x65a30d, 0.12, 0.335, -0.08));

  // 4. Выносная кирпичная угольная котельная и высокая труба за защитным валом (справа-сзади)
  m.add(box(0.22, 0.28, 0.42, brick, 0.32, 0.16, -0.16));
  m.add(pitchedRoof(0.25, 0.09, 0.45, steel, 0.32, 0.3, -0.16));
  m.add(cyl(0.045, 0.062, 0.66, 12, darkBrick, 0.34, 0.63, -0.26));
  m.add(cyl(0.062, 0.062, 0.028, 12, iron, 0.34, 0.96, -0.26));

  // Паропровод поверх земляного вала от котельной в бегунный цех
  const steamPipe = cyl(0.016, 0.016, 0.42, 8, brass, 0.12, 0.38, -0.16);
  steamPipe.rotation.z = Math.PI / 2;
  m.add(steamPipe);

  // 5. Чаша с вращающимися чугунными бегунами (жерновами) для перетирки пороха (по центру спереди)
  m.add(cyl(0.16, 0.17, 0.07, 16, stone, -0.04, 0.055, 0.27));
  m.add(cyl(0.14, 0.14, 0.014, 16, 0x27272a, -0.04, 0.094, 0.27));

  const rotor = new THREE.Group();
  rotor.position.set(-0.04, 0.16, 0.27);
  rotor.add(cyl(0.022, 0.026, 0.16, 8, iron, 0, -0.01, 0));
  const runnerAxle = cyl(0.014, 0.014, 0.24, 8, brass, 0, 0.01, 0);
  runnerAxle.rotation.z = Math.PI / 2;
  rotor.add(runnerAxle);

  for (const rx of [-0.075, 0.075]) {
    const wheel = cyl(0.068, 0.068, 0.032, 14, iron, rx, 0.01, 0);
    wheel.rotation.z = Math.PI / 2;
    rotor.add(wheel);
  }
  m.add(rotor);
  g.userData.rotor = rotor;
  g.userData.rotorAxis = "y";

  // 6. Запас каменного угля у котельной и пороховые бочки с медными обручами
  m.add(box(0.2, 0.07, 0.16, 0x18181b, 0.32, 0.055, 0.14));

  for (const [bx, bz] of [
    [-0.35, 0.26],
    [-0.25, 0.35],
    [0.24, 0.33],
    [0.35, 0.31],
  ]) {
    m.add(cyl(0.048, 0.048, 0.14, 10, timber, bx, 0.09, bz));
    m.add(cyl(0.051, 0.051, 0.015, 10, brass, bx, 0.055, bz));
    m.add(cyl(0.051, 0.051, 0.015, 10, brass, bx, 0.125, bz));
  }

  return m;
}

export function buildPowderMill(g) {
  const medieval = buildMedievalPowderMill();
  const industrial = buildIndustrialPowderMill(g);
  industrial.visible = false;

  g.add(medieval, industrial);
  g.userData.eraModels = {
    medieval,
    industrial,
    modern: industrial,
  };
  g.userData.eraChimneys = {
    medieval: [],
    industrial: [{ x: 0.34, y: 1.0, z: -0.26, color: "dark", scale: 0.95 }],
    modern: [{ x: 0.34, y: 1.0, z: -0.26, color: "dark", scale: 0.95 }],
  };
  g.userData.chimneys = g.userData.eraChimneys.medieval;

  return 1.04;
}
