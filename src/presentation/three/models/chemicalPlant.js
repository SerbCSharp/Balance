import * as THREE from "three";
import { box, cyl, pitchedRoof } from "../meshPrimitives.js";

function buildIndustrialChemicalPlant() {
  const m = new THREE.Group();
  const brick = 0x991b1b;
  const darkBrick = 0x7f1d1d;
  const iron = 0x334155;
  const glass = 0xbae6fd;
  const acidGreen = 0x84cc16;
  const copper = 0xd97706;

  m.add(box(0.88, 0.03, 0.88, 0x64748b, 0, 0.015, 0));

  m.add(box(0.56, 0.4, 0.48, brick, -0.14, 0.22, -0.12));
  m.add(pitchedRoof(0.62, 0.24, 0.54, iron, -0.14, 0.42, -0.12));
  for (const dx of [-0.26, -0.02]) {
    m.add(box(0.13, 0.18, 0.028, glass, dx, 0.26, 0.125, 0x38bdf8));
  }

  for (const [tx, tz, h] of [
    [0.24, -0.16, 0.68],
    [0.37, -0.08, 0.56],
  ]) {
    m.add(cyl(0.065, 0.075, h, 12, 0x94a3b8, tx, h / 2 + 0.02, tz));
    m.add(cyl(0.075, 0.075, 0.02, 12, iron, tx, h * 0.65, tz));
  }
  const pipe1 = cyl(0.018, 0.018, 0.26, 8, copper, 0.12, 0.46, -0.14);
  pipe1.rotation.z = Math.PI / 2;
  m.add(pipe1);

  m.add(cyl(0.055, 0.075, 0.72, 10, darkBrick, 0.35, 0.38, -0.28));

  m.add(box(0.32, 0.08, 0.18, iron, -0.22, 0.06, 0.3));
  for (const rx of [-0.3, -0.14]) {
    m.add(cyl(0.055, 0.055, 0.14, 12, glass, rx, 0.17, 0.3));
    m.add(cyl(0.046, 0.046, 0.08, 12, acidGreen, rx, 0.14, 0.3));
    m.add(cyl(0.02, 0.02, 0.06, 8, copper, rx, 0.26, 0.3));
  }

  for (const [bx, bz] of [
    [0.14, 0.28],
    [0.26, 0.3],
    [0.2, 0.38],
  ]) {
    m.add(cyl(0.048, 0.042, 0.11, 10, 0x92400e, bx, 0.08, bz));
    m.add(cyl(0.025, 0.042, 0.04, 10, glass, bx, 0.15, bz));
  }

  return m;
}

function buildModernChemicalPlant() {
  const m = new THREE.Group();
  const concrete = 0x94a3b8;
  const wallWhite = 0xf8fafc;
  const chemTeal = 0x0d9488;
  const steel = 0x334155;
  const silver = 0xcbd5e1;

  // 1. Бетонная площадка современного химзавода
  m.add(box(0.9, 0.03, 0.9, concrete, 0, 0.015, 0));

  // 2. Главный корпус синтеза с панорамной лабораторией (слева-сзади)
  m.add(box(0.56, 0.42, 0.48, wallWhite, -0.14, 0.23, -0.12));
  m.add(box(0.58, 0.045, 0.5, chemTeal, -0.14, 0.42, -0.12));
  m.add(pitchedRoof(0.6, 0.13, 0.52, steel, -0.14, 0.445, -0.12));
  m.add(box(0.38, 0.16, 0.025, 0xbae6fd, -0.14, 0.25, 0.125, 0x38bdf8));

  // 3. Две хромированные ректификационные колонны и трубопроводы (справа-сзади)
  for (const [tx, tz, h] of [
    [0.24, -0.22, 0.82],
    [0.37, -0.08, 0.68],
  ]) {
    m.add(cyl(0.062, 0.068, h, 16, silver, tx, h / 2 + 0.02, tz));
    m.add(cyl(0.072, 0.072, 0.022, 16, chemTeal, tx, h * 0.62, tz));
    m.add(cyl(0.072, 0.072, 0.022, 16, steel, tx, h * 0.85, tz));
  }
  const topPipe = cyl(0.018, 0.018, 0.28, 8, chemTeal, 0.12, 0.56, -0.18);
  topPipe.rotation.z = Math.PI / 2;
  m.add(topPipe);

  // 4. Белые сферические газгольдеры на опорных стойках (слева спереди)
  const sphereGeo = new THREE.SphereGeometry(0.085, 18, 14);
  const sphereMat = new THREE.MeshStandardMaterial({
    color: wallWhite,
    roughness: 0.35,
    metalness: 0.15,
  });

  for (const sx of [-0.29, -0.11]) {
    for (const [lx, lz] of [
      [-0.045, -0.045],
      [0.045, -0.045],
      [-0.045, 0.045],
      [0.045, 0.045],
    ]) {
      m.add(box(0.016, 0.12, 0.016, steel, sx + lx, 0.08, 0.29 + lz));
    }
    const sphere = new THREE.Mesh(sphereGeo, sphereMat);
    sphere.position.set(sx, 0.165, 0.29);
    m.add(sphere);
    m.add(cyl(0.088, 0.088, 0.016, 16, chemTeal, sx, 0.165, 0.29));
  }

  // 5. Еврокубы (IBC-контейнеры) с химикатами на отгрузке (справа спереди)
  m.add(box(0.32, 0.03, 0.2, steel, 0.22, 0.04, 0.3));
  for (const bx of [0.14, 0.3]) {
    m.add(box(0.11, 0.1, 0.13, wallWhite, bx, 0.105, 0.3));
    m.add(box(0.116, 0.022, 0.136, chemTeal, bx, 0.105, 0.3));
  }

  return m;
}

export function buildChemicalPlant(g) {
  const industrial = buildIndustrialChemicalPlant();
  const modern = buildModernChemicalPlant();
  modern.visible = false;

  g.add(industrial, modern);
  g.userData.eraModels = {
    medieval: industrial,
    industrial,
    modern,
  };
  g.userData.eraChimneys = {
    medieval: Array.of({ x: 0.35, y: 0.78, z: -0.28, color: "light" }),
    industrial: Array.of({ x: 0.35, y: 0.78, z: -0.28, color: "light" }),
    modern: Array.of(),
  };
  g.userData.chimneys = g.userData.eraChimneys.industrial;

  return 0.88;
}
