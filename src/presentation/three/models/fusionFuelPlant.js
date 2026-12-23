import * as THREE from "three";
import { box, cyl, getGlassDomeMaterial } from "../meshPrimitives.js";

export function buildFusionFuelPlant(g) {
  const concrete = 0x94a3b8;
  const deckSlab = 0xcbd5e1;
  const wallWhite = 0xf8fafc;
  const darkHull = 0x1e293b;
  const steel = 0x334155;
  const fusionCyan = 0x38bdf8;
  const deepCyan = 0x0284c7;
  const plasmaGold = 0xf59e0b;
  const plasmaGlow = 0xd97706;

  // 1. Многоуровневая бетонная плита завода термоядерных ячеек
  g.add(box(0.92, 0.03, 0.92, concrete, 0, 0.015, 0));
  g.add(box(0.86, 0.016, 0.86, deckSlab, 0, 0.034, 0));

  // 2. По центру-сзади: прозрачная сфера магнитного синтеза дейтерий-тритиевых капсул!
  g.add(cyl(0.18, 0.2, 0.12, 20, steel, 0, 0.1, -0.16));
  g.add(cyl(0.17, 0.17, 0.026, 20, fusionCyan, 0, 0.17, -0.16, deepCyan));

  // Вращающийся магнитный ротор-инжектор внутри сферы (rotor)
  const rotor = new THREE.Group();
  rotor.position.set(0, 0.34, -0.16);
  rotor.add(cyl(0.055, 0.055, 0.055, 16, plasmaGold, 0, 0, 0, plasmaGlow));
  rotor.add(box(0.22, 0.016, 0.024, fusionCyan, 0, 0, 0, deepCyan));
  rotor.add(box(0.024, 0.016, 0.22, fusionCyan, 0, 0, 0, deepCyan));
  rotor.add(box(0.018, 0.18, 0.018, plasmaGold, 0, 0, 0, plasmaGlow));
  g.add(rotor);
  g.userData.rotor = rotor;
  g.userData.rotorAxis = "y";

  const glassMat = getGlassDomeMaterial(0xbae6fd, deepCyan);
  const sphereChamber = new THREE.Mesh(
    new THREE.SphereGeometry(0.165, 22, 16),
    glassMat,
  );
  sphereChamber.position.set(0, 0.34, -0.16);
  g.add(sphereChamber);

  // Экваториальное и верхнее магнитные кольца вокруг камеры синтеза
  g.add(cyl(0.178, 0.178, 0.024, 22, darkHull, 0, 0.34, -0.16));
  g.add(cyl(0.182, 0.182, 0.012, 22, fusionCyan, 0, 0.34, -0.16, deepCyan));
  g.add(cyl(0.09, 0.11, 0.07, 16, wallWhite, 0, 0.52, -0.16));
  g.add(cyl(0.095, 0.095, 0.02, 16, plasmaGold, 0, 0.56, -0.16, plasmaGlow));

  // 3. Слева-сзади: криогенный сферический бак дейтерия/водорода в стальной раме
  const h2Sphere = new THREE.Mesh(
    new THREE.SphereGeometry(0.115, 18, 14),
    new THREE.MeshStandardMaterial({ color: wallWhite, roughness: 0.35 }),
  );
  h2Sphere.position.set(-0.31, 0.24, -0.18);
  g.add(h2Sphere);
  g.add(cyl(0.12, 0.12, 0.022, 18, fusionCyan, -0.31, 0.24, -0.18, deepCyan));
  for (const [lx, lz] of [
    [-0.055, -0.055],
    [0.055, -0.055],
    [-0.055, 0.055],
    [0.055, 0.055],
  ]) {
    g.add(box(0.016, 0.18, 0.016, steel, -0.31 + lx, 0.13, -0.18 + lz));
  }
  const leftPipe = cyl(0.018, 0.018, 0.16, 10, fusionCyan, -0.2, 0.34, -0.17);
  leftPipe.rotation.z = Math.PI / 2;
  g.add(leftPipe);

  // 4. Справа-сзади: модуль изотопного обогащения лития-6 с янтарно-золотым акцентом
  g.add(box(0.24, 0.34, 0.42, wallWhite, 0.31, 0.21, -0.16));
  g.add(box(0.26, 0.034, 0.44, plasmaGold, 0.31, 0.39, -0.16, plasmaGlow));
  m_addWindow(g, 0.31, 0.23, 0.055, fusionCyan);

  const rightPipe = cyl(0.018, 0.018, 0.16, 10, plasmaGold, 0.2, 0.34, -0.17);
  rightPipe.rotation.z = Math.PI / 2;
  g.add(rightPipe);

  // 5. Спереди: автоматизированная рампа и кассеты готовых термоядерных ячеек
  g.add(box(0.76, 0.045, 0.24, steel, 0, 0.062, 0.27));
  for (const cx of [-0.24, -0.08, 0.08, 0.24]) {
    g.add(box(0.11, 0.03, 0.18, darkHull, cx, 0.095, 0.27));
    const cell = cyl(0.042, 0.042, 0.16, 16, wallWhite, cx, 0.145, 0.27);
    cell.rotation.x = Math.PI / 2;
    g.add(cell);

    const coreRing = cyl(0.046, 0.046, 0.036, 16, fusionCyan, cx, 0.145, 0.27, deepCyan);
    coreRing.rotation.x = Math.PI / 2;
    g.add(coreRing);

    const goldRing = cyl(0.045, 0.045, 0.018, 16, plasmaGold, cx, 0.145, 0.32, plasmaGlow);
    goldRing.rotation.x = Math.PI / 2;
    g.add(goldRing);
  }

  return 0.64;
}

function m_addWindow(g, x, y, z, glow) {
  g.add(box(0.16, 0.13, 0.024, 0xbae6fd, x, y, z, glow));
}
