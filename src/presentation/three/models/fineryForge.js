import * as THREE from "three";
import {
  box,
  cyl,
  pitchedRoof,
  romanArch,
  tiledRoof,
  waterWheel,
} from "../meshPrimitives.js";

const _forgeGlowGeoCache = new Map();

function solidArchGlow(innerR, legH, depth, color, emissive, x, y, z) {
  const key = `forge_glow_${innerR}_${legH}_${depth}`;
  let geo = _forgeGlowGeoCache.get(key);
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
    _forgeGlowGeoCache.set(key, geo);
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

function buildMedievalFineryForge() {
  // Архитектура II эпохи (Ренессанс — Водяная молотовая кузница и кричный горн ferriera XVI века, Группа В)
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
  const limePlaster = 0xfef3c7;
  const coppiTile = 0x9a3412;
  const coppiDark = 0x7c2d12;
  const waterBlue = 0x0284c7;
  const waterFoam = 0x7dd3fc;
  const fireOrange = 0xf97316;
  const iron = 0x1e293b;
  const steelBar = 0x94a3b8;
  const charcoalBlack = 0x0f172a;

  // 1. Береговая площадка кузницы и отводной канал водяного колеса (слева, x = -0.32)
  m.add(box(0.88, 0.03, 0.88, darkGround, 0, 0.015, 0));
  m.add(box(0.18, 0.024, 0.86, stone, -0.32, 0.032, 0));
  m.add(box(0.12, 0.028, 0.84, waterBlue, -0.32, 0.034, 0));

  // 2. Главный корпус молотовой кузницы (справа-сзади)
  const hx = 0.08;
  const hz = -0.17;

  // Нижний каменный ярус с контрфорсами (y = 0.03..0.28)
  m.add(box(0.54, 0.05, 0.42, darkStone, hx, 0.055, hz));
  m.add(box(0.5, 0.2, 0.38, stone, hx, 0.18, hz));
  for (const bx of [hx - 0.24, hx + 0.24]) {
    m.add(box(0.038, 0.2, 0.41, darkStone, bx, 0.18, hz));
  }

  // Полностью открытый арочный входной портал и окно кузницы
  const frontZ = hz + 0.19;
  const doorX = hx - 0.1;
  m.add(box(0.13, 0.02, 0.055, lightStone, doorX, 0.045, frontZ + 0.02));
  m.add(romanArch(0.04, 0.02, 0.028, lightStone, doorX, 0.185, frontZ + 0.008, darkStone));
  m.add(box(0.08, 0.14, 0.024, oakWood, doorX, 0.115, frontZ + 0.006));

  m.add(box(0.092, 0.088, 0.02, lightStone, hx + 0.11, 0.18, frontZ + 0.006));
  m.add(box(0.07, 0.066, 0.024, 0xfef08a, hx + 0.11, 0.18, frontZ + 0.009, 0xf59e0b));

  // Верхний фахверковый вытяжной ярус с жалюзийными продухами (y = 0.28..0.44)
  m.add(box(0.53, 0.022, 0.41, darkWood, hx, 0.291, hz));
  m.add(box(0.49, 0.14, 0.37, limePlaster, hx, 0.372, hz));
  for (const dx of [hx - 0.235, hx, hx + 0.235]) {
    for (const dz of [hz - 0.175, hz + 0.175]) {
      m.add(box(0.024, 0.14, 0.024, darkWood, dx, 0.372, dz));
    }
  }
  for (const wx of [hx - 0.115, hx + 0.115]) {
    m.add(box(0.082, 0.084, 0.018, darkWood, wx, 0.372, hz + 0.187));
    for (let slat = -1; slat <= 1; slat++) {
      const louvre = box(0.066, 0.012, 0.022, warmTimber, wx, 0.372 + slat * 0.022, hz + 0.19);
      louvre.rotation.x = 0.35;
      m.add(louvre);
    }
  }

  // Рельефная терракотовая кровля coppi со светлым тимпаном и стропильными консолями
  m.add(pitchedRoof(0.494, 0.18, 0.374, limePlaster, hx, 0.442, hz));
  m.add(tiledRoof(0.57, 0.21, 0.44, coppiTile, coppiDark, hx, 0.442, hz));
  for (const cx of [hx - 0.19, hx - 0.065, hx + 0.065, hx + 0.19]) {
    m.add(box(0.018, 0.024, 0.048, darkWood, cx, 0.418, hz + 0.195));
  }

  // 3. Высокая кирпичная дымовая труба кричного горна у задней стены с чёрным устьем
  const chimX = hx + 0.17;
  const chimZ = hz - 0.23;
  m.add(box(0.14, 0.72, 0.14, darkBrick, chimX, 0.39, chimZ));
  m.add(box(0.17, 0.026, 0.17, travertine, chimX, 0.76, chimZ));
  m.add(box(0.095, 0.01, 0.095, 0x0f172a, chimX, 0.774, chimZ));

  // 4. Приподнятый деревянный водовод-акведук и верхнебойное водяное колесо (слева, x = -0.32)
  const wheelX = -0.32;
  const wheelZ = -0.14;

  for (const bz of [-0.38, -0.26]) {
    m.add(box(0.11, 0.32, 0.07, stone, wheelX, 0.19, bz));
  }
  m.add(box(0.11, 0.032, 0.24, oakWood, wheelX, 0.36, -0.28));
  m.add(box(0.072, 0.016, 0.24, waterBlue, wheelX, 0.376, -0.28));
  m.add(box(0.064, 0.105, 0.022, waterFoam, wheelX, 0.322, -0.165));
  m.add(box(0.11, 0.014, 0.24, waterFoam, wheelX, 0.05, wheelZ));

  m.add(box(0.055, 0.165, 0.095, stone, wheelX - 0.085, 0.112, wheelZ));
  const mainAxle = cyl(0.022, 0.022, 0.28, 10, darkWood, -0.23, 0.19, wheelZ);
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

  // 5. Открытый кричный горн с пылающим жаром и хвостовой молот на наковальне (спереди)
  const forgeX = -0.14;
  const forgeZ = 0.23;
  m.add(box(0.18, 0.17, 0.16, brick, forgeX, 0.115, forgeZ));
  m.add(box(0.2, 0.02, 0.18, travertine, forgeX, 0.205, forgeZ));
  m.add(romanArch(0.036, 0.016, 0.028, brick, forgeX, 0.125, forgeZ + 0.075, travertine));
  m.add(solidArchGlow(0.035, 0.06, 0.022, fireOrange, fireOrange, forgeX, 0.065, forgeZ + 0.074));

  const anvilX = 0.08;
  const anvilZ = 0.24;
  m.add(cyl(0.048, 0.054, 0.085, 10, oakWood, anvilX, 0.072, anvilZ));
  m.add(box(0.09, 0.042, 0.048, iron, anvilX, 0.135, anvilZ));
  m.add(box(0.045, 0.018, 0.028, fireOrange, anvilX, 0.164, anvilZ, fireOrange));

  for (const pz of [anvilZ - 0.045, anvilZ + 0.045]) {
    m.add(box(0.02, 0.19, 0.02, darkWood, anvilX + 0.085, 0.125, pz));
  }
  const hammerBeam = box(0.18, 0.022, 0.024, warmTimber, anvilX + 0.04, 0.22, anvilZ);
  hammerBeam.rotation.z = -0.18;
  m.add(hammerBeam);
  m.add(box(0.042, 0.055, 0.042, iron, anvilX, 0.215, anvilZ));

  // 6. Кадка с водой для закалки, куча древесного угля и стопа кованых железных полос
  m.add(cyl(0.038, 0.034, 0.078, 10, oakWood, 0.24, 0.069, 0.16));
  m.add(cyl(0.032, 0.032, 0.008, 10, waterBlue, 0.24, 0.11, 0.16));

  m.add(cyl(0.028, 0.068, 0.055, 10, charcoalBlack, 0.34, 0.058, 0.18));

  m.add(box(0.2, 0.016, 0.14, darkWood, 0.27, 0.038, 0.32));
  for (let row = 0; row < 3; row++) {
    for (let col = 0; col < 2; col++) {
      m.add(
        box(
          0.14,
          0.016,
          0.032,
          row === 2 ? steelBar : iron,
          0.27,
          0.054 + row * 0.019,
          0.295 + col * 0.048,
        ),
      );
    }
  }

  return { group: m, rotor: medRotor };
}

function buildIndustrialFineryForge() {
  const m = new THREE.Group();
  const stone = 0x475569;
  const brick = 0x991b1b;
  const darkBrick = 0x7f1d1d;
  const steel = 0x334155;
  const iron = 0x1e293b;
  const waterBlue = 0x0284c7;
  const fireOrange = 0xf97316;
  const fireGold = 0xfef08a;

  m.add(box(0.88, 0.03, 0.88, stone, 0, 0.015, 0));
  m.add(box(0.22, 0.022, 0.86, waterBlue, -0.3, 0.032, 0));

  m.add(box(0.56, 0.5, 0.48, brick, 0.08, 0.27, -0.12));
  for (const dx of [-0.18, 0.0, 0.18, 0.34]) {
    m.add(box(0.04, 0.52, 0.51, darkBrick, dx, 0.27, -0.12));
  }
  m.add(pitchedRoof(0.62, 0.18, 0.54, steel, 0.08, 0.52, -0.12));

  for (const dx of [-0.08, 0.18]) {
    m.add(box(0.12, 0.12, 0.025, fireOrange, dx, 0.16, 0.125, fireGold));
  }

  m.add(box(0.16, 0.2, 0.16, darkBrick, 0.34, 0.12, -0.24));
  m.add(cyl(0.048, 0.065, 0.78, 12, brick, 0.34, 0.58, -0.24));
  m.add(cyl(0.068, 0.068, 0.025, 12, iron, 0.34, 0.96, -0.24));

  const wheel = cyl(0.15, 0.15, 0.1, 16, iron, -0.3, 0.2, -0.12);
  wheel.rotation.z = Math.PI / 2;
  m.add(wheel);

  m.add(box(0.24, 0.04, 0.18, steel, 0.24, 0.05, 0.27));
  for (let row = 0; row < 3; row++) {
    m.add(box(0.18, 0.022, 0.13, iron, 0.24, 0.082 + row * 0.026, 0.27));
  }

  return m;
}

function buildModernFineryForge() {
  const m = new THREE.Group();
  const concrete = 0x64748b;
  const wallLight = 0xf8fafc;
  const accentBlue = 0x0284c7;
  const steel = 0x334155;
  const iron = 0x1e293b;
  const fireOrange = 0xf97316;

  m.add(box(0.88, 0.03, 0.88, concrete, 0, 0.015, 0));

  m.add(box(0.74, 0.46, 0.5, wallLight, -0.03, 0.25, -0.12));
  m.add(box(0.76, 0.045, 0.52, accentBlue, -0.03, 0.46, -0.12));
  m.add(pitchedRoof(0.78, 0.14, 0.54, steel, -0.03, 0.485, -0.12));

  m.add(box(0.22, 0.13, 0.025, fireOrange, -0.2, 0.18, 0.135, 0xfef08a));

  m.add(box(0.32, 0.03, 0.18, steel, 0.22, 0.045, 0.27));
  for (let row = 0; row < 3; row++) {
    m.add(box(0.24, 0.025, 0.14, iron, 0.22, 0.075 + row * 0.028, 0.27));
  }

  return m;
}

export function buildFineryForge(g) {
  const med = buildMedievalFineryForge();
  const industrial = buildIndustrialFineryForge();
  const modern = buildModernFineryForge();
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
    medieval: [{ x: 0.25, y: 0.81, z: -0.4, color: "dark" }],
    industrial: [{ x: 0.34, y: 1.0, z: -0.24, color: "dark" }],
    modern: Array.of(),
  };
  g.userData.eraSparks = {
    medieval: [
      { x: -0.14, y: 0.13, z: 0.32, spread: 0.03, height: 0.2 },
      { x: 0.08, y: 0.17, z: 0.24, spread: 0.035, height: 0.18 },
    ],
    industrial: Array.of(),
    modern: Array.of(),
  };
  g.userData.chimneys = g.userData.eraChimneys.medieval;
  g.userData.sparks = g.userData.eraSparks.medieval;
  return 1.04;
}

