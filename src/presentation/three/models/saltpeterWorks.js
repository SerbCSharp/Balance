import * as THREE from "three";
import { box, cyl, pitchedRoof } from "../meshPrimitives.js";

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

function buildModernSaltpeterWorks() {
  const m = new THREE.Group();
  const concrete = 0x64748b;
  const deck = 0xcbd5e1;
  const brick = 0x991b1b;
  const steel = 0x334155;
  const iron = 0x1e293b;
  const accentGreen = 0x15803d;
  const sackWhite = 0xf8fafc;

  // 1. Бетонный двор цеха синтеза селитры
  m.add(box(0.88, 0.03, 0.88, concrete, 0, 0.015, 0));

  // 2. Кирпично-стальной корпус нейтрализации и кристаллизации (слева-сзади)
  m.add(box(0.54, 0.38, 0.48, brick, -0.14, 0.21, -0.12));
  m.add(box(0.56, 0.04, 0.5, accentGreen, -0.14, 0.4, -0.12));
  m.add(pitchedRoof(0.58, 0.18, 0.52, steel, -0.14, 0.42, -0.12));

  for (const dx of [-0.26, -0.02]) {
    m.add(box(0.13, 0.14, 0.025, 0xbae6fd, dx, 0.28, 0.125, 0x38bdf8));
  }

  // 3. Абсорбционная колонна и резервуар-кристаллизатор с трубопроводом (справа-сзади)
  m.add(cyl(0.075, 0.085, 0.64, 14, deck, 0.27, 0.34, -0.18));
  m.add(cyl(0.088, 0.088, 0.024, 14, accentGreen, 0.27, 0.52, -0.18));
  m.add(cyl(0.095, 0.095, 0.34, 14, steel, 0.37, 0.19, 0.02));

  const pipe = cyl(0.02, 0.02, 0.24, 8, iron, 0.16, 0.46, -0.16);
  pipe.rotation.z = Math.PI / 2;
  m.add(pipe);

  // 4. Паллеты с белыми мешками гранулированной селитры (спереди)
  m.add(box(0.46, 0.025, 0.18, deck, -0.06, 0.04, 0.31));
  for (const [sx, sy] of [
    [-0.2, 0.085],
    [-0.06, 0.085],
    [0.08, 0.085],
    [-0.13, 0.14],
    [0.01, 0.14],
  ]) {
    m.add(box(0.11, 0.05, 0.13, sackWhite, sx, sy, 0.31));
  }

  return m;
}

export function buildSaltpeterWorks(g) {
  const medieval = buildMedievalSaltpeterWorks();
  const modern = buildModernSaltpeterWorks();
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

  return 0.72;
}
