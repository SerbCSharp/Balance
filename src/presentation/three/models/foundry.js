import * as THREE from "three";
import { box, cyl, pitchedRoof } from "../meshPrimitives.js";

function buildMedievalFoundry() {
  const m = new THREE.Group();
  const beam = 0x451a03;
  const oak = 0x78350f;
  const stone = 0x64748b;
  const brick = 0x991b1b;
  const darkBrick = 0x7f1d1d;
  const castIron = 0x334155;
  const ironLight = 0x475569;

  m.add(box(0.88, 0.03, 0.88, stone, 0, 0.015, 0));

  m.add(box(0.78, 0.08, 0.52, ironLight, 0, 0.065, -0.14));
  m.add(box(0.74, 0.36, 0.48, brick, 0, 0.285, -0.14));
  for (const dx of [-0.36, -0.12, 0.12, 0.36]) {
    m.add(box(0.05, 0.36, 0.52, stone, dx, 0.275, -0.14));
  }
  m.add(pitchedRoof(0.82, 0.26, 0.56, ironLight, 0, 0.47, -0.14));
  m.add(box(0.32, 0.08, 0.14, castIron, -0.06, 0.72, -0.14));
  m.add(pitchedRoof(0.36, 0.07, 0.16, stone, -0.06, 0.76, -0.14));

  m.add(box(0.2, 0.24, 0.028, 0x1e293b, -0.18, 0.21, 0.105));
  m.add(box(0.14, 0.12, 0.032, 0xf97316, -0.18, 0.17, 0.108, 0xef4444));
  m.add(box(0.11, 0.1, 0.025, 0xfef08a, 0.12, 0.31, 0.105, 0xf59e0b));

  m.add(box(0.2, 0.36, 0.2, darkBrick, 0.27, 0.62, -0.22));
  m.add(box(0.16, 0.2, 0.16, brick, 0.27, 0.88, -0.22));
  m.add(box(0.2, 0.035, 0.2, stone, 0.27, 0.99, -0.22));

  m.add(box(0.045, 0.44, 0.045, beam, 0.04, 0.25, 0.24));
  const boom = box(0.28, 0.036, 0.036, oak, -0.08, 0.43, 0.24);
  boom.rotation.z = 0.18;
  m.add(boom);
  m.add(box(0.012, 0.15, 0.012, 0x1e293b, -0.19, 0.35, 0.24));
  m.add(cyl(0.055, 0.042, 0.1, 10, castIron, -0.19, 0.24, 0.24));
  m.add(cyl(0.046, 0.046, 0.012, 10, 0xf97316, -0.19, 0.292, 0.24));

  m.add(box(0.32, 0.1, 0.24, oak, -0.22, 0.08, 0.28));
  m.add(box(0.26, 0.03, 0.18, 0x57534e, -0.22, 0.135, 0.28));
  m.add(box(0.16, 0.022, 0.09, 0xf97316, -0.22, 0.152, 0.28, 0xef4444));

  m.add(cyl(0.082, 0.068, 0.13, 12, castIron, 0.2, 0.095, 0.28));
  m.add(cyl(0.088, 0.088, 0.018, 12, ironLight, 0.2, 0.155, 0.28));

  m.add(box(0.13, 0.04, 0.18, ironLight, 0.35, 0.05, 0.26));
  m.add(box(0.11, 0.04, 0.16, castIron, 0.35, 0.09, 0.26));

  const barrel = cyl(0.028, 0.042, 0.28, 10, castIron, 0.26, 0.075, 0.39);
  barrel.rotation.z = Math.PI / 2 - 0.12;
  m.add(barrel);

  return m;
}

function buildIndustrialFoundry() {
  const m = new THREE.Group();
  const brick = 0x991b1b;
  const darkBrick = 0x7f1d1d;
  const iron = 0x1e293b;
  const steel = 0x334155;
  const castIron = 0x475569;
  const brightSteel = 0x94a3b8;
  const craneYellow = 0xd97706;
  const cokeSilver = 0x3f3f46;

  m.add(box(0.88, 0.03, 0.88, 0x475569, 0, 0.015, 0));

  m.add(box(0.58, 0.46, 0.52, brick, -0.13, 0.25, -0.12));
  for (const dx of [-0.4, -0.13, 0.14]) {
    m.add(box(0.045, 0.48, 0.55, darkBrick, dx, 0.25, -0.12));
  }
  m.add(pitchedRoof(0.64, 0.24, 0.58, steel, -0.13, 0.48, -0.12));
  m.add(box(0.32, 0.08, 0.15, iron, -0.13, 0.72, -0.12));
  m.add(pitchedRoof(0.36, 0.06, 0.17, brightSteel, -0.13, 0.76, -0.12));

  m.add(box(0.2, 0.26, 0.028, iron, -0.24, 0.16, 0.145));
  m.add(box(0.14, 0.13, 0.032, 0xf97316, -0.24, 0.14, 0.148, 0xef4444));
  m.add(box(0.14, 0.14, 0.025, 0xfef08a, 0.02, 0.31, 0.145, 0xf59e0b));

  m.add(box(0.24, 0.18, 0.24, castIron, 0.29, 0.11, -0.16));
  m.add(cyl(0.095, 0.11, 0.76, 14, iron, 0.29, 0.58, -0.16));
  m.add(cyl(0.15, 0.15, 0.022, 14, steel, 0.29, 0.68, -0.16));
  m.add(cyl(0.135, 0.105, 0.14, 14, darkBrick, 0.29, 1.03, -0.16));

  const blastPipe = cyl(0.026, 0.026, 0.22, 8, brightSteel, 0.18, 0.32, -0.16);
  blastPipe.rotation.z = Math.PI / 2;
  m.add(blastPipe);

  for (const dx of [-0.14, 0.14]) {
    m.add(box(0.028, 0.36, 0.028, craneYellow, dx, 0.2, 0.26));
  }
  m.add(box(0.34, 0.032, 0.036, craneYellow, 0, 0.38, 0.26));
  m.add(box(0.012, 0.12, 0.012, iron, 0, 0.31, 0.26));
  m.add(cyl(0.06, 0.048, 0.11, 12, iron, 0, 0.21, 0.26));
  m.add(cyl(0.052, 0.052, 0.012, 12, 0xf97316, 0, 0.268, 0.26));

  m.add(box(0.22, 0.09, 0.18, steel, -0.3, 0.065, 0.3));
  m.add(box(0.18, 0.07, 0.14, cokeSilver, -0.3, 0.12, 0.3));

  m.add(box(0.26, 0.025, 0.18, 0x78350f, 0.28, 0.04, 0.31));
  for (const dz of [0.26, 0.35]) {
    const pipe = cyl(0.034, 0.034, 0.22, 12, castIron, 0.28, 0.085, dz);
    pipe.rotation.z = Math.PI / 2;
    m.add(pipe);
  }
  const topPipe = cyl(0.034, 0.034, 0.22, 12, brightSteel, 0.28, 0.14, 0.305);
  topPipe.rotation.z = Math.PI / 2;
  m.add(topPipe);

  return m;
}

function buildFuturisticFoundry(g) {
  const m = new THREE.Group();
  const concrete = 0x94a3b8;
  const deckSlab = 0xcbd5e1;
  const wallWhite = 0xf8fafc;
  const copper = 0xd97706;
  const amber = 0xf59e0b;
  const deepCyan = 0x0284c7;
  const hydroCyan = 0x38bdf8;
  const steel = 0x334155;
  const darkIron = 0x1e293b;

  // 1. Многоуровневая бетонная плита электроиндукционной литейной
  m.add(box(0.92, 0.03, 0.92, concrete, 0, 0.015, 0));
  m.add(box(0.86, 0.016, 0.86, deckSlab, 0, 0.034, 0));

  // 2. Справа-сзади: ступенчатый корпус точного формования с медно-янтарным карнизом
  m.add(box(0.46, 0.36, 0.46, wallWhite, 0.17, 0.22, -0.15));
  m.add(box(0.48, 0.038, 0.48, copper, 0.17, 0.41, -0.15, amber));
  m.add(box(0.28, 0.12, 0.28, wallWhite, 0.22, 0.49, -0.2));
  m.add(box(0.3, 0.026, 0.3, deepCyan, 0.22, 0.56, -0.2));

  // Окно диспетчерской литейной
  m.add(box(0.28, 0.13, 0.024, 0xbae6fd, 0.17, 0.24, 0.085, hydroCyan));

  // 3. Слева-сзади: два открытых индукционных тигля с медными витками-соленоидами!
  for (const tz of [-0.26, -0.02]) {
    m.add(cyl(0.115, 0.125, 0.34, 16, darkIron, -0.25, 0.21, tz));
    // Светящиеся медные катушки индуктора вокруг тиглей
    for (const cy of [0.14, 0.23, 0.32]) {
      m.add(cyl(0.13, 0.13, 0.024, 16, copper, -0.25, cy, tz, amber));
    }
    // Расплав внутри тигля
    m.add(cyl(0.095, 0.095, 0.02, 14, amber, -0.25, 0.382, tz, 0xef4444));
  }

  // 4. Слева спереди: вращающаяся литейная карусель (rotor) с 4 изложницами
  m.add(cyl(0.15, 0.16, 0.05, 18, steel, -0.23, 0.065, 0.27));
  const rotor = new THREE.Group();
  rotor.position.set(-0.23, 0.11, 0.27);
  rotor.add(cyl(0.04, 0.04, 0.06, 12, copper, 0, 0.01, 0));
  rotor.add(box(0.24, 0.02, 0.032, wallWhite, 0, 0.01, 0));
  rotor.add(box(0.032, 0.02, 0.24, wallWhite, 0, 0.01, 0));
  for (const [mx, mz] of [
    [-0.1, 0],
    [0.1, 0],
    [0, -0.1],
    [0, 0.1],
  ]) {
    rotor.add(box(0.05, 0.042, 0.05, darkIron, mx, 0.032, mz));
  }
  m.add(rotor);
  g.userData.rotor = rotor;
  g.userData.rotorAxis = "y";

  // 5. Справа спереди: ванна закалки и готовые литые детали/трубы на платформе
  m.add(box(0.42, 0.045, 0.22, steel, 0.19, 0.062, 0.28));
  for (const px of [0.06, 0.28]) {
    const pipe = cyl(0.036, 0.036, 0.18, 12, 0xcbd5e1, px, 0.115, 0.28);
    pipe.rotation.z = Math.PI / 2;
    m.add(pipe);
    const band = cyl(0.04, 0.04, 0.03, 12, copper, px, 0.115, 0.28);
    band.rotation.z = Math.PI / 2;
    m.add(band);
  }

  return m;
}

export function buildFoundry(g) {
  const medieval = buildMedievalFoundry();
  const industrial = buildIndustrialFoundry();
  const futuristic = buildFuturisticFoundry(g);
  industrial.visible = false;
  futuristic.visible = false;

  g.add(medieval, industrial, futuristic);
  g.userData.eraModels = {
    medieval,
    industrial,
    modern: industrial,
    futuristic,
  };
  g.userData.eraChimneys = {
    medieval: [{ x: 0.27, y: 1.03, z: -0.22, color: "dark" }],
    industrial: [{ x: 0.29, y: 1.14, z: -0.16, color: "dark", scale: 1.15 }],
    modern: [{ x: 0.29, y: 1.14, z: -0.16, color: "dark", scale: 1.15 }],
    futuristic: [],
  };
  g.userData.chimneys = g.userData.eraChimneys.medieval;
  g.userData.sparks = [{ x: 0.28, y: 1.08, z: -0.19, scale: 0.24 }];

  return 1.18;
}
