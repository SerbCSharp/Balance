import * as THREE from "three";
import {
  box,
  cyl,
  cone,
  pitchedRoof,
  romanArch,
  tiledRoof,
} from "../meshPrimitives.js";

const _foundryGlowGeoCache = new Map();

function solidArchGlow(innerR, legH, depth, color, emissive, x, y, z) {
  const key = `foundry_glow_${innerR}_${legH}_${depth}`;
  let geo = _foundryGlowGeoCache.get(key);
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
    _foundryGlowGeoCache.set(key, geo);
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

function buildMedievalFoundry() {
  // Архитектура II эпохи (Ренессанс — Пушечный и колокололитейный двор fonderia XVI века, Группа В)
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
  const clayMold = 0xb45309;
  const bronze = 0xd97706;
  const copper = 0xb45309;
  const tinGrey = 0x94a3b8;
  const fireOrange = 0xf97316;
  const iron = 0x1e293b;

  // 1. Утрамбованная площадка литейного двора
  m.add(box(0.88, 0.03, 0.88, darkGround, 0, 0.015, 0));

  // 2. Литейный цех: каменный нижний ярус + фахверковый вытяжной верх + рельефная кровля coppi (справа-сзади)
  const hx = 0.14;
  const hz = -0.17;

  m.add(box(0.5, 0.05, 0.4, darkStone, hx, 0.055, hz));
  m.add(box(0.46, 0.2, 0.36, stone, hx, 0.18, hz));

  // Полностью открытый арочный вход и окно цеха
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

  // Верхний фахверковый ярус с жалюзийными продухами (y = 0.28..0.43)
  m.add(box(0.49, 0.022, 0.39, darkWood, hx, 0.291, hz));
  m.add(box(0.45, 0.13, 0.35, limePlaster, hx, 0.367, hz));
  for (const dx of [hx - 0.215, hx, hx + 0.215]) {
    for (const dz of [hz - 0.165, hz + 0.165]) {
      m.add(box(0.022, 0.13, 0.022, darkWood, dx, 0.367, dz));
    }
  }
  for (const wx of [hx - 0.105, hx + 0.105]) {
    m.add(box(0.076, 0.074, 0.018, darkWood, wx, 0.367, hz + 0.177));
    for (let slat = -1; slat <= 1; slat++) {
      const louvre = box(
        0.06,
        0.011,
        0.022,
        warmTimber,
        wx,
        0.367 + slat * 0.02,
        hz + 0.18,
      );
      louvre.rotation.x = 0.35;
      m.add(louvre);
    }
  }

  // Рельефная терракотовая кровля coppi со светлым тимпаном и стропильными консолями
  m.add(pitchedRoof(0.454, 0.17, 0.354, limePlaster, hx, 0.432, hz));
  m.add(tiledRoof(0.53, 0.2, 0.42, coppiTile, coppiDark, hx, 0.432, hz));
  for (const cx of [hx - 0.18, hx - 0.06, hx + 0.06, hx + 0.18]) {
    m.add(box(0.018, 0.024, 0.048, darkWood, cx, 0.408, hz + 0.185));
  }

  // 3. Отражательная плавильная печь с бесшовной оранжевой топкой и высокой трубой (слева от цеха)
  const fx = -0.22;
  const fz = -0.16;

  m.add(box(0.24, 0.05, 0.28, darkStone, fx, 0.055, fz));
  m.add(box(0.22, 0.22, 0.26, brick, fx, 0.19, fz));
  m.add(box(0.24, 0.022, 0.28, travertine, fx, 0.31, fz));
  for (const hy of [0.15, 0.26]) {
    m.add(box(0.228, 0.012, 0.268, iron, fx, hy, fz));
  }

  // Сводчатое выпускное устье печи с ровным оранжевым жаром (y = 0.08..0.22)
  const ovenFrontZ = fz + 0.13;
  m.add(
    romanArch(
      0.042,
      0.018,
      0.03,
      brick,
      fx,
      0.155,
      ovenFrontZ + 0.005,
      travertine,
    ),
  );
  m.add(
    solidArchGlow(
      0.041,
      0.075,
      0.024,
      fireOrange,
      fireOrange,
      fx,
      0.08,
      ovenFrontZ + 0.004,
    ),
  );

  // Высокая кирпичная дымовая труба печи с чёрным устьем
  m.add(box(0.12, 0.52, 0.12, darkBrick, fx, 0.56, fz - 0.06));
  m.add(box(0.15, 0.024, 0.15, travertine, fx, 0.83, fz - 0.06));
  m.add(box(0.082, 0.01, 0.082, 0x0f172a, fx, 0.844, fz - 0.06));

  // 4. Литейная яма с глиняной опокой, огненный литник от печи и деревянный поворотный кран (слева спереди)
  const pitX = -0.22;
  const pitZ = 0.22;

  // Каменная обкладка литейной ямы и глиняная форма-опока внутри
  m.add(box(0.22, 0.026, 0.22, stone, pitX, 0.043, pitZ));
  m.add(cyl(0.068, 0.076, 0.11, 14, clayMold, pitX, 0.095, pitZ));
  for (const hy of [0.065, 0.125]) {
    m.add(cyl(0.078, 0.078, 0.01, 14, iron, pitX, hy, pitZ));
  }
  // Расплавленная бронза в воронке опоки и глиняный жёлоб-литник от печи к форме
  m.add(cyl(0.052, 0.052, 0.01, 14, fireOrange, pitX, 0.152, pitZ, fireOrange));
  m.add(box(0.036, 0.024, 0.16, clayMold, pitX, 0.085, 0.06));
  m.add(box(0.018, 0.01, 0.16, fireOrange, pitX, 0.099, 0.06, fireOrange));

  // Поворотный деревянный кран-укосина для подъёма отливок из ямы (у левого края двора)
  const craneX = -0.35;
  const craneZ = 0.22;
  m.add(box(0.032, 0.34, 0.032, darkWood, craneX, 0.2, craneZ));
  m.add(box(0.16, 0.024, 0.024, oakWood, craneX + 0.065, 0.35, craneZ));
  const jibBrace = box(
    0.11,
    0.018,
    0.018,
    warmTimber,
    craneX + 0.042,
    0.295,
    craneZ,
  );
  jibBrace.rotation.z = 0.72;
  m.add(jibBrace);
  // Железная цепь-таль от стрелы крана к опоке
  m.add(cyl(0.004, 0.004, 0.18, 6, iron, pitX, 0.25, pitZ));

  // 5. Склад готовых бронзовых отливок и слитков цветных металлов (справа спереди)
  // Деревянные козлы с отлитым бронзовым пушечным стволом (в центре спереди, не закрывает арку входа!)
  const gunX = 0.03;
  const gunZ = 0.25;
  for (const gz of [gunZ - 0.045, gunZ + 0.045]) {
    m.add(box(0.065, 0.055, 0.018, darkWood, gunX, 0.058, gz));
  }
  const cannonBarrel = cyl(0.018, 0.028, 0.18, 12, bronze, gunX, 0.095, gunZ);
  cannonBarrel.rotation.x = Math.PI / 2;
  m.add(cannonBarrel);
  // Казённик и цапфы пушки
  const cascabel = cyl(
    0.012,
    0.012,
    0.025,
    10,
    bronze,
    gunX,
    0.095,
    gunZ - 0.095,
  );
  cascabel.rotation.x = Math.PI / 2;
  m.add(cascabel);

  // Отлитый бронзовый колокол на деревянном поддоне и слитки меди и олова (справа спереди)
  m.add(box(0.22, 0.016, 0.2, darkWood, 0.26, 0.038, 0.24));

  // Бронзовый колокол с короной и языком
  m.add(cone(0.048, 0.085, 14, bronze, 0.21, 0.095, 0.22));
  m.add(cyl(0.052, 0.052, 0.014, 14, bronze, 0.21, 0.053, 0.22));
  m.add(cyl(0.014, 0.014, 0.02, 10, iron, 0.21, 0.142, 0.22));

  // Стопа слитков меди (красноватые) и олова (серебристые) рядом с колоколом
  for (let row = 0; row < 2; row++) {
    m.add(box(0.075, 0.018, 0.036, copper, 0.31, 0.055 + row * 0.02, 0.19));
    m.add(box(0.075, 0.018, 0.036, tinGrey, 0.31, 0.055 + row * 0.02, 0.28));
  }

  return m;
}

function buildIndustrialFoundry() {
  const m = new THREE.Group();
  const stone = 0x475569;
  const brick = 0x991b1b;
  const darkBrick = 0x7f1d1d;
  const steel = 0x334155;
  const iron = 0x1e293b;
  const fireOrange = 0xf97316;
  const fireGold = 0xfef08a;

  m.add(box(0.88, 0.03, 0.88, stone, 0, 0.015, 0));

  m.add(box(0.68, 0.5, 0.46, brick, -0.04, 0.27, -0.13));
  for (const dx of [-0.36, -0.14, 0.08, 0.28]) {
    m.add(box(0.045, 0.52, 0.49, darkBrick, dx, 0.27, -0.13));
  }
  m.add(pitchedRoof(0.74, 0.18, 0.52, steel, -0.04, 0.52, -0.13));

  for (const dx of [-0.22, 0.08]) {
    m.add(box(0.13, 0.13, 0.025, fireOrange, dx, 0.16, 0.105, fireGold));
  }

  m.add(box(0.16, 0.2, 0.16, darkBrick, 0.34, 0.12, -0.24));
  m.add(cyl(0.048, 0.065, 0.78, 12, brick, 0.34, 0.58, -0.24));
  m.add(cyl(0.068, 0.068, 0.025, 12, iron, 0.34, 0.96, -0.24));

  m.add(cyl(0.085, 0.065, 0.14, 14, iron, -0.18, 0.16, 0.25));
  m.add(cyl(0.072, 0.072, 0.012, 14, fireOrange, -0.18, 0.232, 0.25, fireGold));

  m.add(box(0.28, 0.04, 0.18, steel, 0.24, 0.05, 0.26));
  for (const [mx, mz] of [
    [0.17, 0.22],
    [0.3, 0.22],
    [0.17, 0.3],
    [0.3, 0.3],
  ]) {
    m.add(box(0.09, 0.07, 0.065, iron, mx, 0.105, mz));
  }

  return m;
}

function buildModernFoundry() {
  const m = new THREE.Group();
  const concrete = 0x64748b;
  const wallLight = 0xf8fafc;
  const accentBlue = 0x0284c7;
  const steel = 0x334155;
  const darkSteel = 0x1e293b;
  const fireOrange = 0xf97316;

  m.add(box(0.88, 0.03, 0.88, concrete, 0, 0.015, 0));

  m.add(box(0.74, 0.46, 0.48, wallLight, -0.03, 0.25, -0.12));
  m.add(box(0.76, 0.045, 0.5, accentBlue, -0.03, 0.46, -0.12));
  m.add(pitchedRoof(0.78, 0.14, 0.52, steel, -0.03, 0.485, -0.12));

  m.add(box(0.22, 0.13, 0.025, fireOrange, -0.2, 0.18, 0.125, 0xfef08a));

  m.add(cyl(0.095, 0.08, 0.16, 16, steel, -0.18, 0.13, 0.26));
  m.add(cyl(0.082, 0.082, 0.014, 16, fireOrange, -0.18, 0.212, 0.26, 0xfef08a));

  m.add(box(0.32, 0.03, 0.18, steel, 0.22, 0.045, 0.26));
  for (let row = 0; row < 2; row++) {
    m.add(box(0.24, 0.055, 0.14, darkSteel, 0.22, 0.088 + row * 0.06, 0.26));
  }

  return m;
}

export function buildFoundry(g) {
  const med = buildMedievalFoundry();
  const industrial = buildIndustrialFoundry();
  const modern = buildModernFoundry();
  industrial.visible = false;
  modern.visible = false;

  g.add(med, industrial, modern);
  g.userData.eraModels = {
    medieval: med,
    industrial,
    modern,
  };
  g.userData.eraChimneys = {
    medieval: [{ x: -0.22, y: 0.88, z: -0.22, color: "dark" }],
    industrial: [{ x: 0.34, y: 1.0, z: -0.24, color: "dark" }],
    modern: Array.of(),
  };
  g.userData.eraSparks = {
    medieval: [
      { x: -0.22, y: 0.13, z: -0.02, spread: 0.035, height: 0.22 },
      { x: -0.22, y: 0.16, z: 0.22, spread: 0.03, height: 0.18 },
    ],
    industrial: [{ x: -0.18, y: 0.24, z: 0.25, spread: 0.04, height: 0.22 }],
    modern: Array.of(),
  };
  g.userData.chimneys = g.userData.eraChimneys.medieval;
  g.userData.sparks = g.userData.eraSparks.medieval;
  return 1.06;
}
