import * as THREE from "three";
import { box, cyl, cone, pitchedRoof, getGlassDomeMaterial } from "../meshPrimitives.js";

function buildMedievalSaltpeterWorks() {
  const m = new THREE.Group();
  const beam = 0x451a03;
  const oak = 0x78350f;
  const plank = 0x92400e;
  const stone = 0x64748b;
  const roof = 0x65a30d;
  const darkRoof = 0x4d7c0f;

  // 1. Утрамбованный двор варницы
  m.add(box(0.88, 0.03, 0.88, 0x78716c, 0, 0.015, 0));

  // 2. Сарай хранения золы и селитры (слева-сзади)
  m.add(box(0.48, 0.07, 0.44, stone, -0.16, 0.055, -0.14));
  m.add(box(0.44, 0.3, 0.4, 0xfef3c7, -0.16, 0.24, -0.14));
  for (const ky of [0.24, 0.38]) {
    m.add(box(0.46, 0.028, 0.42, beam, -0.16, ky, -0.14));
  }
  for (const dx of [-0.37, -0.16, 0.05]) {
    for (const dz of [-0.33, 0.05]) {
      m.add(box(0.028, 0.31, 0.028, beam, dx, 0.24, dz));
    }
  }
  m.add(pitchedRoof(0.52, 0.24, 0.48, roof, -0.16, 0.39, -0.14));
  m.add(box(0.03, 0.03, 0.5, beam, -0.16, 0.63, -0.14));
  m.add(box(0.11, 0.2, 0.024, oak, -0.24, 0.19, 0.065));
  m.add(box(0.09, 0.09, 0.024, 0xfef08a, -0.05, 0.3, 0.065, 0xf59e0b));

  // 3. Вмурованный выпарной котёл с топкой и трубой (справа-сзади)
  m.add(box(0.32, 0.16, 0.32, 0x991b1b, 0.25, 0.11, -0.14));
  m.add(box(0.12, 0.08, 0.03, 0xf97316, 0.25, 0.09, 0.022, 0xef4444));
  m.add(cyl(0.135, 0.12, 0.14, 12, 0x334155, 0.25, 0.23, -0.14));
  m.add(cyl(0.115, 0.115, 0.01, 12, 0xe0f2fe, 0.25, 0.302, -0.14));
  m.add(box(0.1, 0.44, 0.1, 0x7f1d1d, 0.35, 0.38, -0.24));
  m.add(box(0.125, 0.03, 0.125, stone, 0.35, 0.61, -0.24));

  // 4. Выщелачивающий чан с щёлоком (по центру)
  m.add(cyl(0.095, 0.085, 0.15, 12, oak, 0.02, 0.1, 0.18));
  m.add(cyl(0.098, 0.098, 0.016, 12, 0x334155, 0.02, 0.07, 0.18));
  m.add(cyl(0.082, 0.082, 0.01, 12, 0xa8a29e, 0.02, 0.178, 0.18));

  // 5. Селитряная бурта под навесом (слева спереди)
  for (const dx of [-0.38, -0.12]) {
    for (const dz of [0.16, 0.38]) {
      m.add(box(0.024, 0.24, 0.024, beam, dx, 0.14, dz));
    }
  }
  m.add(pitchedRoof(0.32, 0.1, 0.28, darkRoof, -0.25, 0.26, 0.27));
  m.add(box(0.22, 0.08, 0.16, 0x57534e, -0.25, 0.07, 0.27));
  m.add(box(0.18, 0.035, 0.12, 0xd6d3d1, -0.25, 0.12, 0.27));

  // 6. Кристаллизационный лоток с белой селитрой и поленница (справа спереди)
  m.add(box(0.24, 0.07, 0.18, plank, 0.24, 0.065, 0.22));
  m.add(box(0.2, 0.04, 0.14, 0xf8fafc, 0.24, 0.105, 0.22));
  m.add(box(0.12, 0.035, 0.09, 0xffffff, 0.24, 0.135, 0.22));

  m.add(box(0.22, 0.09, 0.11, oak, 0.24, 0.075, 0.37));
  m.add(box(0.2, 0.018, 0.12, beam, 0.24, 0.125, 0.37));

  return m;
}

function buildModernSaltpeterWorks(g) {
  const m = new THREE.Group();
  const concrete = 0x94a3b8;
  const deckSlab = 0xcbd5e1;
  const wallWhite = 0xf8fafc;
  const silver = 0xcbd5e1;
  const steel = 0x334155;
  const darkIron = 0x1e293b;
  const accentEmerald = 0x10b981;
  const darkEmerald = 0x047857;
  const brightMint = 0x34d399;

  // 1. Многоуровневая бетонная плита цеха синтеза селитры
  m.add(box(0.92, 0.03, 0.92, concrete, 0, 0.015, 0));
  m.add(box(0.86, 0.016, 0.86, deckSlab, 0, 0.034, 0));

  // 2. Слева-сзади: ступенчатый воздухоразделительный блок с радиаторами и вращающимся турбодетандером
  m.add(box(0.34, 0.34, 0.44, wallWhite, -0.24, 0.21, -0.17));
  m.add(box(0.36, 0.036, 0.46, accentEmerald, -0.24, 0.39, -0.17, darkEmerald));

  for (const rz of [-0.31, -0.2, -0.09]) {
    m.add(box(0.022, 0.24, 0.026, steel, -0.422, 0.2, rz));
  }
  m.add(box(0.22, 0.13, 0.024, 0xbae6fd, -0.24, 0.23, 0.055, 0x38bdf8));

  // Вращающийся турбодетандер азотного воздухозаборника на крыше (rotor)
  m.add(cyl(0.085, 0.095, 0.045, 16, steel, -0.24, 0.43, -0.17));
  m.add(cyl(0.072, 0.072, 0.048, 16, darkIron, -0.24, 0.432, -0.17));
  const rotor = new THREE.Group();
  rotor.position.set(-0.24, 0.465, -0.17);
  rotor.add(cyl(0.02, 0.02, 0.016, 10, wallWhite, 0, 0, 0));
  rotor.add(box(0.135, 0.01, 0.022, brightMint, 0, 0, 0, darkEmerald));
  rotor.add(box(0.022, 0.01, 0.135, brightMint, 0, 0, 0, darkEmerald));
  m.add(rotor);
  g.userData.rotor = rotor;
  g.userData.rotorAxis = "y";

  // 3. По центру-сзади: две прозрачные колонны кристаллизации нитратов со светящимися стержнями
  m.add(box(0.28, 0.05, 0.44, steel, 0.08, 0.065, -0.17));
  const glassMat = getGlassDomeMaterial(0xa7f3d0, darkEmerald);

  for (const cz of [-0.27, -0.07]) {
    m.add(cyl(0.054, 0.058, 0.04, 14, steel, 0.08, 0.11, cz));
    m.add(cyl(0.056, 0.056, 0.035, 14, wallWhite, 0.08, 0.45, cz));
    m.add(
      cyl(0.06, 0.06, 0.018, 14, accentEmerald, 0.08, 0.472, cz, darkEmerald),
    );
    m.add(
      cyl(0.022, 0.022, 0.3, 10, brightMint, 0.08, 0.28, cz, darkEmerald),
    );

    const vessel = new THREE.Mesh(
      new THREE.CylinderGeometry(0.048, 0.048, 0.32, 14),
      glassMat,
    );
    vessel.position.set(0.08, 0.28, cz);
    m.add(vessel);
  }

  // Верхний трубопровод подачи азота из воздухоразделителя в кристаллизаторы
  const n2Pipe = cyl(0.018, 0.018, 0.24, 10, accentEmerald, -0.06, 0.36, -0.17);
  n2Pipe.rotation.z = Math.PI / 2;
  m.add(n2Pipe);

  // 4. Справа-сзади: сферический криогенный ресивер жидкого азота и абсорбционная башня
  const sphere = new THREE.Mesh(
    new THREE.SphereGeometry(0.11, 18, 14),
    new THREE.MeshStandardMaterial({ color: wallWhite, roughness: 0.35 }),
  );
  sphere.position.set(0.33, 0.23, -0.25);
  m.add(sphere);
  m.add(cyl(0.115, 0.115, 0.022, 18, accentEmerald, 0.33, 0.23, -0.25, darkEmerald));
  for (const [lx, lz] of [
    [-0.055, -0.055],
    [0.055, -0.055],
    [-0.055, 0.055],
    [0.055, 0.055],
  ]) {
    m.add(box(0.016, 0.17, 0.016, steel, 0.33 + lx, 0.125, -0.25 + lz));
  }

  m.add(cyl(0.072, 0.078, 0.48, 16, silver, 0.33, 0.28, -0.03));
  m.add(cone(0.08, 0.09, 16, accentEmerald, 0.33, 0.565, -0.03));
  m.add(cyl(0.082, 0.082, 0.024, 16, brightMint, 0.33, 0.42, -0.03, darkEmerald));

  // 5. Спереди: конвейер фасовки и штабель герметичных мешков селитры
  m.add(box(0.76, 0.045, 0.22, steel, 0, 0.062, 0.28));
  for (const [sx, sy] of [
    [-0.24, 0.11],
    [-0.08, 0.11],
    [0.08, 0.11],
    [0.24, 0.11],
    [-0.16, 0.16],
    [0.0, 0.16],
    [0.16, 0.16],
  ]) {
    m.add(box(0.12, 0.045, 0.15, wallWhite, sx, sy, 0.28));
    m.add(box(0.125, 0.012, 0.155, accentEmerald, sx, sy, 0.28, darkEmerald));
  }

  return m;
}

export function buildSaltpeterWorks(g) {
  const medieval = buildMedievalSaltpeterWorks();
  const modern = buildModernSaltpeterWorks(g);
  modern.visible = false;

  g.add(medieval, modern);
  g.userData.eraModels = {
    medieval,
    industrial: modern,
    modern,
  };
  g.userData.eraChimneys = {
    medieval: [{ x: 0.35, y: 0.65, z: -0.24, color: "light" }],
    industrial: [],
    modern: [],
  };
  g.userData.chimneys = g.userData.eraChimneys.medieval;

  return 0.78;
}
