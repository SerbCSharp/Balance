import * as THREE from "three";
import { box, cyl, getGlassDomeMaterial } from "../../meshPrimitives.js";
import { addSteelSlabStack } from "./bessemerSteelworks.js";

export function buildElectricArcSteelworks() {
  const m = new THREE.Group();
  const concrete = 0x94a3b8;
  const deckSlab = 0xcbd5e1;
  const wallWhite = 0xf8fafc;
  const steel = 0x334155;
  const darkIron = 0x1e293b;
  const arcOrange = 0xf97316;
  const arcGlow = 0xef4444;
  const hydroCyan = 0x38bdf8;
  const deepCyan = 0x0284c7;
  const copper = 0xd97706;

  // 1. Многоуровневая бетонная плита электродугового сталецеха
  m.add(box(0.92, 0.03, 0.92, concrete, 0, 0.015, 0));
  m.add(box(0.86, 0.016, 0.86, deckSlab, 0, 0.034, 0));

  // 2. Слева-сзади: трансформаторно-выпрямительный корпус с медными шинами и радиаторами
  m.add(box(0.36, 0.38, 0.48, wallWhite, -0.23, 0.23, -0.15));
  m.add(box(0.38, 0.038, 0.5, arcOrange, -0.23, 0.43, -0.15, arcGlow));
  for (const rz of Array.of(-0.31, -0.19, -0.07)) {
    m.add(box(0.024, 0.28, 0.028, steel, -0.422, 0.22, rz));
  }
  m.add(box(0.24, 0.14, 0.024, 0xbae6fd, -0.23, 0.25, 0.095, hydroCyan));

  // Три массивных медных шинопровода питания дуги
  for (const sz of Array.of(-0.24, -0.15, -0.06)) {
    const bus = cyl(0.014, 0.014, 0.26, 8, copper, -0.02, 0.38, sz);
    bus.rotation.z = Math.PI / 2;
    m.add(bus);
  }

  // 3. Справа-сзади: электродуговая печь с 3 графитовыми электродами и плазменной дугой
  m.add(cyl(0.22, 0.24, 0.12, 20, steel, 0.19, 0.1, -0.15));
  m.add(cyl(0.19, 0.21, 0.22, 20, darkIron, 0.19, 0.27, -0.15));
  m.add(cyl(0.215, 0.215, 0.028, 20, arcOrange, 0.19, 0.38, -0.15, arcGlow));

  // Вращающийся ротор электромагнитного перемешивания расплава внутри печи
  const futRotor = new THREE.Group();
  futRotor.position.set(0.19, 0.41, -0.15);
  futRotor.add(cyl(0.15, 0.15, 0.025, 18, arcOrange, 0, 0, 0, arcGlow));
  futRotor.add(box(0.26, 0.022, 0.03, 0xfef08a, 0, 0.01, 0, arcOrange));
  futRotor.add(box(0.03, 0.022, 0.26, 0xfef08a, 0, 0.01, 0, arcOrange));
  m.add(futRotor);

  // Прозрачный защитный купол свода печи и 3 вертикальных электрода
  const domeMat = getGlassDomeMaterial(0xfed7aa, arcGlow);
  const domeMesh = new THREE.Mesh(
    new THREE.SphereGeometry(0.195, 20, 12, 0, Math.PI * 2, 0, Math.PI * 0.5),
    domeMat,
  );
  domeMesh.position.set(0.19, 0.39, -0.15);
  m.add(domeMesh);

  for (const [ex, ez] of Array.of(
    Array.of(0.14, -0.19),
    Array.of(0.24, -0.19),
    Array.of(0.19, -0.1),
  )) {
    m.add(cyl(0.018, 0.018, 0.36, 10, darkIron, ex, 0.54, ez));
    m.add(cyl(0.024, 0.024, 0.02, 10, copper, ex, 0.64, ez));
  }

  // 4. Спереди справа: портальный мостовой кран разливочного пролёта с ковшом
  for (const dx of Array.of(0.04, 0.36)) {
    for (const dz of Array.of(0.16, 0.38)) {
      m.add(box(0.026, 0.34, 0.026, steel, dx, 0.21, dz));
    }
  }
  m.add(box(0.38, 0.03, 0.28, hydroCyan, 0.2, 0.39, 0.27, deepCyan));
  m.add(cyl(0.065, 0.052, 0.12, 14, darkIron, 0.2, 0.23, 0.27));
  m.add(cyl(0.056, 0.056, 0.016, 14, arcOrange, 0.2, 0.292, 0.27, arcGlow));

  // 5. Спереди слева: штабель слябов легированной стали
  addSteelSlabStack(m, 0xe2e8f0);

  return { group: m, rotor: futRotor };
}
