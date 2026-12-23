import * as THREE from "three";
import { box, cyl, cone, pitchedRoof } from "../meshPrimitives.js";

function buildIndustrialChemicalPlant() {
  const m = new THREE.Group();
  const brick = 0x991b1b;
  const darkBrick = 0x7f1d1d;
  const steel = 0x334155;
  const iron = 0x1e293b;
  const copper = 0xd97706;
  const brightSteel = 0x94a3b8;
  const acidGreen = 0x65a30d;

  m.add(box(0.88, 0.03, 0.88, 0x475569, 0, 0.015, 0));

  m.add(box(0.46, 0.44, 0.52, brick, -0.19, 0.24, -0.1));
  for (const dx of [-0.4, -0.19, 0.02]) {
    m.add(box(0.045, 0.46, 0.55, darkBrick, dx, 0.24, -0.1));
  }
  m.add(pitchedRoof(0.52, 0.22, 0.58, steel, -0.19, 0.46, -0.1));

  m.add(box(0.14, 0.22, 0.025, iron, -0.27, 0.14, 0.165));
  m.add(box(0.14, 0.13, 0.025, 0xfef08a, -0.09, 0.28, 0.165, 0xf59e0b));

  m.add(cyl(0.075, 0.085, 0.74, 14, steel, 0.18, 0.4, -0.16));
  m.add(cyl(0.115, 0.115, 0.02, 14, iron, 0.18, 0.55, -0.16));
  m.add(cyl(0.09, 0.09, 0.62, 14, copper, 0.35, 0.34, -0.12));

  const pipe1 = cyl(0.022, 0.022, 0.24, 8, brightSteel, 0.08, 0.44, -0.14);
  pipe1.rotation.z = Math.PI / 2;
  m.add(pipe1);

  const pipe2 = cyl(0.022, 0.022, 0.2, 8, copper, 0.26, 0.52, -0.14);
  pipe2.rotation.z = Math.PI / 2;
  m.add(pipe2);

  m.add(cyl(0.055, 0.075, 0.64, 12, darkBrick, 0.29, 0.68, -0.28));
  m.add(cyl(0.075, 0.075, 0.03, 12, iron, 0.29, 1.0, -0.28));

  m.add(box(0.24, 0.09, 0.18, steel, -0.28, 0.065, 0.3));
  m.add(box(0.2, 0.06, 0.14, 0x18181b, -0.28, 0.12, 0.3));

  for (const [cx, cz] of [
    [0.14, 0.28],
    [0.27, 0.26],
    [0.2, 0.37],
  ]) {
    m.add(cyl(0.048, 0.042, 0.11, 10, acidGreen, cx, 0.085, cz));
    m.add(cyl(0.02, 0.024, 0.03, 8, 0x78350f, cx, 0.15, cz));
  }

  return m;
}

function buildModernChemicalPlant(g) {
  const m = new THREE.Group();
  const concrete = 0x94a3b8;
  const deckSlab = 0xcbd5e1;
  const wallWhite = 0xf8fafc;
  const steel = 0x334155;
  const darkIron = 0x1e293b;
  const chemOrange = 0xf97316;
  const chemAmber = 0xd97706;
  const acidLime = 0x84cc16;
  const acidDeep = 0x4d7c0f;
  const silver = 0xcbd5e1;

  // 1. Многоуровневая бетонная плита химического комбината
  m.add(box(0.92, 0.03, 0.92, concrete, 0, 0.015, 0));
  m.add(box(0.86, 0.016, 0.86, deckSlab, 0, 0.034, 0));

  // 2. Слева-сзади: компактный блок лаборатории и нейтрализации с вращающимся скруббером
  m.add(box(0.34, 0.34, 0.44, wallWhite, -0.24, 0.21, -0.17));
  m.add(box(0.36, 0.036, 0.46, chemOrange, -0.24, 0.39, -0.17, chemAmber));
  m.add(box(0.22, 0.13, 0.024, 0xbae6fd, -0.24, 0.23, 0.055, 0x38bdf8));

  // Вращающаяся турбина газоочистного скруббера на крыше лаборатории (rotor)
  m.add(cyl(0.085, 0.095, 0.045, 16, steel, -0.24, 0.43, -0.17));
  m.add(cyl(0.072, 0.072, 0.048, 16, darkIron, -0.24, 0.432, -0.17));
  const rotor = new THREE.Group();
  rotor.position.set(-0.24, 0.465, -0.17);
  rotor.add(cyl(0.02, 0.02, 0.016, 10, wallWhite, 0, 0, 0));
  rotor.add(box(0.135, 0.01, 0.022, acidLime, 0, 0, 0, acidDeep));
  rotor.add(box(0.022, 0.01, 0.135, acidLime, 0, 0, 0, acidDeep));
  m.add(rotor);
  g.userData.rotor = rotor;
  g.userData.rotorAxis = "y";

  // 3. По центру и справа-сзади: ажурная этажерка из 3 ректификационных колонн с мостиками!
  for (const [lx, lz] of [
    [-0.02, -0.34],
    [0.36, -0.34],
    [-0.02, -0.02],
    [0.36, -0.02],
  ]) {
    m.add(box(0.024, 0.56, 0.024, steel, lx, 0.31, lz));
  }
  for (const py of [0.3, 0.54]) {
    m.add(box(0.42, 0.022, 0.36, deckSlab, 0.17, py, -0.18));
  }

  for (const [cx, cz, h, ringCol] of [
    [0.08, -0.24, 0.78, chemOrange],
    [0.26, -0.24, 0.66, acidLime],
    [0.17, -0.08, 0.58, chemOrange],
  ]) {
    m.add(cyl(0.056, 0.062, h, 16, silver, cx, h * 0.5 + 0.03, cz));
    m.add(cone(0.064, 0.08, 16, steel, cx, h + 0.07, cz));
    m.add(cyl(0.066, 0.066, 0.026, 16, ringCol, cx, h * 0.68, cz));
  }

  // Магистральные трубопроводы с фланцами между колоннами и цехом
  const pipe = cyl(0.02, 0.02, 0.28, 10, chemOrange, -0.05, 0.36, -0.18);
  pipe.rotation.z = Math.PI / 2;
  m.add(pipe);

  // 4. Слева спереди: горизонтальный резервуар-накопитель кислот и реагентов
  m.add(box(0.32, 0.05, 0.22, steel, -0.23, 0.065, 0.27));
  const tank = cyl(0.075, 0.075, 0.26, 16, wallWhite, -0.23, 0.155, 0.27);
  tank.rotation.z = Math.PI / 2;
  m.add(tank);
  const tankBand = cyl(0.08, 0.08, 0.036, 16, chemOrange, -0.23, 0.155, 0.27);
  tankBand.rotation.z = Math.PI / 2;
  m.add(tankBand);

  // 5. Справа спереди: паллета с герметичными бочками промышленных реагентов
  m.add(box(0.42, 0.045, 0.24, steel, 0.19, 0.062, 0.28));
  for (const [bx, bz, col] of [
    [0.08, 0.23, acidLime],
    [0.23, 0.23, chemOrange],
    [0.15, 0.33, acidLime],
    [0.3, 0.33, chemOrange],
  ]) {
    m.add(cyl(0.044, 0.044, 0.125, 12, col, bx, 0.145, bz));
    m.add(cyl(0.047, 0.047, 0.02, 12, darkIron, bx, 0.145, bz));
  }

  return m;
}

export function buildChemicalPlant(g) {
  const industrial = buildIndustrialChemicalPlant();
  const modern = buildModernChemicalPlant(g);
  modern.visible = false;

  g.add(industrial, modern);
  g.userData.eraModels = {
    medieval: industrial,
    industrial,
    modern,
  };
  g.userData.eraChimneys = {
    medieval: [{ x: 0.29, y: 1.04, z: -0.28, color: "dark" }],
    industrial: [{ x: 0.29, y: 1.04, z: -0.28, color: "dark" }],
    modern: [],
  };
  g.userData.chimneys = g.userData.eraChimneys.industrial;

  return 1.08;
}
