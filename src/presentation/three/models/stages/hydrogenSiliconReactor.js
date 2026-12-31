import * as THREE from "three";
import { box, cyl, getGlassDomeMaterial } from "../../meshPrimitives.js";

export function buildHydrogenSiliconReactor() {
  const m = new THREE.Group();
  const concrete = 0x94a3b8;
  const deckSlab = 0xcbd5e1;
  const wallWhite = 0xf8fafc;
  const siliconCyan = 0x38bdf8;
  const deepBlue = 0x0284c7;
  const crystalGold = 0xf59e0b;
  const steel = 0x334155;

  // 1. Многоуровневая бетонная плита водородного кремниевого реактора
  m.add(box(0.92, 0.03, 0.92, concrete, 0, 0.015, 0));
  m.add(box(0.86, 0.016, 0.86, deckSlab, 0, 0.034, 0));

  // 2. По центру-сзади: высокая прозрачная башня кристаллизации Чохральского с вращающимся слитком!
  m.add(cyl(0.17, 0.19, 0.14, 20, steel, -0.05, 0.11, -0.16));
  m.add(cyl(0.16, 0.16, 0.03, 20, deepBlue, -0.05, 0.19, -0.16));

  // Вращающийся монокристаллический слиток кремния внутри стеклянной камеры (rotor)
  const rotor = new THREE.Group();
  rotor.position.set(-0.05, 0.38, -0.16);
  rotor.add(cyl(0.058, 0.058, 0.26, 16, siliconCyan, 0, 0, 0, deepBlue));
  rotor.add(box(0.14, 0.016, 0.022, crystalGold, 0, 0.11, 0, 0xd97706));
  rotor.add(box(0.022, 0.016, 0.14, crystalGold, 0, 0.11, 0, 0xd97706));
  m.add(rotor);

  const glassMat = getGlassDomeMaterial(0xbae6fd, deepBlue);
  const chamber = new THREE.Mesh(
    new THREE.CylinderGeometry(0.145, 0.145, 0.36, 20),
    glassMat,
  );
  chamber.position.set(-0.05, 0.38, -0.16);
  m.add(chamber);

  // Верхний привод вытягивания кристалла
  m.add(cyl(0.155, 0.155, 0.05, 20, wallWhite, -0.05, 0.585, -0.16));
  m.add(cyl(0.16, 0.16, 0.024, 20, siliconCyan, -0.05, 0.62, -0.16, deepBlue));
  m.add(cyl(0.055, 0.065, 0.14, 14, steel, -0.05, 0.7, -0.16));

  // 3. Слева-сзади: криогенный сферический ресивер водорода и теплообменник
  const sphere = new THREE.Mesh(
    new THREE.SphereGeometry(0.115, 18, 14),
    new THREE.MeshStandardMaterial({ color: wallWhite, roughness: 0.35 }),
  );
  sphere.position.set(-0.31, 0.24, -0.18);
  m.add(sphere);
  m.add(cyl(0.12, 0.12, 0.022, 18, siliconCyan, -0.31, 0.24, -0.18, deepBlue));
  for (const [lx, lz] of Array.of(
    Array.of(-0.06, -0.06),
    Array.of(0.06, -0.06),
    Array.of(-0.06, 0.06),
    Array.of(0.06, 0.06),
  )) {
    m.add(box(0.018, 0.18, 0.018, steel, -0.31 + lx, 0.13, -0.18 + lz));
  }
  const h2Bridge = cyl(0.018, 0.018, 0.18, 10, siliconCyan, -0.2, 0.32, -0.17);
  h2Bridge.rotation.z = Math.PI / 2;
  m.add(h2Bridge);

  // 4. Справа-сзади: низкий чистый модуль лазерной резки пластин с золотистым акцентом
  m.add(box(0.28, 0.32, 0.44, wallWhite, 0.27, 0.2, -0.16));
  m.add(box(0.3, 0.032, 0.46, crystalGold, 0.27, 0.37, -0.16, 0xd97706));
  m.add(box(0.18, 0.13, 0.024, 0xbae6fd, 0.27, 0.22, 0.065, siliconCyan));

  // 5. Спереди: стенд готовых монокристаллических слитков и кассет кремниевых пластин
  m.add(box(0.68, 0.045, 0.22, steel, 0, 0.062, 0.28));
  for (const ix of Array.of(-0.22, -0.07, 0.08)) {
    m.add(cyl(0.036, 0.036, 0.14, 14, siliconCyan, ix, 0.15, 0.28, deepBlue));
    m.add(cyl(0.038, 0.038, 0.018, 14, crystalGold, ix, 0.21, 0.28));
  }
  m.add(box(0.16, 0.08, 0.15, wallWhite, 0.24, 0.125, 0.28));
  m.add(box(0.166, 0.018, 0.156, deepBlue, 0.24, 0.14, 0.28));

  return { group: m, rotor };
}
