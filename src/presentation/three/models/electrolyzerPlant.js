import * as THREE from "three";
import { box, cyl, getGlassDomeMaterial } from "../meshPrimitives.js";

export function buildElectrolyzerPlant(g) {
  const concrete = 0x94a3b8;
  const deckSlab = 0xcbd5e1;
  const wallWhite = 0xf8fafc;
  const hydroCyan = 0x38bdf8;
  const deepCyan = 0x0284c7;
  const steel = 0x334155;
  const darkIron = 0x1e293b;
  const copper = 0xd97706;

  // 1. Многоуровневый фундамент и технологическая плита комплекса
  g.add(box(0.92, 0.03, 0.92, concrete, 0, 0.015, 0));
  g.add(box(0.86, 0.016, 0.86, deckSlab, 0, 0.034, 0));

  // 2. Слева-сзади: ступенчатый корпус выпрямительной подстанции с радиаторными рёбрами
  g.add(box(0.34, 0.34, 0.44, wallWhite, -0.24, 0.21, -0.17));
  g.add(box(0.36, 0.036, 0.46, hydroCyan, -0.24, 0.39, -0.17, deepCyan));

  // Вертикальные ребра теплоотвода на левом торце подстанции
  for (const rz of [-0.31, -0.21, -0.11, -0.01]) {
    g.add(box(0.024, 0.26, 0.028, steel, -0.422, 0.2, rz));
  }
  // Панорамное окно диспетчерской спереди подстанции
  g.add(box(0.22, 0.13, 0.024, 0xbae6fd, -0.24, 0.23, 0.056, hydroCyan));

  // Силовые медные шинопроводы, идущие с подстанции на каскад электролизёров
  for (const sz of [-0.24, -0.12]) {
    const busbar = cyl(0.012, 0.012, 0.26, 8, copper, -0.06, 0.35, sz);
    busbar.rotation.z = Math.PI / 2;
    g.add(busbar);
  }

  // 3. Вращающаяся крышная турбина-градирня на подстанции (анимация через rotor)
  g.add(cyl(0.095, 0.105, 0.05, 16, steel, -0.24, 0.43, -0.17));
  g.add(cyl(0.082, 0.082, 0.054, 16, darkIron, -0.24, 0.432, -0.17));

  const rotor = new THREE.Group();
  rotor.position.set(-0.24, 0.465, -0.17);
  rotor.add(cyl(0.02, 0.02, 0.018, 10, wallWhite, 0, 0, 0));
  rotor.add(box(0.145, 0.01, 0.022, hydroCyan, 0, 0, 0, deepCyan));
  rotor.add(box(0.022, 0.01, 0.145, hydroCyan, 0, 0, 0, deepCyan));
  g.add(rotor);
  g.userData.rotor = rotor;
  g.userData.rotorAxis = "y";

  // 4. По центру-сзади: открытый каскад из 4 прозрачных мембранных электролизёров
  g.add(box(0.32, 0.05, 0.44, steel, 0.1, 0.065, -0.17));
  const glassMat = getGlassDomeMaterial(0xbae6fd, deepCyan);

  for (const [cx, cz] of [
    [0.03, -0.27],
    [0.17, -0.27],
    [0.03, -0.07],
    [0.17, -0.07],
  ]) {
    // Нижний и верхний стальные фланцы ячейки
    g.add(cyl(0.054, 0.058, 0.04, 14, steel, cx, 0.11, cz));
    g.add(cyl(0.056, 0.056, 0.035, 14, wallWhite, cx, 0.41, cz));
    g.add(cyl(0.06, 0.06, 0.018, 14, hydroCyan, cx, 0.432, cz, deepCyan));

    // Светящийся плазменно-голубой электродный стержень внутри колбы
    g.add(cyl(0.018, 0.018, 0.26, 10, hydroCyan, cx, 0.26, cz, deepCyan));

    // Прозрачная стеклянная колонна электролизёра
    const vessel = new THREE.Mesh(
      new THREE.CylinderGeometry(0.048, 0.048, 0.27, 14),
      glassMat,
    );
    vessel.position.set(cx, 0.26, cz);
    g.add(vessel);
  }

  // Верхний газосборный коллектор-мост над электролизёрами
  g.add(box(0.28, 0.032, 0.34, steel, 0.1, 0.46, -0.17));
  const gasHeader = cyl(0.02, 0.02, 0.36, 10, hydroCyan, 0.1, 0.495, -0.17);
  gasHeader.rotation.x = Math.PI / 2;
  g.add(gasHeader);

  // 5. Справа-сзади: сферический газгольдер водорода H2 на ажурных опорах
  const sphereGeo = new THREE.SphereGeometry(0.115, 20, 16);
  const sphereMat = new THREE.MeshStandardMaterial({
    color: wallWhite,
    roughness: 0.32,
    metalness: 0.15,
  });
  const sphere = new THREE.Mesh(sphereGeo, sphereMat);
  sphere.position.set(0.35, 0.25, -0.17);
  g.add(sphere);

  // Экваториальное неоновое кольцо и 4 опорные стойки газгольдера
  g.add(cyl(0.12, 0.12, 0.022, 20, hydroCyan, 0.35, 0.25, -0.17, deepCyan));
  for (const [lx, lz] of [
    [-0.06, -0.06],
    [0.06, -0.06],
    [-0.06, 0.06],
    [0.06, 0.06],
  ]) {
    g.add(box(0.018, 0.2, 0.018, steel, 0.35 + lx, 0.14, -0.17 + lz));
  }
  // Труба от коллектора электролизёров к сферическому газгольдеру
  const spherePipe = cyl(0.018, 0.018, 0.22, 10, steel, 0.26, 0.36, -0.17);
  spherePipe.rotation.z = Math.PI / 2;
  g.add(spherePipe);

  // 6. Слева спереди: открытый бассейн-градирня деионизированной воды с подающей трубой
  g.add(box(0.32, 0.07, 0.24, wallWhite, -0.25, 0.075, 0.28));
  g.add(box(0.26, 0.02, 0.18, hydroCyan, -0.25, 0.105, 0.28, deepCyan));
  const waterFeed = cyl(0.015, 0.015, 0.24, 8, steel, -0.14, 0.13, 0.12);
  waterFeed.rotation.x = 0.45;
  g.add(waterFeed);

  // 7. Справа спереди: рампа отгрузки криогенных баллонов H2 в ложементах
  g.add(box(0.46, 0.045, 0.24, steel, 0.19, 0.062, 0.28));
  for (const bx of [0.04, 0.19, 0.34]) {
    g.add(box(0.09, 0.03, 0.18, darkIron, bx, 0.095, 0.28));
    const tank = cyl(0.04, 0.04, 0.18, 14, wallWhite, bx, 0.135, 0.28);
    tank.rotation.x = Math.PI / 2;
    g.add(tank);

    const band = cyl(0.043, 0.043, 0.032, 14, hydroCyan, bx, 0.135, 0.28);
    band.rotation.x = Math.PI / 2;
    g.add(band);
  }

  return 0.62;
}
