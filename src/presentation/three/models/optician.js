import * as THREE from "three";
import { box, cyl, pitchedRoof, getGlassDomeMaterial } from "../meshPrimitives.js";

function buildMedievalOptician() {
  const m = new THREE.Group();
  const beam = 0x451a03;
  const oak = 0x78350f;
  const wall = 0xf8fafc;
  const roof = 0x0f766e;
  const darkRoof = 0x115e59;
  const brass = 0xd97706;
  const glass = 0xbae6fd;

  // 1. Мощёный дворик
  m.add(box(0.88, 0.03, 0.88, 0x94a3b8, 0, 0.015, 0));

  // 2. Двухэтажная мастерская оптиков с эркером (слева-сзади)
  m.add(box(0.56, 0.08, 0.48, 0x64748b, -0.1, 0.06, -0.12));
  m.add(box(0.52, 0.42, 0.44, wall, -0.1, 0.31, -0.12));
  for (const ky of [0.31, 0.51]) {
    m.add(box(0.54, 0.03, 0.46, beam, -0.1, ky, -0.12));
  }
  for (const dx of [-0.35, -0.1, 0.15]) {
    for (const dz of [-0.33, 0.09]) {
      m.add(box(0.03, 0.43, 0.03, beam, dx, 0.31, dz));
    }
  }
  m.add(pitchedRoof(0.6, 0.28, 0.52, roof, -0.1, 0.52, -0.12));
  m.add(box(0.03, 0.03, 0.54, beam, -0.1, 0.8, -0.12));

  // Дверь и большое светлое окно шлифовального зала
  m.add(box(0.11, 0.21, 0.025, oak, -0.24, 0.2, 0.105));
  m.add(box(0.18, 0.13, 0.025, glass, -0.02, 0.23, 0.105, 0x38bdf8));
  for (const dx of [-0.22, 0.02]) {
    m.add(box(0.1, 0.1, 0.025, 0xfef08a, dx, 0.41, 0.105, 0xf59e0b));
  }

  // 3. Обсерваторная башенка с куполом и подзорной трубой (справа-сзади)
  m.add(cyl(0.16, 0.18, 0.58, 14, wall, 0.28, 0.32, -0.14));
  m.add(cyl(0.175, 0.175, 0.03, 14, beam, 0.28, 0.61, -0.14));
  m.add(cyl(0.09, 0.165, 0.15, 14, darkRoof, 0.28, 0.7, -0.14));

  const telescope = cyl(0.022, 0.032, 0.28, 10, brass, 0.28, 0.74, -0.02);
  telescope.rotation.x = Math.PI / 2 - 0.35;
  m.add(telescope);

  // 4. Шлифовальный станок с ножным приводом и латунными оправами (слева спереди)
  m.add(box(0.28, 0.03, 0.18, oak, -0.22, 0.15, 0.28));
  for (const dx of [-0.33, -0.11]) {
    for (const dz of [0.21, 0.35]) {
      m.add(box(0.024, 0.12, 0.024, beam, dx, 0.08, dz));
    }
  }
  m.add(cyl(0.055, 0.055, 0.022, 12, glass, -0.26, 0.18, 0.28));
  m.add(cyl(0.06, 0.06, 0.014, 12, brass, -0.26, 0.178, 0.28));
  m.add(cyl(0.048, 0.048, 0.022, 12, glass, -0.14, 0.18, 0.28));

  // 5. Стойка с готовыми линзами и подзорными трубами (справа спереди)
  m.add(box(0.24, 0.03, 0.18, oak, 0.22, 0.045, 0.3));
  for (const lx of [0.16, 0.28]) {
    const lens = cyl(0.052, 0.052, 0.018, 12, glass, lx, 0.12, 0.3);
    lens.rotation.x = Math.PI / 2;
    m.add(lens);
  }

  return m;
}

function buildModernOptician(g) {
  const m = new THREE.Group();
  const concrete = 0x94a3b8;
  const deckSlab = 0xcbd5e1;
  const wallWhite = 0xf8fafc;
  const opticBlue = 0x0284c7;
  const brightCyan = 0x38bdf8;
  const steel = 0x334155;
  const darkIron = 0x1e293b;
  const brass = 0xd97706;
  const glass = 0xbae6fd;

  // 1. Многоуровневая бетонная плита оптико-механического завода
  m.add(box(0.92, 0.03, 0.92, concrete, 0, 0.015, 0));
  m.add(box(0.86, 0.016, 0.86, deckSlab, 0, 0.034, 0));

  // 2. Слева-сзади: чистый цех прецизионной механики с радиаторами и панорамным окном
  m.add(box(0.46, 0.38, 0.48, wallWhite, -0.18, 0.23, -0.15));
  m.add(box(0.48, 0.038, 0.5, opticBlue, -0.18, 0.43, -0.15));

  for (const rz of [-0.31, -0.19, -0.07]) {
    m.add(box(0.022, 0.26, 0.026, steel, -0.422, 0.22, rz));
  }
  m.add(box(0.32, 0.15, 0.024, glass, -0.18, 0.24, 0.095, brightCyan));

  // Верхний лазерный измерительный блок на левой крыше
  m.add(box(0.26, 0.11, 0.24, wallWhite, -0.22, 0.5, -0.2));
  m.add(box(0.28, 0.024, 0.26, brightCyan, -0.22, 0.565, -0.2, opticBlue));

  // 3. Справа-сзади: башня вакуумного напыления и полировки линз со стеклянным куполом!
  m.add(cyl(0.18, 0.2, 0.38, 20, wallWhite, 0.24, 0.23, -0.16));
  m.add(cyl(0.205, 0.205, 0.03, 20, opticBlue, 0.24, 0.43, -0.16));

  // Вращающийся полировально-центрирующий стол прецизионной оптики внутри купола (rotor)
  const rotor = new THREE.Group();
  rotor.position.set(0.24, 0.48, -0.16);
  rotor.add(cyl(0.13, 0.13, 0.022, 18, steel, 0, 0, 0));
  rotor.add(cyl(0.065, 0.065, 0.028, 16, brightCyan, 0, 0.02, 0, opticBlue));
  rotor.add(box(0.22, 0.018, 0.026, brass, 0, 0.035, 0));
  rotor.add(box(0.026, 0.018, 0.22, brass, 0, 0.035, 0));
  m.add(rotor);
  g.userData.rotor = rotor;
  g.userData.rotorAxis = "y";

  const domeMat = getGlassDomeMaterial(0xbae6fd, opticBlue);
  const domeMesh = new THREE.Mesh(
    new THREE.SphereGeometry(0.185, 20, 12, 0, Math.PI * 2, 0, Math.PI * 0.5),
    domeMat,
  );
  domeMesh.position.set(0.24, 0.445, -0.16);
  m.add(domeMesh);

  // Лазерный волновод между левым измерительным модулем и башней напыления
  const laserPipe = cyl(0.018, 0.018, 0.26, 10, brightCyan, 0.01, 0.5, -0.18);
  laserPipe.rotation.z = Math.PI / 2;
  m.add(laserPipe);

  // 4. Слева спереди: криогенная камера просветляющих покрытий
  m.add(box(0.32, 0.05, 0.22, steel, -0.23, 0.065, 0.27));
  const chamber = cyl(0.078, 0.078, 0.24, 16, wallWhite, -0.23, 0.155, 0.27);
  chamber.rotation.z = Math.PI / 2;
  m.add(chamber);
  const chamberRing = cyl(0.083, 0.083, 0.032, 16, brightCyan, -0.23, 0.155, 0.27, opticBlue);
  chamberRing.rotation.z = Math.PI / 2;
  m.add(chamberRing);

  // 5. Справа спереди: стенд-кассета с крупными просветлёнными линзами в оправах
  m.add(box(0.42, 0.045, 0.22, steel, 0.19, 0.062, 0.28));
  for (const lx of [0.07, 0.19, 0.31]) {
    const rim = cyl(0.068, 0.068, 0.028, 16, darkIron, lx, 0.145, 0.28);
    rim.rotation.x = Math.PI / 2;
    m.add(rim);
    const lens = cyl(0.056, 0.056, 0.032, 16, glass, lx, 0.145, 0.28, brightCyan);
    lens.rotation.x = Math.PI / 2;
    m.add(lens);
  }

  return m;
}

export function buildOptician(g) {
  const medieval = buildMedievalOptician();
  const modern = buildModernOptician(g);
  modern.visible = false;

  g.add(medieval, modern);
  g.userData.eraModels = {
    medieval,
    industrial: medieval,
    modern,
  };

  return 0.88;
}
