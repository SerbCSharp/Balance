import * as THREE from "three";
import {
  box,
  cyl,
  cone,
  pitchedRoof,
  getGlassDomeMaterial,
} from "../meshPrimitives.js";

let crownGeo = null;
const crownMats = new Map();

function addCampusTree(parent, x, y, z, scale = 1, color = 0x16a34a) {
  if (!crownGeo) {
    crownGeo = new THREE.IcosahedronGeometry(0.048, 1);
    crownGeo.userData.shared = true;
  }
  let mat = crownMats.get(color);
  if (!mat) {
    mat = new THREE.MeshStandardMaterial({ color, roughness: 0.85 });
    mat.userData.shared = true;
    crownMats.set(color, mat);
  }
  parent.add(
    cyl(0.007 * scale, 0.011 * scale, 0.032 * scale, 6, 0x78350f, x, y + 0.016 * scale, z),
  );
  const crown = new THREE.Mesh(crownGeo, mat);
  crown.position.set(x, y + 0.058 * scale, z);
  crown.scale.set(scale, scale * 0.86, scale);
  parent.add(crown);
}

function buildMedievalUniversity() {
  const m = new THREE.Group();
  const wall = 0xf8fafc;
  const trim = 0x94a3b8;
  const stone = 0x64748b;
  const roof = 0x1e40af;
  const darkRoof = 0x1e3a8a;
  const copper = 0x0d9488;
  const gold = 0xf59e0b;

  // 1. Мощёный двор и цоколь
  m.add(box(0.9, 0.03, 0.9, 0xcbd5e1, 0, 0.015, 0));
  m.add(box(0.84, 0.08, 0.56, trim, 0.02, 0.06, -0.1));

  // 2. Главный аудиторный корпус с пилястрами и высокими окнами
  m.add(box(0.8, 0.42, 0.52, wall, 0.02, 0.31, -0.1));
  m.add(box(0.84, 0.035, 0.56, trim, 0.02, 0.52, -0.1));
  for (const dx of [-0.34, -0.1, 0.14, 0.38]) {
    m.add(box(0.045, 0.43, 0.55, trim, dx, 0.31, -0.1));
  }
  for (const dx of [-0.22, 0.26]) {
    m.add(box(0.09, 0.2, 0.025, 0xfef08a, dx, 0.31, 0.165, gold));
  }

  m.add(pitchedRoof(0.86, 0.26, 0.58, roof, 0.02, 0.54, -0.1));

  // 3. Портик с фронтоном и ступенями по центру
  m.add(box(0.26, 0.03, 0.1, stone, 0.02, 0.045, 0.21));
  for (const dx of [-0.08, 0.12]) {
    m.add(cyl(0.02, 0.022, 0.26, 8, wall, dx, 0.19, 0.2));
  }
  m.add(box(0.12, 0.22, 0.025, 0x78350f, 0.02, 0.17, 0.162));
  m.add(pitchedRoof(0.28, 0.11, 0.12, darkRoof, 0.02, 0.33, 0.2));

  // 4. Барабан обсерватории, патинированный купол и шпиль
  m.add(cyl(0.21, 0.23, 0.22, 16, wall, 0.06, 0.69, -0.1));
  for (let i = 0; i < 6; i++) {
    const a = (i * Math.PI) / 3;
    m.add(
      box(
        0.045,
        0.09,
        0.045,
        0x1e293b,
        0.06 + Math.cos(a) * 0.2,
        0.7,
        -0.1 + Math.sin(a) * 0.2,
      ),
    );
  }
  m.add(cyl(0.16, 0.225, 0.13, 16, copper, 0.06, 0.86, -0.1));
  m.add(cone(0.16, 0.14, 16, copper, 0.06, 0.99, -0.1));
  m.add(cyl(0.012, 0.014, 0.12, 6, gold, 0.06, 1.11, -0.1));

  // 5. Угловая башня с часами (слева спереди)
  m.add(box(0.22, 0.62, 0.22, wall, -0.3, 0.34, 0.1));
  m.add(box(0.25, 0.03, 0.25, trim, -0.3, 0.65, 0.1));
  const clock = cyl(0.055, 0.055, 0.02, 12, 0xfef08a, -0.3, 0.52, 0.212);
  clock.rotation.x = Math.PI / 2;
  m.add(clock);
  const spire = cone(0.16, 0.28, 4, darkRoof, -0.3, 0.8, 0.1);
  spire.rotation.y = Math.PI / 4;
  m.add(spire);

  // 6. Дворик со сквером и армиллярной сферой (справа спереди)
  m.add(box(0.26, 0.03, 0.2, 0x65a30d, 0.27, 0.035, 0.3));
  g_addArmillary(m, trim, gold);

  return m;
}

function g_addArmillary(m, trim, gold) {
  m.add(cyl(0.045, 0.055, 0.11, 8, trim, 0.27, 0.1, 0.3));
  const ring1 = cyl(0.065, 0.065, 0.014, 14, gold, 0.27, 0.2, 0.3);
  ring1.rotation.x = 0.55;
  m.add(ring1);
  const ring2 = cyl(0.065, 0.065, 0.014, 14, gold, 0.27, 0.2, 0.3);
  ring2.rotation.z = Math.PI / 2 - 0.35;
  m.add(ring2);
}

function buildFuturisticUniversity(g) {
  const m = new THREE.Group();
  const concrete = 0x94a3b8;
  const deckStone = 0xe2e8f0;
  const wallWhite = 0xf8fafc;
  const steel = 0x334155;
  const violet = 0xa855f7;
  const deepViolet = 0x7e22ce;
  const cyan = 0x38bdf8;
  const deepCyan = 0x0284c7;
  const gold = 0xf59e0b;
  const lawnGreen = 0x4ade80;
  const treeGreen = 0x16a34a;
  const treeDark = 0x15803d;

  // 1. Многоуровневая площадь кампуса с парадной лестницей и разметкой
  m.add(box(0.92, 0.03, 0.92, concrete, 0, 0.015, 0));
  m.add(box(0.86, 0.016, 0.86, deckStone, 0, 0.034, 0));
  m.add(box(0.84, 0.046, 0.52, wallWhite, 0, 0.06, -0.14));

  // 2. Главный центральный корпус со стеклянным фасадом и меридиональными пилястрами
  m.add(box(0.58, 0.38, 0.44, wallWhite, 0, 0.27, -0.15));
  m.add(box(0.6, 0.042, 0.46, violet, 0, 0.468, -0.15, deepViolet));
  m.add(box(0.46, 0.2, 0.026, 0xbae6fd, 0, 0.26, 0.075, cyan));

  for (const dx of [-0.24, -0.08, 0.08, 0.24]) {
    m.add(box(0.022, 0.39, 0.47, steel, dx, 0.27, -0.15));
  }

  // 3. Два симметричных лабораторных флигеля (П-образный парадный двор!)
  for (const sx of [-0.33, 0.33]) {
    m.add(box(0.2, 0.28, 0.58, wallWhite, sx, 0.21, -0.05));
    m.add(box(0.22, 0.032, 0.6, cyan, sx, 0.36, -0.05, deepCyan));
    // Торцевые панорамные окна крыльев, выходящие на площадь
    m.add(box(0.13, 0.14, 0.024, 0xbae6fd, sx, 0.21, 0.245, cyan));
    // Внутренние галерейные окна, смотрящие во двор
    const innerX = sx > 0 ? sx - 0.102 : sx + 0.102;
    m.add(box(0.02, 0.13, 0.26, 0xbae6fd, innerX, 0.21, 0.06, cyan));
  }

  // На левом крыле — массив солнечных панелей и квантовый ретранслятор связи
  const solar = box(0.15, 0.014, 0.38, 0x1e3a8a, -0.33, 0.39, -0.06, 0x2563eb);
  solar.rotation.z = 0.2;
  m.add(solar);
  m.add(cyl(0.014, 0.02, 0.1, 8, steel, -0.33, 0.42, 0.16));
  const dish = cyl(0.055, 0.015, 0.024, 14, wallWhite, -0.33, 0.48, 0.16);
  dish.rotation.x = 0.55;
  m.add(dish);

  // На правом крыле — зелёная терраса-сад с деревьями
  m.add(box(0.17, 0.018, 0.48, lawnGreen, 0.33, 0.38, -0.05));
  addCampusTree(m, 0.33, 0.388, -0.18, 0.72, treeDark);
  addCampusTree(m, 0.33, 0.388, 0.08, 0.65, treeGreen);

  // 4. Центральный купол голографического симулятора с двойным гироскопом-кристаллом (rotor)
  m.add(cyl(0.22, 0.24, 0.05, 24, steel, 0, 0.51, -0.15));
  m.add(cyl(0.23, 0.23, 0.02, 24, cyan, 0, 0.54, -0.15, deepCyan));

  const rotor = new THREE.Group();
  rotor.position.set(0, 0.65, -0.15);

  const upperCrystal = cone(0.065, 0.11, 8, cyan, 0, 0.055, 0, deepCyan);
  const lowerCrystal = cone(0.065, 0.11, 8, violet, 0, -0.055, 0, deepViolet);
  lowerCrystal.rotation.x = Math.PI;
  rotor.add(upperCrystal, lowerCrystal);

  // Пересекающиеся золотисто-бирюзовые орбитальные кольца внутри купола
  rotor.add(cyl(0.125, 0.125, 0.014, 22, gold, 0, 0, 0, 0xd97706));
  const tiltRing = cyl(0.115, 0.115, 0.014, 22, cyan, 0, 0, 0, deepCyan);
  tiltRing.rotation.x = 0.75;
  rotor.add(tiltRing);

  m.add(rotor);
  g.userData.rotor = rotor;
  g.userData.rotorAxis = "y";

  const domeMat = getGlassDomeMaterial(0xbae6fd, deepCyan);
  const domeGeo = new THREE.SphereGeometry(
    0.215,
    24,
    14,
    0,
    Math.PI * 2,
    0,
    Math.PI * 0.5,
  );
  const domeMesh = new THREE.Mesh(domeGeo, domeMat);
  domeMesh.position.set(0, 0.54, -0.15);
  m.add(domeMesh);

  // Ажурные меридиональные рёбра-дуги поверх стеклянного купола
  for (let i = 0; i < 4; i++) {
    const rib = new THREE.Mesh(
      new THREE.TorusGeometry(0.217, 0.007, 6, 20, Math.PI),
      new THREE.MeshStandardMaterial({ color: violet, roughness: 0.4 }),
    );
    rib.position.set(0, 0.54, -0.15);
    rib.rotation.y = (i * Math.PI) / 4;
    m.add(rib);
  }

  // 5. Парадный входной атриум со стеклянным порталом и ступенями
  m.add(box(0.24, 0.2, 0.12, wallWhite, 0, 0.16, 0.12));
  m.add(box(0.26, 0.026, 0.14, violet, 0, 0.265, 0.12, deepViolet));
  m.add(box(0.16, 0.14, 0.024, 0xbae6fd, 0, 0.14, 0.184, cyan));
  m.add(box(0.22, 0.022, 0.07, deckStone, 0, 0.052, 0.21));

  // 6. Центральный био-фонтан и парковые газоны с раскидистыми деревьями во дворе
  m.add(cyl(0.095, 0.105, 0.032, 20, deckStone, 0, 0.056, 0.31));
  m.add(cyl(0.078, 0.078, 0.036, 20, cyan, 0, 0.058, 0.31, deepCyan));
  m.add(cyl(0.016, 0.022, 0.075, 12, wallWhite, 0, 0.095, 0.31));
  m.add(cyl(0.032, 0.01, 0.024, 12, cyan, 0, 0.132, 0.31, deepCyan));

  for (const sx of [-0.28, 0.28]) {
    m.add(box(0.24, 0.022, 0.16, lawnGreen, sx, 0.05, 0.34));
    addCampusTree(m, sx - 0.04, 0.058, 0.34, 0.85, treeDark);
    addCampusTree(m, sx + 0.05, 0.058, 0.33, 0.72, treeGreen);
  }

  return m;
}

export function buildUniversity(g) {
  const medieval = buildMedievalUniversity();
  const futuristic = buildFuturisticUniversity(g);
  futuristic.visible = false;

  g.add(medieval, futuristic);
  g.userData.eraModels = {
    medieval,
    industrial: medieval,
    modern: medieval,
    futuristic,
  };

  return 1.2;
}
