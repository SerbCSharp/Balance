import * as THREE from "three";
import {
  box,
  cyl,
  cone,
  pitchedRoof,
  romanArch,
  tiledRoof,
} from "../meshPrimitives.js";

const _glassGlowGeoCache = new Map();

function solidArchGlow(innerR, legH, depth, color, emissive, x, y, z) {
  const key = `glass_glow_${innerR}_${legH}_${depth}`;
  let geo = _glassGlowGeoCache.get(key);
  if (!geo) {
    const shape = new THREE.Shape();
    shape.moveTo(-innerR, 0);
    shape.lineTo(-innerR, legH);
    shape.absarc(0, legH, innerR, Math.PI, 0, true);
    shape.lineTo(innerR, 0);
    shape.closePath();

    geo = new THREE.ExtrudeGeometry(shape, {
      depth,
      bevelEnabled: false,
      curveSegments: 14,
    });
    geo.translate(0, 0, -depth / 2);
    _glassGlowGeoCache.set(key, geo);
  }

  const mat = new THREE.MeshStandardMaterial({
    color,
    emissive,
    emissiveIntensity: 0.55,
    roughness: 0.35,
  });
  const mesh = new THREE.Mesh(geo, mat);
  mesh.position.set(x, y, z);
  return mesh;
}

function buildMedievalGlassworks() {
  // Архитектура II эпохи (Ренессанс — Муранская стеклодувная мастерская fornace da vetro XVI века, Группа Б)
  const m = new THREE.Group();
  const darkWood = 0x451a03;
  const oakWood = 0x78350f;
  const warmTimber = 0x92400e;
  const freshCut = 0xfde68a;
  const stone = 0x64748b;
  const darkStone = 0x475569;
  const lightStone = 0x94a3b8;
  const travertine = 0xcbd5e1;
  const brick = 0x991b1b;
  const darkBrick = 0x7f1d1d;
  const limePlaster = 0xfef3c7;
  const coppiTile = 0xb91c1c;
  const coppiDark = 0x991b1b;
  const fireOrange = 0xf97316;
  const fireGold = 0xfef08a;
  const sandGold = 0xeab308;
  const glass = 0xbae6fd;
  const glassCyan = 0x38bdf8;
  const glassTeal = 0x0d9488;
  const iron = 0x1e293b;

  // 1. Булыжно-каменный двор мастерской с поребриком
  m.add(box(0.9, 0.03, 0.9, darkStone, 0, 0.015, 0));
  m.add(box(0.84, 0.01, 0.84, lightStone, 0, 0.035, 0));

  // 2. Ремесленное здание стеклодувной мастерской (фахверковые стойки вынесены на 2 мм без Z-fighting)
  const hx = -0.2;
  const hz = -0.17;

  m.add(box(0.4, 0.05, 0.4, darkStone, hx, 0.065, hz));
  m.add(box(0.36, 0.19, 0.36, stone, hx, 0.185, hz));

  m.add(box(0.39, 0.024, 0.39, travertine, hx, 0.292, hz));

  m.add(box(0.36, 0.2, 0.36, limePlaster, hx, 0.404, hz));
  for (const dx of [hx - 0.17, hx + 0.17]) {
    for (const dz of [hz - 0.17, hz + 0.17]) {
      m.add(box(0.024, 0.2, 0.024, darkWood, dx, 0.404, dz));
    }
  }
  m.add(box(0.39, 0.022, 0.38, travertine, hx, 0.515, hz));

  m.add(pitchedRoof(0.364, 0.165, 0.364, limePlaster, hx, 0.526, hz));
  m.add(tiledRoof(0.42, 0.19, 0.42, coppiTile, coppiDark, hx, 0.526, hz));
  for (const cx of [hx - 0.13, hx, hx + 0.13]) {
    m.add(box(0.018, 0.024, 0.048, darkWood, cx, 0.498, hz + 0.185));
  }

  const frontZ = hz + 0.18;
  m.add(
    romanArch(
      0.038,
      0.02,
      0.028,
      travertine,
      hx - 0.09,
      0.2,
      frontZ + 0.008,
      lightStone,
    ),
  );
  m.add(box(0.076, 0.16, 0.024, oakWood, hx - 0.09, 0.12, frontZ + 0.006));

  for (const [wx, wy] of [
    [hx + 0.085, 0.19],
    [hx - 0.085, 0.4],
    [hx + 0.085, 0.4],
  ]) {
    m.add(box(0.078, 0.092, 0.02, travertine, wx, wy, frontZ + 0.006));
    m.add(box(0.058, 0.072, 0.024, 0xfef08a, wx, wy, frontZ + 0.009, 0xf59e0b));
  }

  // Навес для сухих дров у левой стены мастерской на деревянных стойках
  m.add(box(0.11, 0.014, 0.22, darkWood, hx - 0.235, 0.047, hz));
  for (const dz of [hz - 0.09, hz + 0.09]) {
    m.add(box(0.018, 0.17, 0.018, darkWood, hx - 0.275, 0.125, dz));
  }
  for (let row = 0; row < 2; row++) {
    for (let col = 0; col < 2; col++) {
      const lx = hx - 0.255 + col * 0.038;
      const ly = 0.072 + row * 0.036;
      const log = cyl(0.016, 0.016, 0.18, 8, warmTimber, lx, ly, hz);
      log.rotation.x = Math.PI / 2;
      m.add(log);
      const cut = cyl(0.012, 0.012, 0.184, 8, freshCut, lx, ly, hz);
      cut.rotation.x = Math.PI / 2;
      m.add(cut);
    }
  }
  const sideAwning = box(0.14, 0.018, 0.25, coppiDark, hx - 0.235, 0.22, hz);
  sideAwning.rotation.z = 0.25;
  m.add(sideAwning);

  // 3. Сводчатая купольная стекловарная печь с открытым светящимся устьем
  const fx = 0.25;
  const fz = -0.17;

  m.add(box(0.31, 0.06, 0.31, darkStone, fx, 0.065, fz));
  m.add(cyl(0.145, 0.155, 0.23, 16, brick, fx, 0.21, fz));
  for (const hy of [0.105, 0.285]) {
    m.add(cyl(0.158, 0.158, 0.013, 16, iron, fx, hy, fz));
  }
  m.add(cone(0.15, 0.16, 16, darkBrick, fx, 0.405, fz));
  m.add(cyl(0.056, 0.074, 0.44, 12, brick, fx, 0.67, fz));
  m.add(cyl(0.082, 0.082, 0.024, 12, travertine, fx, 0.9, fz));
  m.add(cyl(0.046, 0.046, 0.01, 12, 0x0f172a, fx, 0.913, fz));

  // Сводчатый портал и сплошной огонь вынесены перед цилиндром печи (z = fz + 0.144 > радиуса 0.152)
  m.add(
    romanArch(0.038, 0.018, 0.036, brick, fx, 0.165, fz + 0.144, travertine),
  );
  m.add(
    solidArchGlow(
      0.037,
      0.07,
      0.03,
      fireOrange,
      fireGold,
      fx,
      0.095,
      fz + 0.143,
    ),
  );

  // 4. Живая анимация: стеклодувная трубка с горизонтальной раскалённой каплей на козлах перед печью
  for (const rz of [0.055, 0.135]) {
    m.add(box(0.014, 0.13, 0.014, iron, fx, 0.105, rz));
  }
  const medRotor = new THREE.Group();
  medRotor.position.set(fx, 0.175, 0.095);
  const pipe = cyl(0.008, 0.01, 0.2, 8, iron, 0, 0, 0.015);
  pipe.rotation.x = Math.PI / 2;
  medRotor.add(pipe);

  // Грушевидная капля расплавленного стекла ориентирована горизонтально вдоль трубки
  const blobOuter = cyl(
    0.02,
    0.013,
    0.036,
    10,
    fireOrange,
    0,
    0,
    -0.075,
    fireGold,
  );
  blobOuter.rotation.x = Math.PI / 2;
  medRotor.add(blobOuter);
  const blobCore = cyl(
    0.013,
    0.008,
    0.024,
    10,
    fireGold,
    0,
    0,
    -0.075,
    fireOrange,
  );
  blobCore.rotation.x = Math.PI / 2;
  medRotor.add(blobCore);
  m.add(medRotor);

  // Кадка с водой для охлаждения трубок у правого края двора
  m.add(cyl(0.04, 0.035, 0.085, 10, oakWood, 0.36, 0.082, 0.06));
  m.add(cyl(0.033, 0.033, 0.008, 10, glassCyan, 0.36, 0.126, 0.06));

  // 5. Ящики с кварцевым песком и поташом + витринный стол с готовым стеклом (спереди)
  m.add(box(0.24, 0.075, 0.15, oakWood, -0.24, 0.078, 0.25));
  m.add(box(0.2, 0.024, 0.11, sandGold, -0.24, 0.12, 0.25));
  m.add(cyl(0.042, 0.048, 0.11, 8, limePlaster, -0.06, 0.095, 0.26));
  m.add(cyl(0.045, 0.045, 0.01, 8, oakWood, -0.06, 0.125, 0.26));

  // Витринный стол стеклодува с чистым проходом от трубки
  m.add(box(0.28, 0.075, 0.15, oakWood, 0.2, 0.078, 0.315));
  m.add(box(0.3, 0.016, 0.17, darkWood, 0.2, 0.122, 0.315));

  m.add(box(0.085, 0.105, 0.01, glass, 0.11, 0.18, 0.315, glassCyan));
  m.add(cyl(0.024, 0.032, 0.075, 10, glass, 0.2, 0.168, 0.315, glassCyan));
  m.add(cyl(0.012, 0.016, 0.03, 10, glass, 0.2, 0.215, 0.315, glassCyan));
  m.add(cyl(0.022, 0.028, 0.068, 10, glassTeal, 0.28, 0.164, 0.315, glassCyan));

  return { group: m, rotor: medRotor };
}

function buildIndustrialGlassworks() {
  const m = new THREE.Group();
  const stone = 0x475569;
  const brick = 0x991b1b;
  const darkBrick = 0x7f1d1d;
  const steel = 0x334155;
  const iron = 0x1e293b;
  const fireOrange = 0xf97316;
  const fireGold = 0xfef08a;
  const glass = 0xbae6fd;
  const glassCyan = 0x38bdf8;

  m.add(box(0.88, 0.03, 0.88, stone, 0, 0.015, 0));

  m.add(box(0.68, 0.44, 0.46, brick, -0.05, 0.24, -0.13));
  for (const dx of [-0.37, -0.15, 0.07, 0.27]) {
    m.add(box(0.045, 0.46, 0.49, darkBrick, dx, 0.24, -0.13));
  }
  m.add(pitchedRoof(0.74, 0.18, 0.52, steel, -0.05, 0.46, -0.13));

  for (const dx of [-0.24, 0.04]) {
    m.add(box(0.11, 0.12, 0.025, fireOrange, dx, 0.16, 0.105, fireGold));
  }

  m.add(box(0.16, 0.2, 0.16, darkBrick, 0.34, 0.12, -0.24));
  m.add(cyl(0.048, 0.065, 0.78, 12, brick, 0.34, 0.58, -0.24));
  m.add(cyl(0.068, 0.068, 0.025, 12, iron, 0.34, 0.96, -0.24));

  m.add(box(0.46, 0.025, 0.14, steel, -0.12, 0.11, 0.25));
  for (const rx of [-0.28, -0.18, -0.08, 0.02]) {
    const roll = cyl(0.014, 0.014, 0.13, 8, iron, rx, 0.132, 0.25);
    roll.rotation.x = Math.PI / 2;
    m.add(roll);
  }
  m.add(box(0.32, 0.012, 0.11, glass, -0.12, 0.15, 0.25, glassCyan));

  m.add(box(0.24, 0.04, 0.18, steel, 0.27, 0.05, 0.27));
  for (const [gx, gz] of [
    [0.21, 0.23],
    [0.32, 0.23],
    [0.21, 0.31],
    [0.32, 0.31],
  ]) {
    m.add(cyl(0.028, 0.028, 0.11, 10, glass, gx, 0.125, gz, glassCyan));
  }

  return m;
}

function buildModernGlassworks() {
  const m = new THREE.Group();
  const concrete = 0x64748b;
  const wallLight = 0xf8fafc;
  const accentBlue = 0x0284c7;
  const steel = 0x334155;
  const glass = 0xbae6fd;
  const glassCyan = 0x38bdf8;
  const fireOrange = 0xf97316;

  m.add(box(0.88, 0.03, 0.88, concrete, 0, 0.015, 0));

  m.add(box(0.74, 0.44, 0.48, wallLight, -0.03, 0.24, -0.12));
  m.add(box(0.76, 0.045, 0.5, accentBlue, -0.03, 0.44, -0.12));
  m.add(pitchedRoof(0.78, 0.14, 0.52, steel, -0.03, 0.465, -0.12));

  m.add(box(0.18, 0.12, 0.025, fireOrange, -0.22, 0.18, 0.125, 0xfef08a));
  m.add(box(0.26, 0.13, 0.025, glass, 0.15, 0.28, 0.125, glassCyan));

  m.add(box(0.48, 0.03, 0.16, steel, -0.12, 0.11, 0.26));
  m.add(box(0.42, 0.014, 0.13, glass, -0.12, 0.135, 0.26, glassCyan));

  m.add(box(0.22, 0.03, 0.18, steel, 0.28, 0.045, 0.27));
  for (let i = 0; i < 4; i++) {
    m.add(
      box(0.16, 0.13, 0.012, glass, 0.28, 0.125, 0.21 + i * 0.038, glassCyan),
    );
  }

  return m;
}

export function buildGlassworks(g) {
  const med = buildMedievalGlassworks();
  const industrial = buildIndustrialGlassworks();
  const modern = buildModernGlassworks();
  industrial.visible = false;
  modern.visible = false;

  g.add(med.group, industrial, modern);
  g.userData.rotor = med.rotor;
  g.userData.rotorAxis = "z";
  g.userData.eraModels = {
    medieval: med.group,
    industrial,
    modern,
  };
  g.userData.eraChimneys = {
    medieval: [{ x: 0.25, y: 0.94, z: -0.17, color: "dark" }],
    industrial: [{ x: 0.34, y: 1.0, z: -0.24, color: "dark" }],
    modern: Array.of(),
  };
  g.userData.eraSparks = {
    medieval: [{ x: 0.25, y: 0.16, z: 0.01, spread: 0.035, height: 0.24 }],
    industrial: [
      { x: -0.24, y: 0.17, z: 0.12, spread: 0.04, height: 0.24 },
      { x: 0.04, y: 0.17, z: 0.12, spread: 0.04, height: 0.24 },
    ],
    modern: Array.of(),
  };
  g.userData.chimneys = g.userData.eraChimneys.medieval;
  g.userData.sparks = g.userData.eraSparks.medieval;
  return 0.98;
}
