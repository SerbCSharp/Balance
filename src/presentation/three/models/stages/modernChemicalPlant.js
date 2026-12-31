import * as THREE from "three";
import { box, cyl, cone } from "../../meshPrimitives.js";

export function buildModernChemicalPlant() {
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

  // 3. По центру и справа-сзади: ажурная этажерка из 3 ректификационных колонн с мостиками!
  for (const [lx, lz] of Array.of(
    Array.of(-0.02, -0.34),
    Array.of(0.36, -0.34),
    Array.of(-0.02, -0.02),
    Array.of(0.36, -0.02),
  )) {
    m.add(box(0.024, 0.56, 0.024, steel, lx, 0.31, lz));
  }
  for (const py of Array.of(0.3, 0.54)) {
    m.add(box(0.42, 0.022, 0.36, deckSlab, 0.17, py, -0.18));
  }

  for (const [cx, cz, h, ringCol] of Array.of(
    Array.of(0.08, -0.24, 0.78, chemOrange),
    Array.of(0.26, -0.24, 0.66, acidLime),
    Array.of(0.17, -0.08, 0.58, chemOrange),
  )) {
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
  for (const [bx, bz, col] of Array.of(
    Array.of(0.08, 0.23, acidLime),
    Array.of(0.23, 0.23, chemOrange),
    Array.of(0.15, 0.33, acidLime),
    Array.of(0.3, 0.33, chemOrange),
  )) {
    m.add(cyl(0.044, 0.044, 0.125, 12, col, bx, 0.145, bz));
    m.add(cyl(0.047, 0.047, 0.02, 12, darkIron, bx, 0.145, bz));
  }

  return { group: m, rotor };
}
