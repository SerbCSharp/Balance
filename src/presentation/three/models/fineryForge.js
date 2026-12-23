import * as THREE from "three";
import { box, cyl, cone, pitchedRoof, getGlassDomeMaterial } from "../meshPrimitives.js";

function buildMedievalFineryForge(g) {
  const m = new THREE.Group();
  const beam = 0x451a03;
  const oak = 0x78350f;
  const plank = 0xb45309;
  const stone = 0x64748b;
  const darkStone = 0x475569;
  const brick = 0x991b1b;
  const darkIron = 0x334155;

  // 1. Каменный двор и приводной водяной жёлоб справа
  m.add(box(0.58, 0.03, 0.88, 0x78716c, -0.15, 0.015, 0));
  m.add(box(0.3, 0.022, 0.88, 0x0369a1, 0.29, 0.011, 0));
  m.add(box(0.04, 0.075, 0.88, darkStone, 0.14, 0.038, 0));
  m.add(box(0.2, 0.014, 0.22, 0xe0f2fe, 0.29, 0.025, 0.14));

  // 2. Кричный цех с фахверком и каменным горном
  m.add(box(0.5, 0.1, 0.48, stone, -0.15, 0.07, -0.14));
  m.add(box(0.46, 0.3, 0.44, 0xf1f5f9, -0.15, 0.27, -0.14));
  for (const dx of [-0.37, -0.15, 0.07]) {
    for (const dz of [-0.35, 0.07]) {
      m.add(box(0.03, 0.31, 0.03, beam, dx, 0.27, dz));
    }
  }
  m.add(pitchedRoof(0.54, 0.26, 0.52, 0x7f1d1d, -0.15, 0.42, -0.14));
  m.add(box(0.032, 0.032, 0.54, beam, -0.15, 0.68, -0.14));

  // Массивный кричный горн с пылающим устьем и трубой
  m.add(box(0.22, 0.34, 0.24, stone, 0.02, 0.19, -0.22));
  m.add(box(0.11, 0.09, 0.04, 0xf97316, 0.02, 0.16, -0.095, 0xef4444));
  m.add(box(0.16, 0.48, 0.16, brick, 0.02, 0.6, -0.22));
  m.add(box(0.19, 0.035, 0.19, darkStone, 0.02, 0.85, -0.22));

  // 3. Водяное колесо привода хвостового молота (крутится по X)
  const axle = cyl(0.034, 0.034, 0.26, 8, beam, 0.18, 0.21, -0.04);
  axle.rotation.z = Math.PI / 2;
  m.add(axle);

  const medRotor = new THREE.Group();
  medRotor.position.set(0.28, 0.21, -0.04);
  for (let i = 0; i < 8; i++) {
    const spoke = new THREE.Group();
    spoke.rotation.x = (i * Math.PI) / 4;
    spoke.add(box(0.03, 0.42, 0.02, oak, 0, 0, 0));
    spoke.add(box(0.12, 0.02, 0.06, plank, 0, 0.21, 0));
    medRotor.add(spoke);
  }
  for (const ox of [-0.045, 0.045]) {
    const rim = cyl(0.21, 0.21, 0.018, 16, beam, ox, 0, 0);
    rim.rotation.z = Math.PI / 2;
    medRotor.add(rim);
  }
  m.add(medRotor);

  // 4. Хвостовой обжимной молот и наковальня (по центру спереди)
  m.add(cyl(0.075, 0.085, 0.13, 8, oak, -0.04, 0.09, 0.24));
  m.add(box(0.09, 0.07, 0.08, darkIron, -0.04, 0.18, 0.24));
  m.add(box(0.06, 0.022, 0.05, 0xf97316, -0.04, 0.225, 0.24, 0xef4444));
  m.add(box(0.03, 0.18, 0.03, beam, 0.09, 0.11, 0.24));
  m.add(box(0.26, 0.038, 0.038, oak, 0.05, 0.21, 0.24));

  // 5. Сырьё (чушки чугуна слева) и готовое ковкое железо (справа)
  m.add(box(0.18, 0.025, 0.15, oak, -0.29, 0.04, 0.28));
  for (const dx of [-0.33, -0.25]) {
    m.add(box(0.055, 0.045, 0.12, darkStone, dx, 0.075, 0.28));
  }

  m.add(box(0.2, 0.025, 0.15, oak, 0.26, 0.04, 0.3));
  m.add(box(0.16, 0.045, 0.11, 0xcbd5e1, 0.26, 0.075, 0.3));
  m.add(box(0.12, 0.04, 0.09, 0xe2e8f0, 0.26, 0.115, 0.3));

  return { group: m, rotor: medRotor };
}

function buildIndustrialFineryForge() {
  const m = new THREE.Group();
  const brick = 0x991b1b;
  const darkBrick = 0x7f1d1d;
  const stone = 0x64748b;
  const iron = 0x1e293b;
  const steel = 0x334155;
  const brightSteel = 0xcbd5e1;
  const cokeSilver = 0x3f3f46;

  m.add(box(0.88, 0.03, 0.88, 0x475569, 0, 0.015, 0));

  m.add(box(0.58, 0.42, 0.5, brick, -0.13, 0.23, -0.12));
  for (const dx of [-0.4, -0.13, 0.14]) {
    m.add(box(0.045, 0.44, 0.53, darkBrick, dx, 0.23, -0.12));
  }
  m.add(pitchedRoof(0.64, 0.22, 0.56, steel, -0.13, 0.44, -0.12));
  m.add(box(0.32, 0.07, 0.14, iron, -0.13, 0.66, -0.12));
  m.add(pitchedRoof(0.36, 0.06, 0.16, stone, -0.13, 0.695, -0.12));

  m.add(box(0.18, 0.24, 0.028, iron, -0.25, 0.15, 0.135));
  m.add(box(0.12, 0.11, 0.032, 0xf97316, -0.25, 0.13, 0.138, 0xef4444));
  m.add(box(0.13, 0.12, 0.025, 0xfef08a, 0.02, 0.28, 0.135, 0xf59e0b));

  m.add(box(0.24, 0.28, 0.34, darkBrick, 0.3, 0.16, -0.16));
  for (const dz of [-0.26, -0.06]) {
    m.add(cyl(0.046, 0.064, 0.72, 12, brick, 0.31, 0.64, dz));
    m.add(cyl(0.064, 0.064, 0.03, 12, iron, 0.31, 1.0, dz));
  }

  m.add(box(0.26, 0.06, 0.22, iron, 0.25, 0.05, 0.26));
  for (const dx of [0.17, 0.33]) {
    m.add(box(0.035, 0.32, 0.05, steel, dx, 0.22, 0.26));
  }
  m.add(box(0.22, 0.045, 0.08, iron, 0.25, 0.38, 0.26));
  m.add(cyl(0.045, 0.045, 0.14, 12, 0xd97706, 0.25, 0.46, 0.26));
  m.add(box(0.07, 0.09, 0.07, iron, 0.25, 0.24, 0.26));
  m.add(box(0.1, 0.08, 0.09, steel, 0.25, 0.11, 0.26));
  m.add(box(0.07, 0.025, 0.06, 0xf97316, 0.25, 0.16, 0.26, 0xef4444));

  m.add(box(0.22, 0.09, 0.18, steel, -0.29, 0.065, 0.3));
  m.add(box(0.18, 0.07, 0.14, cokeSilver, -0.29, 0.12, 0.3));

  m.add(box(0.26, 0.025, 0.18, 0x78350f, -0.02, 0.04, 0.31));
  for (let row = 0; row < 3; row++) {
    m.add(
      box(0.22, 0.03, 0.14, brightSteel, -0.02, 0.068 + row * 0.036, 0.31),
    );
  }

  return m;
}

function buildFuturisticFineryForge() {
  const m = new THREE.Group();
  const concrete = 0x94a3b8;
  const deckSlab = 0xcbd5e1;
  const wallWhite = 0xf8fafc;
  const hydroCyan = 0x38bdf8;
  const deepCyan = 0x0284c7;
  const ecoTeal = 0x14b8a6;
  const steel = 0x334155;
  const darkIron = 0x1e293b;

  // 1. Многоуровневая бетонная плита цеха водородного восстановления (DRI)
  m.add(box(0.92, 0.03, 0.92, concrete, 0, 0.015, 0));
  m.add(box(0.86, 0.016, 0.86, deckSlab, 0, 0.034, 0));

  // 2. Слева-сзади: высокая башня-реактор прямого водородного восстановления с 3 галереями
  m.add(cyl(0.15, 0.18, 0.76, 20, wallWhite, -0.22, 0.42, -0.17));
  for (const py of [0.28, 0.52, 0.74]) {
    m.add(cyl(0.19, 0.19, 0.024, 20, hydroCyan, -0.22, py, -0.17, deepCyan));
  }
  m.add(cone(0.16, 0.14, 20, deepCyan, -0.22, 0.87, -0.17));

  // 3. По центру-сзади: прозрачная колонна водородного регенератора и теплообменник
  const glassMat = getGlassDomeMaterial(0xbae6fd, deepCyan);
  m.add(cyl(0.065, 0.07, 0.04, 14, steel, 0.05, 0.06, -0.2));
  m.add(cyl(0.068, 0.068, 0.035, 14, wallWhite, 0.05, 0.48, -0.2));
  m.add(cyl(0.024, 0.024, 0.36, 10, hydroCyan, 0.05, 0.27, -0.2, deepCyan));
  const col = new THREE.Mesh(
    new THREE.CylinderGeometry(0.058, 0.058, 0.38, 16),
    glassMat,
  );
  col.position.set(0.05, 0.27, -0.2);
  m.add(col);

  const gasBridge = cyl(0.02, 0.02, 0.26, 10, hydroCyan, -0.08, 0.46, -0.18);
  gasBridge.rotation.z = Math.PI / 2;
  m.add(gasBridge);

  // 4. Справа-сзади: низкий корпус сепарации брикетированного железа со скошенной кровлей
  m.add(box(0.26, 0.3, 0.42, wallWhite, 0.29, 0.19, -0.16));
  m.add(box(0.28, 0.032, 0.44, ecoTeal, 0.29, 0.35, -0.16, 0x0f766e));
  m.add(box(0.16, 0.11, 0.024, 0xbae6fd, 0.29, 0.21, 0.055, hydroCyan));

  // 5. Спереди: прокатно-обжимной стан с вращающимся ротором-валком (futRotor) и листы железа
  m.add(box(0.76, 0.045, 0.24, steel, 0, 0.062, 0.27));
  for (const dx of [-0.3, -0.06]) {
    m.add(box(0.032, 0.2, 0.18, darkIron, dx, 0.18, 0.27));
  }
  m.add(box(0.28, 0.026, 0.18, hydroCyan, -0.18, 0.28, 0.27, deepCyan));

  const futRotor = new THREE.Group();
  futRotor.position.set(-0.18, 0.17, 0.27);
  const roll = cyl(0.048, 0.048, 0.22, 14, hydroCyan, 0, 0, 0, deepCyan);
  roll.rotation.z = Math.PI / 2;
  futRotor.add(roll);
  futRotor.add(box(0.23, 0.016, 0.11, darkIron, 0, 0, 0));
  futRotor.add(box(0.23, 0.11, 0.016, darkIron, 0, 0, 0));
  m.add(futRotor);

  // Пакеты готового листового железа справа спереди
  for (let row = 0; row < 3; row++) {
    m.add(box(0.28, 0.028, 0.15, 0xe2e8f0, 0.2, 0.1 + row * 0.034, 0.27));
  }

  return { group: m, rotor: futRotor };
}

export function buildFineryForge(g) {
  const med = buildMedievalFineryForge(g);
  const industrial = buildIndustrialFineryForge();
  const fut = buildFuturisticFineryForge();
  industrial.visible = false;
  fut.group.visible = false;

  const rotor = new THREE.Group();
  rotor.position.set(0, 0, 0);
  rotor.userData.subRotors = Array.of(med.rotor, fut.rotor);
  g.add(rotor);
  g.userData.rotor = rotor;
  g.userData.rotorAxis = "x";

  g.add(med.group, industrial, fut.group);
  g.userData.eraModels = {
    medieval: med.group,
    industrial,
    modern: industrial,
    futuristic: fut.group,
  };
  g.userData.eraChimneys = {
    medieval: [{ x: 0.02, y: 0.89, z: -0.22, color: "dark" }],
    industrial: [
      { x: 0.31, y: 1.04, z: -0.26, color: "dark", scale: 0.9 },
      { x: 0.31, y: 1.04, z: -0.06, color: "dark", scale: 0.9 },
    ],
    modern: [
      { x: 0.31, y: 1.04, z: -0.26, color: "dark", scale: 0.9 },
      { x: 0.31, y: 1.04, z: -0.06, color: "dark", scale: 0.9 },
    ],
    futuristic: [],
  };
  g.userData.chimneys = g.userData.eraChimneys.medieval;
  g.userData.sparks = [{ x: -0.04, y: 0.24, z: 0.24, scale: 0.18 }];

  return 1.08;
}
