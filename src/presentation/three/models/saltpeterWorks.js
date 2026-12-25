import * as THREE from "three";
import {
  box,
  cyl,
  pitchedRoof,
  romanArch,
  tiledRoof,
} from "../meshPrimitives.js";

const _saltGlowGeoCache = new Map();

function solidArchGlow(innerR, legH, depth, color, emissive, x, y, z) {
  const key = `salt_glow_${innerR}_${legH}_${depth}`;
  let geo = _saltGlowGeoCache.get(key);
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
    _saltGlowGeoCache.set(key, geo);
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

function buildMedievalSaltpeterWorks() {
  // Архитектура II эпохи (Ренессанс — Селитряная варница XVI века по трактатам Бирингуччо и Агриколы, Группа В)
  const m = new THREE.Group();
  const earthGround = 0x57534e;
  const darkWood = 0x451a03;
  const oakWood = 0x78350f;
  const warmTimber = 0x92400e;
  const plankRoof = 0x854d0e;
  const stone = 0x64748b;
  const darkStone = 0x475569;
  const lightStone = 0x94a3b8;
  const travertine = 0xcbd5e1;
  const brick = 0x991b1b;
  const darkBrick = 0x7f1d1d;
  const limePlaster = 0xfef3c7;
  const coppiTile = 0x9a3412;
  const coppiDark = 0x7c2d12;
  const compostSoil = 0x422006;
  const ashGrey = 0x94a3b8;
  const saltWhite = 0xffffff;
  const saltCrystal = 0xf8fafc;
  const copper = 0xb45309;
  const fireOrange = 0xf97316;
  const iron = 0x1e293b;

  // 1. Загородный утрамбованный двор селитряной варницы
  m.add(box(0.88, 0.03, 0.88, earthGround, 0, 0.015, 0));

  // 2. Каменно-фахверковая варочная изба с рельефной черепичной кровлей coppi (справа-сзади)
  const hx = 0.14;
  const hz = -0.17;

  // Каменный цоколь и первый этаж варочной избы (y = 0.03..0.28)
  m.add(box(0.5, 0.05, 0.4, darkStone, hx, 0.055, hz));
  m.add(box(0.46, 0.2, 0.36, stone, hx, 0.18, hz));

  // Полностью открытый арочный входной портал с порогом и окно варочного зала
  const frontZ = hz + 0.18;
  const doorX = hx - 0.11;
  m.add(box(0.125, 0.02, 0.055, lightStone, doorX, 0.045, frontZ + 0.02));
  m.add(
    romanArch(
      0.038,
      0.02,
      0.028,
      lightStone,
      doorX,
      0.185,
      frontZ + 0.008,
      darkStone,
    ),
  );
  m.add(box(0.076, 0.14, 0.024, oakWood, doorX, 0.115, frontZ + 0.006));

  m.add(box(0.088, 0.086, 0.02, lightStone, hx + 0.09, 0.18, frontZ + 0.006));
  m.add(
    box(
      0.068,
      0.066,
      0.024,
      0xfef08a,
      hx + 0.09,
      0.18,
      frontZ + 0.009,
      0xf59e0b,
    ),
  );

  // Верхний фахверковый сушильный ярус для готовой селитры (y = 0.28..0.43)
  m.add(box(0.49, 0.022, 0.39, darkWood, hx, 0.291, hz));
  m.add(box(0.45, 0.13, 0.35, limePlaster, hx, 0.367, hz));
  for (const dx of [hx - 0.215, hx, hx + 0.215]) {
    for (const dz of [hz - 0.165, hz + 0.165]) {
      m.add(box(0.022, 0.13, 0.022, darkWood, dx, 0.367, dz));
    }
  }
  for (const wx of [hx - 0.105, hx + 0.105]) {
    m.add(box(0.076, 0.074, 0.018, darkWood, wx, 0.367, hz + 0.177));
    m.add(box(0.056, 0.054, 0.022, 0xfef08a, wx, 0.367, hz + 0.179, 0xf59e0b));
  }

  // Рельефная терракотовая кровля coppi со светлым тимпаном и стропильными консолями
  m.add(pitchedRoof(0.454, 0.17, 0.354, limePlaster, hx, 0.432, hz));
  m.add(tiledRoof(0.53, 0.2, 0.42, coppiTile, coppiDark, hx, 0.432, hz));
  for (const cx of [hx - 0.18, hx - 0.06, hx + 0.06, hx + 0.18]) {
    m.add(box(0.018, 0.024, 0.048, darkWood, cx, 0.408, hz + 0.185));
  }

  // 3. Кирпичная выпарная печь с полностью открытой оранжевой топкой, медным котлом и трубой (слева от избы)
  const fx = -0.17;
  const fz = -0.17;

  m.add(box(0.22, 0.22, 0.24, brick, fx, 0.14, fz));
  m.add(box(0.24, 0.022, 0.26, travertine, fx, 0.258, fz));
  m.add(
    romanArch(0.038, 0.018, 0.03, brick, fx, 0.135, fz + 0.115, travertine),
  );
  m.add(
    solidArchGlow(
      0.037,
      0.065,
      0.024,
      fireOrange,
      fireOrange,
      fx,
      0.07,
      fz + 0.114,
    ),
  );

  // Медный выпарной котёл с кипящим белым селитряным щёлоком сверху печи
  m.add(cyl(0.072, 0.058, 0.075, 14, copper, fx, 0.295, fz + 0.03));
  m.add(cyl(0.064, 0.064, 0.01, 14, saltCrystal, fx, 0.334, fz + 0.03));

  // Кирпичная дымовая труба у задней стены печи с чёрным устьем
  m.add(box(0.11, 0.44, 0.11, darkBrick, fx, 0.47, fz - 0.08));
  m.add(box(0.14, 0.024, 0.14, travertine, fx, 0.695, fz - 0.08));
  m.add(box(0.076, 0.01, 0.076, 0x0f172a, fx, 0.708, fz - 0.08));

  // 4. Лёгкий односкатный тёсовый (деревянный) навес над селитряным буртом (сдвинут вперёд, не закрывает топку!)
  const sx = -0.29;
  const sz = 0.26;
  for (const dx of [sx - 0.09, sx + 0.09]) {
    m.add(box(0.018, 0.19, 0.018, darkWood, dx, 0.125, sz - 0.09));
    m.add(box(0.018, 0.16, 0.018, darkWood, dx, 0.11, sz + 0.09));
  }
  const woodShedRoof = box(0.22, 0.016, 0.23, plankRoof, sx, 0.21, sz);
  woodShedRoof.rotation.x = 0.15;
  m.add(woodShedRoof);

  // Бурт созревающей селитряной земли под деревянным навесом
  m.add(box(0.15, 0.058, 0.16, compostSoil, sx, 0.059, sz));
  m.add(box(0.12, 0.022, 0.13, compostSoil, sx, 0.095, sz));

  // Кадка с серой древесной золой (поташом) рядом с буртом
  m.add(cyl(0.034, 0.03, 0.07, 10, oakWood, -0.14, 0.065, 0.3));
  m.add(cyl(0.028, 0.028, 0.01, 10, ashGrey, -0.14, 0.102, 0.3));

  // 5. Каскад выщелачивательных чанов (сдвинут правее на leachX = 0.11, портал входа слева полностью открыт!)
  const leachX = 0.11;
  const leachZ = 0.22;
  for (const lx of [leachX - 0.038, leachX + 0.038]) {
    for (const lz of [leachZ - 0.038, leachZ + 0.038]) {
      m.add(box(0.014, 0.08, 0.014, darkWood, lx, 0.07, lz));
    }
  }
  m.add(cyl(0.054, 0.046, 0.092, 12, oakWood, leachX, 0.148, leachZ));
  m.add(cyl(0.056, 0.056, 0.01, 12, iron, leachX, 0.172, leachZ));
  m.add(cyl(0.046, 0.046, 0.008, 12, compostSoil, leachX, 0.196, leachZ));

  // Переливной лоток и нижний приёмный чан для селитряного щёлока (z = 0.33)
  m.add(box(0.022, 0.014, 0.075, warmTimber, leachX, 0.112, 0.275));
  m.add(cyl(0.044, 0.04, 0.072, 12, oakWood, leachX, 0.066, 0.33));
  m.add(cyl(0.036, 0.036, 0.008, 12, saltCrystal, leachX, 0.104, 0.33));

  // 6. Кристаллизационный лоток и бочки с белой селитрой (справа спереди)
  m.add(box(0.14, 0.04, 0.11, oakWood, 0.28, 0.05, 0.15));
  m.add(box(0.116, 0.018, 0.086, saltWhite, 0.28, 0.074, 0.15));

  m.add(box(0.16, 0.016, 0.13, darkWood, 0.28, 0.038, 0.31));
  for (const [bx, col] of [
    [0.24, saltWhite],
    [0.32, saltCrystal],
  ]) {
    m.add(cyl(0.033, 0.029, 0.085, 10, oakWood, bx, 0.088, 0.31));
    m.add(cyl(0.035, 0.035, 0.009, 10, iron, bx, 0.068, 0.31));
    m.add(cyl(0.035, 0.035, 0.009, 10, iron, bx, 0.108, 0.31));
    m.add(cyl(0.027, 0.027, 0.01, 10, col, bx, 0.132, 0.31));
  }

  return m;
}

function buildIndustrialSaltpeterWorks() {
  const m = new THREE.Group();
  const stone = 0x475569;
  const brick = 0x991b1b;
  const darkBrick = 0x7f1d1d;
  const steel = 0x334155;
  const iron = 0x1e293b;
  const saltWhite = 0xffffff;
  const saltCrystal = 0xfef3c7;

  m.add(box(0.88, 0.03, 0.88, stone, 0, 0.015, 0));

  m.add(box(0.64, 0.44, 0.44, brick, -0.05, 0.24, -0.14));
  for (const dx of [-0.35, -0.14, 0.07, 0.25]) {
    m.add(box(0.045, 0.46, 0.47, darkBrick, dx, 0.24, -0.14));
  }
  m.add(pitchedRoof(0.7, 0.18, 0.5, steel, -0.05, 0.46, -0.14));

  for (const dx of [-0.24, 0.06]) {
    m.add(box(0.11, 0.1, 0.025, 0xfef08a, dx, 0.28, 0.085, 0xf59e0b));
  }

  m.add(box(0.16, 0.2, 0.16, darkBrick, 0.34, 0.12, -0.24));
  m.add(cyl(0.048, 0.065, 0.78, 12, brick, 0.34, 0.58, -0.24));
  m.add(cyl(0.068, 0.068, 0.025, 12, iron, 0.34, 0.96, -0.24));

  for (const vx of [-0.24, -0.04]) {
    m.add(cyl(0.085, 0.085, 0.16, 14, iron, vx, 0.11, 0.23));
    m.add(cyl(0.075, 0.075, 0.012, 14, saltWhite, vx, 0.192, 0.23));
  }

  m.add(box(0.28, 0.04, 0.18, steel, 0.24, 0.05, 0.26));
  for (const [bx, bz, col] of [
    [0.17, 0.22, saltWhite],
    [0.29, 0.22, saltCrystal],
    [0.17, 0.3, saltCrystal],
    [0.29, 0.3, saltWhite],
  ]) {
    m.add(box(0.09, 0.055, 0.07, col, bx, 0.098, bz));
  }

  return m;
}

function buildModernSaltpeterWorks() {
  const m = new THREE.Group();
  const concrete = 0x64748b;
  const wallLight = 0xf8fafc;
  const accentBlue = 0x0284c7;
  const steel = 0x334155;
  const saltWhite = 0xffffff;
  const saltSky = 0xe0f2fe;

  m.add(box(0.88, 0.03, 0.88, concrete, 0, 0.015, 0));

  m.add(box(0.74, 0.44, 0.46, wallLight, -0.03, 0.24, -0.14));
  m.add(box(0.76, 0.045, 0.48, accentBlue, -0.03, 0.44, -0.14));
  m.add(pitchedRoof(0.78, 0.14, 0.5, steel, -0.03, 0.465, -0.14));

  for (const rx of [-0.26, -0.08]) {
    m.add(cyl(0.075, 0.075, 0.26, 16, steel, rx, 0.16, 0.22));
    m.add(cyl(0.078, 0.078, 0.025, 16, accentBlue, rx, 0.29, 0.22));
  }

  m.add(box(0.32, 0.03, 0.18, steel, 0.22, 0.045, 0.26));
  for (const [bx, by, col] of [
    [0.14, 0.09, saltWhite],
    [0.29, 0.09, saltSky],
    [0.215, 0.15, saltWhite],
  ]) {
    m.add(box(0.11, 0.055, 0.11, col, bx, by, 0.26));
  }

  return m;
}

export function buildSaltpeterWorks(g) {
  const med = buildMedievalSaltpeterWorks();
  const industrial = buildIndustrialSaltpeterWorks();
  const modern = buildModernSaltpeterWorks();
  industrial.visible = false;
  modern.visible = false;

  g.add(med, industrial, modern);
  g.userData.eraModels = {
    medieval: med,
    industrial,
    modern,
  };
  g.userData.eraChimneys = {
    medieval: [{ x: -0.17, y: 0.74, z: -0.25, color: "dark" }],
    industrial: [{ x: 0.34, y: 1.0, z: -0.24, color: "dark" }],
    modern: Array.of(),
  };
  g.userData.eraSparks = {
    medieval: [{ x: -0.17, y: 0.12, z: -0.04, spread: 0.03, height: 0.22 }],
    industrial: Array.of(),
    modern: Array.of(),
  };
  g.userData.chimneys = g.userData.eraChimneys.medieval;
  g.userData.sparks = g.userData.eraSparks.medieval;
  return 1.04;
}
