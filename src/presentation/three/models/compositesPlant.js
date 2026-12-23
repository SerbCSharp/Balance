import * as THREE from "three";
import { box, cyl, pitchedRoof } from "../meshPrimitives.js";

function buildModernCompositesPlant() {
  const m = new THREE.Group();
  const concrete = 0x64748b;
  const steel = 0x334155;
  const iron = 0x1e293b;
  const wallLight = 0xe2e8f0;
  const accentTeal = 0x0d9488;
  const silver = 0xcbd5e1;

  m.add(box(0.9, 0.03, 0.9, concrete, 0, 0.015, 0));

  m.add(box(0.56, 0.44, 0.5, wallLight, -0.14, 0.24, -0.12));
  for (const dx of [-0.4, -0.14, 0.12]) {
    m.add(box(0.05, 0.46, 0.53, steel, dx, 0.24, -0.12));
  }
  m.add(pitchedRoof(0.62, 0.18, 0.56, accentTeal, -0.14, 0.46, -0.12));

  for (const dx of [-0.26, -0.02]) {
    m.add(box(0.16, 0.13, 0.025, 0xbae6fd, dx, 0.3, 0.135, 0x38bdf8));
  }
  m.add(box(0.18, 0.22, 0.025, iron, -0.25, 0.14, 0.135));

  for (const az of [-0.22, 0.02]) {
    const autoclave = cyl(0.095, 0.095, 0.34, 16, silver, 0.28, 0.15, az);
    autoclave.rotation.z = Math.PI / 2;
    m.add(autoclave);
    const door = cyl(0.102, 0.102, 0.03, 16, accentTeal, 0.43, 0.15, az);
    door.rotation.z = Math.PI / 2;
    m.add(door);
  }

  m.add(cyl(0.04, 0.055, 0.62, 12, steel, 0.35, 0.34, -0.3));

  m.add(box(0.32, 0.025, 0.18, 0x78350f, -0.22, 0.04, 0.31));
  for (let row = 0; row < 3; row++) {
    m.add(
      box(0.28, 0.032, 0.14, 0x27272a, -0.22, 0.07 + row * 0.038, 0.31),
    );
  }
  m.add(box(0.26, 0.025, 0.18, 0x78350f, 0.2, 0.04, 0.31));
  m.add(box(0.2, 0.08, 0.14, 0x38bdf8, 0.2, 0.09, 0.31));

  return m;
}

function buildFuturisticCompositesPlant(g) {
  const m = new THREE.Group();
  const concrete = 0x94a3b8;
  const deckSlab = 0xcbd5e1;
  const wallWhite = 0xf8fafc;
  const carbonHull = 0x1e293b;
  const steel = 0x334155;
  const ecoTeal = 0x14b8a6;
  const darkTeal = 0x0f766e;
  const violetAccent = 0xa855f7;
  const violetDeep = 0x7e22ce;

  // 1. Многоуровневая бетонная плита цеха атмосферных композитов
  m.add(box(0.92, 0.03, 0.92, concrete, 0, 0.015, 0));
  m.add(box(0.86, 0.016, 0.86, deckSlab, 0, 0.034, 0));

  // 2. Слева-сзади: ступенчатый корпус лазерного спекания с панорамным остеклением
  m.add(box(0.42, 0.36, 0.46, wallWhite, -0.2, 0.22, -0.16));
  m.add(box(0.44, 0.038, 0.48, ecoTeal, -0.2, 0.41, -0.16, darkTeal));

  // Верхний модуль подачи атмосферного углерода
  m.add(box(0.26, 0.14, 0.26, wallWhite, -0.24, 0.5, -0.22));
  m.add(box(0.28, 0.026, 0.28, violetAccent, -0.24, 0.58, -0.22, violetDeep));

  // Панорамное окно сборочного зала и боковые радиаторные рёбра
  m.add(box(0.28, 0.14, 0.024, 0xbae6fd, -0.2, 0.23, 0.075, 0x38bdf8));
  for (const rz of [-0.31, -0.19, -0.07]) {
    m.add(box(0.022, 0.26, 0.026, steel, -0.422, 0.21, rz));
  }

  // 3. По центру-сзади: сферический ресивер атмосферного углерода CO2 на опорах
  const sphere = new THREE.Mesh(
    new THREE.SphereGeometry(0.115, 18, 14),
    new THREE.MeshStandardMaterial({ color: carbonHull, roughness: 0.35 }),
  );
  sphere.position.set(0.12, 0.24, -0.24);
  m.add(sphere);
  m.add(cyl(0.12, 0.12, 0.022, 18, violetAccent, 0.12, 0.24, -0.24, violetDeep));
  for (const [lx, lz] of [
    [-0.055, -0.055],
    [0.055, -0.055],
    [-0.055, 0.055],
    [0.055, 0.055],
  ]) {
    m.add(box(0.016, 0.18, 0.016, steel, 0.12 + lx, 0.13, -0.24 + lz));
  }
  const co2Pipe = cyl(0.018, 0.018, 0.2, 10, violetAccent, 0.01, 0.32, -0.22);
  co2Pipe.rotation.z = Math.PI / 2;
  m.add(co2Pipe);

  // 4. Справа-сзади: два герметичных автоклава термоформования на ложементах
  for (const az of [-0.24, -0.02]) {
    m.add(box(0.24, 0.05, 0.14, steel, 0.31, 0.065, az));
    const autoclave = cyl(0.078, 0.078, 0.24, 16, wallWhite, 0.31, 0.16, az);
    autoclave.rotation.z = Math.PI / 2;
    m.add(autoclave);
    const door = cyl(0.084, 0.084, 0.028, 16, ecoTeal, 0.42, 0.16, az, darkTeal);
    door.rotation.z = Math.PI / 2;
    m.add(door);
  }

  // 5. Слева спереди: вращающийся станок намотки углеродного волокна (rotor)
  m.add(box(0.36, 0.05, 0.24, steel, -0.21, 0.065, 0.27));
  for (const dx of [-0.34, -0.08]) {
    m.add(box(0.032, 0.18, 0.18, carbonHull, dx, 0.16, 0.27));
  }
  const rotor = new THREE.Group();
  rotor.position.set(-0.21, 0.175, 0.27);
  const mandrel = cyl(0.052, 0.052, 0.22, 16, carbonHull, 0, 0, 0);
  mandrel.rotation.z = Math.PI / 2;
  rotor.add(mandrel);
  const weaveBand = cyl(0.058, 0.058, 0.04, 16, ecoTeal, 0, 0, 0, darkTeal);
  weaveBand.rotation.z = Math.PI / 2;
  rotor.add(weaveBand);
  rotor.add(box(0.23, 0.016, 0.13, violetAccent, 0, 0, 0, violetDeep));
  rotor.add(box(0.23, 0.13, 0.016, wallWhite, 0, 0, 0));
  m.add(rotor);
  g.userData.rotor = rotor;
  g.userData.rotorAxis = "x";

  // 6. Справа спереди: штабель готовых углепластиковых панелей на платформе
  m.add(box(0.42, 0.045, 0.22, steel, 0.2, 0.062, 0.28));
  for (let row = 0; row < 3; row++) {
    m.add(
      box(0.32, 0.028, 0.15, carbonHull, 0.2, 0.1 + row * 0.035, 0.28),
    );
    m.add(
      box(
        0.326,
        0.01,
        0.156,
        ecoTeal,
        0.2,
        0.1 + row * 0.035,
        0.28,
        darkTeal,
      ),
    );
  }

  return m;
}

export function buildCompositesPlant(g) {
  const modern = buildModernCompositesPlant();
  const futuristic = buildFuturisticCompositesPlant(g);
  futuristic.visible = false;

  g.add(modern, futuristic);
  g.userData.eraModels = {
    medieval: modern,
    industrial: modern,
    modern,
    futuristic,
  };
  g.userData.eraChimneys = {
    medieval: [{ x: 0.35, y: 0.68, z: -0.3, color: "light", scale: 0.75 }],
    industrial: [{ x: 0.35, y: 0.68, z: -0.3, color: "light", scale: 0.75 }],
    modern: [{ x: 0.35, y: 0.68, z: -0.3, color: "light", scale: 0.75 }],
    futuristic: [],
  };
  g.userData.chimneys = g.userData.eraChimneys.modern;

  return 0.84;
}
