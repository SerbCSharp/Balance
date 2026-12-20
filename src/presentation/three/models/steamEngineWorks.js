import * as THREE from "three";
import { box, cyl, pitchedRoof } from "../meshPrimitives.js";

function buildIndustrialSteamEngineWorks() {
  const m = new THREE.Group();
  const brick = 0x991b1b;
  const darkBrick = 0x7f1d1d;
  const iron = 0x1e293b;
  const steel = 0x475569;
  const brass = 0xd97706;

  m.add(box(0.88, 0.03, 0.88, 0x64748b, 0, 0.015, 0));

  m.add(box(0.62, 0.42, 0.5, brick, -0.11, 0.23, -0.12));
  for (const dx of [-0.4, -0.11, 0.18]) {
    m.add(box(0.045, 0.44, 0.53, darkBrick, dx, 0.23, -0.12));
  }
  m.add(pitchedRoof(0.68, 0.24, 0.56, steel, -0.11, 0.44, -0.12));
  m.add(box(0.36, 0.08, 0.14, 0xbae6fd, -0.11, 0.68, -0.12, 0x38bdf8));
  m.add(pitchedRoof(0.4, 0.07, 0.16, iron, -0.11, 0.72, -0.12));

  m.add(box(0.18, 0.24, 0.03, iron, -0.25, 0.15, 0.135));
  m.add(box(0.14, 0.14, 0.028, 0xfef08a, 0.02, 0.27, 0.135, 0xf59e0b));

  m.add(box(0.22, 0.26, 0.26, darkBrick, 0.31, 0.15, -0.16));
  m.add(cyl(0.065, 0.09, 0.74, 12, brick, 0.33, 0.63, -0.22));
  m.add(cyl(0.085, 0.085, 0.035, 12, iron, 0.33, 1.0, -0.22));

  m.add(box(0.28, 0.08, 0.22, steel, 0.24, 0.06, 0.24));
  const cylinder = cyl(0.065, 0.065, 0.2, 12, brass, 0.2, 0.17, 0.2);
  cylinder.rotation.z = Math.PI / 2;
  m.add(cylinder);

  const rotor = new THREE.Group();
  rotor.position.set(0.32, 0.22, 0.28);
  const rim = cyl(0.15, 0.15, 0.032, 18, iron, 0, 0, 0);
  rim.rotation.x = Math.PI / 2;
  rotor.add(rim);
  rotor.add(box(0.28, 0.022, 0.022, steel, 0, 0, 0));
  rotor.add(box(0.022, 0.28, 0.022, steel, 0, 0, 0));
  m.add(rotor);

  m.add(box(0.32, 0.03, 0.18, 0x78350f, -0.2, 0.04, 0.31));
  m.add(box(0.24, 0.12, 0.13, iron, -0.2, 0.11, 0.31));
  m.add(cyl(0.045, 0.045, 0.16, 10, brass, -0.2, 0.18, 0.31));

  return { group: m, rotor };
}

function buildFuturisticSteamEngineWorks() {
  const m = new THREE.Group();
  const concrete = 0x94a3b8;
  const wallWhite = 0xf8fafc;
  const hydroCyan = 0x38bdf8;
  const deepCyan = 0x0284c7;
  const steel = 0x334155;
  const silver = 0xcbd5e1;

  m.add(box(0.9, 0.03, 0.9, concrete, 0, 0.015, 0));

  m.add(box(0.58, 0.42, 0.48, wallWhite, -0.13, 0.23, -0.13));
  m.add(box(0.6, 0.045, 0.5, hydroCyan, -0.13, 0.42, -0.13, deepCyan));
  m.add(box(0.38, 0.16, 0.025, 0xbae6fd, -0.13, 0.25, 0.115, hydroCyan));

  // Криогенные резервуары водорода H2 вместо кирпичной дымовой трубы
  for (const rz of [-0.26, -0.04]) {
    m.add(cyl(0.072, 0.072, 0.46, 14, silver, 0.3, 0.26, rz));
    m.add(cyl(0.076, 0.076, 0.026, 14, hydroCyan, 0.3, 0.4, rz));
  }

  // Собранные водородные силовые агрегаты на платформе
  m.add(box(0.54, 0.04, 0.2, steel, 0, 0.045, 0.3));
  for (const ax of [-0.15, 0.15]) {
    const unit = cyl(0.055, 0.055, 0.16, 14, silver, ax, 0.125, 0.3);
    unit.rotation.z = Math.PI / 2;
    m.add(unit);
    const coil = cyl(0.06, 0.06, 0.032, 14, hydroCyan, ax, 0.125, 0.3);
    coil.rotation.z = Math.PI / 2;
    m.add(coil);
  }

  return m;
}

export function buildSteamEngineWorks(g) {
  const { group: industrial, rotor } = buildIndustrialSteamEngineWorks();
  const futuristic = buildFuturisticSteamEngineWorks();
  futuristic.visible = false;

  g.add(industrial, futuristic);
  g.userData.rotor = rotor;
  g.userData.rotorAxis = "z";
  g.userData.eraModels = {
    medieval: industrial,
    industrial,
    modern: industrial,
    futuristic,
  };
  g.userData.eraChimneys = {
    medieval: [{ x: 0.33, y: 1.04, z: -0.22, color: "dark" }],
    industrial: [{ x: 0.33, y: 1.04, z: -0.22, color: "dark" }],
    modern: [{ x: 0.33, y: 1.04, z: -0.22, color: "dark" }],
    futuristic: [],
  };
  g.userData.chimneys = g.userData.eraChimneys.industrial;

  return 1.12;
}
