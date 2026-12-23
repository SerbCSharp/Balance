import * as THREE from "three";
import { box, cyl, cone, getGlassDomeMaterial } from "../meshPrimitives.js";

export function buildQuantumFab(g) {
  const concrete = 0x94a3b8;
  const deckSlab = 0xcbd5e1;
  const wallWhite = 0xf8fafc;
  const darkHull = 0x0f172a;
  const steel = 0x334155;
  const quantumViolet = 0xa855f7;
  const deepViolet = 0x7e22ce;
  const photonCyan = 0x38bdf8;
  const deepCyan = 0x0284c7;
  const cryoGold = 0xf59e0b;

  // 1. Многоуровневая композитная плита квантовой фабрики с оптической разметкой
  g.add(box(0.92, 0.03, 0.92, concrete, 0, 0.015, 0));
  g.add(box(0.86, 0.016, 0.86, deckSlab, 0, 0.034, 0));
  g.add(box(0.82, 0.008, 0.024, quantumViolet, 0, 0.044, -0.14, deepViolet));
  g.add(box(0.024, 0.008, 0.82, photonCyan, 0, 0.044, 0, deepCyan));

  // 2. Слева-сзади: криогенный блок сверхглубокого охлаждения с золотистым тепловым контуром
  g.add(box(0.26, 0.34, 0.44, wallWhite, -0.31, 0.21, -0.15));
  m_addAccentCap(g, -0.31, 0.39, -0.15, 0.28, 0.46, quantumViolet, deepViolet);
  for (const rz of [-0.3, -0.18, -0.06]) {
    g.add(box(0.022, 0.24, 0.026, steel, -0.444, 0.2, rz));
  }
  // Золотистый криостат на крыше левого крыла
  g.add(cyl(0.075, 0.085, 0.14, 16, cryoGold, -0.31, 0.47, -0.15, 0xd97706));
  g.add(cyl(0.088, 0.088, 0.022, 16, wallWhite, -0.31, 0.54, -0.15));

  // 3. Справа-сзади: лаборатория квантовой литографии с панорамным остеклением
  g.add(box(0.26, 0.3, 0.44, wallWhite, 0.31, 0.19, -0.15));
  m_addAccentCap(g, 0.31, 0.35, -0.15, 0.28, 0.46, photonCyan, deepCyan);
  g.add(box(0.18, 0.14, 0.024, 0xbae6fd, 0.31, 0.21, 0.075, photonCyan));

  // 4. По центру-сзади: центральная вакуумная квантовая камера с 4 пилонами и вращающимся ядром!
  g.add(cyl(0.2, 0.22, 0.12, 24, darkHull, 0, 0.1, -0.15));
  g.add(cyl(0.205, 0.205, 0.02, 24, quantumViolet, 0, 0.165, -0.15, deepViolet));

  // Вращающийся квантовый процессор-гироскоп внутри стеклянного купола (rotor)
  const rotor = new THREE.Group();
  rotor.position.set(0, 0.36, -0.15);

  const upperCrystal = cone(0.068, 0.11, 8, photonCyan, 0, 0.055, 0, deepCyan);
  const lowerCrystal = cone(0.068, 0.11, 8, quantumViolet, 0, -0.055, 0, deepViolet);
  lowerCrystal.rotation.x = Math.PI;
  rotor.add(upperCrystal, lowerCrystal);

  // Пересекающиеся орбитальные стабилизаторы вокруг кристалла
  rotor.add(cyl(0.125, 0.125, 0.014, 20, cryoGold, 0, 0, 0, 0xd97706));
  const vertRing = cyl(0.115, 0.115, 0.014, 20, photonCyan, 0, 0, 0, deepCyan);
  vertRing.rotation.x = Math.PI / 2;
  rotor.add(vertRing);

  g.add(rotor);
  g.userData.rotor = rotor;
  g.userData.rotorAxis = "y";

  // Прозрачная вакуумная камера-купол
  const glassMat = getGlassDomeMaterial(0xe9d5ff, deepViolet);
  const domeMesh = new THREE.Mesh(
    new THREE.SphereGeometry(0.19, 24, 16),
    glassMat,
  );
  domeMesh.position.set(0, 0.36, -0.15);
  g.add(domeMesh);

  // Четыре наклонных пилона-волновода, держащих верхний лазерный излучатель над камерой
  for (const [px, pz, rz, rx] of [
    [-0.17, -0.32, -0.24, 0.24],
    [0.17, -0.32, 0.24, 0.24],
    [-0.17, 0.02, -0.24, -0.24],
    [0.17, 0.02, 0.24, -0.24],
  ]) {
    const pylon = box(0.028, 0.56, 0.028, steel, px, 0.36, pz);
    pylon.rotation.z = rz;
    pylon.rotation.x = rx;
    g.add(pylon);
  }

  // Верхний оптический концентратор над куполом
  g.add(cyl(0.11, 0.13, 0.05, 18, wallWhite, 0, 0.63, -0.15));
  g.add(cyl(0.115, 0.115, 0.02, 18, quantumViolet, 0, 0.66, -0.15, deepViolet));
  g.add(cone(0.06, 0.1, 16, photonCyan, 0, 0.72, -0.15, deepCyan));

  // 5. Спереди: автоматизированный конвейер с 4 готовыми квантовыми ядрами в капсулах
  g.add(box(0.78, 0.045, 0.24, steel, 0, 0.062, 0.28));
  for (const cx of [-0.255, -0.085, 0.085, 0.255]) {
    g.add(box(0.12, 0.028, 0.17, darkHull, cx, 0.095, 0.28));
    g.add(cyl(0.044, 0.044, 0.11, 16, wallWhite, cx, 0.155, 0.28));
    g.add(
      cyl(0.048, 0.048, 0.032, 16, quantumViolet, cx, 0.155, 0.28, deepViolet),
    );
    g.add(cyl(0.03, 0.03, 0.02, 14, photonCyan, cx, 0.215, 0.28, deepCyan));
  }

  return 0.82;
}

function m_addAccentCap(g, x, y, z, w, d, color, emissive) {
  g.add(box(w, 0.034, d, color, x, y, z, emissive));
}
