import * as THREE from "three";
import {
  box,
  cyl,
  cone,
  pitchedRoof,
  romanArch,
  waterWheel,
} from "../meshPrimitives.js";

const _blastGlowGeoCache = new Map();

function solidArchGlow(innerR, legH, depth, color, emissive, x, y, z) {
  const key = `blast_glow_${innerR}_${legH}_${depth}`;
  let geo = _blastGlowGeoCache.get(key);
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
    _blastGlowGeoCache.set(key, geo);
  }

  const mat = new THREE.MeshStandardMaterial({
    color,
    emissive,
    emissiveIntensity: 0.35,
    roughness: 0.4,
  });
  const mesh = new THREE.Mesh(geo, mat);
  mesh.position.set(x, y, z);
  return mesh;
}

function buildMedievalBlastFurnace() {
  // Архитектура II эпохи (Ренессанс — Валлонско-итальянская доменная печь altoforno XVI века, Группа В)
  const m = new THREE.Group();
  const darkGround = 0x44403c;
  const darkWood = 0x451a03;
  const oakWood = 0x78350f;
  const warmTimber = 0x92400e;
  const stone = 0x64748b;
  const darkStone = 0x475569;
  const lightStone = 0x94a3b8;
  const travertine = 0xcbd5e1;
  const brick = 0x991b1b;
  const darkBrick = 0x7f1d1d;
  const sandBed = 0xd97706;
  const waterBlue = 0x0284c7;
  const waterFoam = 0x7dd3fc;
  const fireOrange = 0xf97316;
  const iron = 0x1e293b;
  const castIron = 0x334155;
  const charcoalBlack = 0x0f172a;
  const ironOre = 0x7c2d12;

  // 1. Загородная площадка металлургического двора и отводной канал (слева, x = -0.33)
  m.add(box(0.88, 0.03, 0.88, darkGround, 0, 0.015, 0));
  m.add(box(0.18, 0.024, 0.86, stone, -0.33, 0.032, 0));
  m.add(box(0.12, 0.028, 0.84, waterBlue, -0.33, 0.034, 0));

  // 2. Массивная ступенчатая шахта доменной печи с контрфорсами и железными бандажами (справа-сзади)
  const fx = 0.08;
  const fz = -0.15;

  m.add(box(0.46, 0.05, 0.44, darkStone, fx, 0.055, fz));
  m.add(box(0.42, 0.26, 0.4, stone, fx, 0.21, fz));

  for (const dx of [fx - 0.195, fx + 0.195]) {
    for (const dz of [fz - 0.185, fz + 0.185]) {
      m.add(box(0.055, 0.27, 0.055, darkStone, dx, 0.215, dz));
      m.add(box(0.064, 0.022, 0.064, travertine, dx, 0.355, dz));
    }
  }

  m.add(box(0.44, 0.026, 0.42, travertine, fx, 0.353, fz));
  m.add(box(0.32, 0.27, 0.3, brick, fx, 0.501, fz));

  for (const hy of [0.27, 0.31]) {
    m.add(box(0.446, 0.014, 0.426, iron, fx, hy, fz));
  }
  for (const hy of [0.43, 0.56]) {
    m.add(box(0.336, 0.014, 0.316, iron, fx, hy, fz));
  }

  m.add(box(0.38, 0.024, 0.36, travertine, fx, 0.648, fz));
  m.add(box(0.24, 0.1, 0.24, darkBrick, fx, 0.71, fz));
  m.add(box(0.27, 0.022, 0.27, travertine, fx, 0.77, fz));
  m.add(box(0.16, 0.012, 0.16, fireOrange, fx, 0.784, fz, fireOrange));

  const frontZ = fz + 0.2;
  for (const px of [fx - 0.068, fx + 0.068]) {
    m.add(box(0.024, 0.1, 0.036, lightStone, px, 0.13, frontZ + 0.006));
  }
  m.add(romanArch(0.056, 0.024, 0.036, stone, fx, 0.18, frontZ + 0.006, travertine));
  m.add(solidArchGlow(0.055, 0.1, 0.028, fireOrange, fireOrange, fx, 0.08, frontZ + 0.004));

  // 3. Приподнятый водовод-акведук, верхнебойное колесо и дутьевые мехи сбоку печи (слева)
  const wheelX = -0.33;
  const wheelZ = -0.15;

  for (const bz of [-0.38, -0.27]) {
    m.add(box(0.11, 0.32, 0.07, stone, wheelX, 0.19, bz));
  }
  m.add(box(0.11, 0.032, 0.23, oakWood, wheelX, 0.36, -0.28));
  m.add(box(0.072, 0.016, 0.23, waterBlue, wheelX, 0.376, -0.28));
  m.add(box(0.064, 0.105, 0.022, waterFoam, wheelX, 0.322, -0.175));
  m.add(box(0.11, 0.014, 0.24, waterFoam, wheelX, 0.05, wheelZ));

  m.add(box(0.055, 0.165, 0.095, stone, wheelX - 0.08, 0.112, wheelZ));
  const mainAxle = cyl(0.022, 0.022, 0.24, 10, darkWood, -0.25, 0.19, wheelZ);
  mainAxle.rotation.z = Math.PI / 2;
  m.add(mainAxle);

  const medRotor = waterWheel(
    0.145,
    0.088,
    oakWood,
    darkWood,
    warmTimber,
    wheelX,
    0.19,
    wheelZ,
  );
  m.add(medRotor);

  // Большие кожаные клиновые воздуходувные мехи между колесом и фурмой печи
  m.add(box(0.11, 0.08, 0.15, oakWood, -0.17, 0.07, wheelZ));
  const bellowsTop = box(0.12, 0.02, 0.16, warmTimber, -0.17, 0.135, wheelZ);
  bellowsTop.rotation.z = -0.16;
  m.add(bellowsTop);
  const tuyere = cyl(0.016, 0.024, 0.08, 8, iron, -0.11, 0.125, wheelZ);
  tuyere.rotation.z = Math.PI / 2;
  m.add(tuyere);

  // 4. Литейный двор перед печью: песчаное русло с расплавленным чугуном и чугунные чушки
  m.add(box(0.26, 0.024, 0.24, sandBed, fx, 0.042, 0.22));
  m.add(box(0.032, 0.012, 0.22, fireOrange, fx, 0.056, 0.21, fireOrange));
  for (const rz of [0.16, 0.22, 0.28]) {
    m.add(box(0.19, 0.01, 0.024, fireOrange, fx, 0.055, rz, fireOrange));
  }

  m.add(box(0.18, 0.016, 0.15, darkWood, 0.31, 0.038, 0.26));
  for (let row = 0; row < 3; row++) {
    for (let col = 0; col < 2; col++) {
      m.add(
        box(
          0.13,
          0.02,
          0.036,
          castIron,
          0.31,
          0.056 + row * 0.022,
          0.23 + col * 0.055,
        ),
      );
    }
  }

  // 5. Кучи железной руды и древесного угля для шихты
  m.add(cyl(0.026, 0.072, 0.06, 10, ironOre, -0.17, 0.06, 0.2));
  m.add(cyl(0.026, 0.072, 0.06, 10, charcoalBlack, -0.17, 0.06, 0.34));

  return { group: m, rotor: medRotor };
}

function buildIndustrialBlastFurnace() {
  const m = new THREE.Group();
  const stone = 0x475569;
  const brick = 0x991b1b;
  const darkBrick = 0x7f1d1d;
  const steel = 0x334155;
  const iron = 0x1e293b;
  const fireOrange = 0xf97316;
  const fireGold = 0xfef08a;

  m.add(box(0.88, 0.03, 0.88, stone, 0, 0.015, 0));

  m.add(box(0.38, 0.16, 0.38, darkBrick, -0.12, 0.11, -0.12));
  m.add(cyl(0.14, 0.18, 0.62, 16, brick, -0.12, 0.48, -0.12));
  for (const hy of [0.28, 0.46, 0.64]) {
    m.add(cyl(0.175, 0.175, 0.018, 16, iron, -0.12, hy, -0.12));
  }
  m.add(cyl(0.17, 0.17, 0.04, 16, steel, -0.12, 0.8, -0.12));
  m.add(cyl(0.065, 0.085, 0.22, 12, iron, -0.12, 0.92, -0.12));

  m.add(box(0.14, 0.12, 0.03, fireOrange, -0.12, 0.11, 0.075, fireGold));

  for (const cx of [0.22, 0.34]) {
    m.add(cyl(0.055, 0.055, 0.56, 14, steel, cx, 0.31, -0.18));
    m.add(cone(0.055, 0.06, 14, iron, cx, 0.62, -0.18));
  }

  m.add(box(0.28, 0.025, 0.22, stone, -0.12, 0.042, 0.24));
  m.add(box(0.05, 0.014, 0.2, fireOrange, -0.12, 0.058, 0.23, fireGold));

  m.add(box(0.26, 0.04, 0.18, steel, 0.25, 0.05, 0.26));
  for (let row = 0; row < 3; row++) {
    m.add(box(0.2, 0.024, 0.13, iron, 0.25, 0.082 + row * 0.026, 0.26));
  }

  return m;
}

function buildModernBlastFurnace() {
  const m = new THREE.Group();
  const concrete = 0x64748b;
  const steel = 0x334155;
  const darkSteel = 0x1e293b;
  const accentBlue = 0x0284c7;
  const fireOrange = 0xf97316;

  m.add(box(0.88, 0.03, 0.88, concrete, 0, 0.015, 0));

  m.add(cyl(0.15, 0.19, 0.72, 18, steel, -0.12, 0.39, -0.12));
  for (const hy of [0.24, 0.44, 0.64]) {
    m.add(cyl(0.195, 0.195, 0.02, 18, accentBlue, -0.12, hy, -0.12));
  }
  m.add(cyl(0.1, 0.12, 0.2, 14, darkSteel, -0.12, 0.84, -0.12));

  const hoist = box(0.07, 0.78, 0.06, steel, 0.12, 0.44, -0.12);
  hoist.rotation.z = 0.28;
  m.add(hoist);

  m.add(box(0.16, 0.11, 0.03, fireOrange, -0.12, 0.12, 0.075, 0xfef08a));

  m.add(box(0.32, 0.03, 0.18, steel, 0.22, 0.045, 0.26));
  for (let row = 0; row < 3; row++) {
    m.add(box(0.24, 0.026, 0.14, darkSteel, 0.22, 0.075 + row * 0.028, 0.26));
  }

  return m;
}

export function buildBlastFurnace(g) {
  const med = buildMedievalBlastFurnace();
  const industrial = buildIndustrialBlastFurnace();
  const modern = buildModernBlastFurnace();
  industrial.visible = false;
  modern.visible = false;

  g.add(med.group, industrial, modern);
  g.userData.rotor = med.rotor;
  g.userData.rotorAxis = "x";
  g.userData.eraModels = {
    medieval: med.group,
    industrial,
    modern,
  };
  g.userData.eraChimneys = {
    medieval: [{ x: 0.08, y: 0.82, z: -0.15, color: "dark" }],
    industrial: [{ x: -0.12, y: 1.05, z: -0.12, color: "dark" }],
    modern: [{ x: -0.12, y: 0.96, z: -0.12, color: "light" }],
  };
  g.userData.eraSparks = {
    medieval: [
      { x: 0.08, y: 0.8, z: -0.15, spread: 0.05, height: 0.28 },
      { x: 0.08, y: 0.14, z: 0.08, spread: 0.035, height: 0.2 },
    ],
    industrial: [{ x: -0.12, y: 0.12, z: 0.1, spread: 0.04, height: 0.24 }],
    modern: Array.of(),
  };
  g.userData.chimneys = g.userData.eraChimneys.medieval;
  g.userData.sparks = g.userData.eraSparks.medieval;
  return 1.1;
}
