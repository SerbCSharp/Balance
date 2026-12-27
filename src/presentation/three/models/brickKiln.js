import * as THREE from "three";
import {
  box,
  cyl,
  cone,
  pitchedRoof,
  romanArch,
  solidArchGlow,
  tiledRoof,
} from "../meshPrimitives.js";

function buildMedievalBrickKiln() {
  // Стадия I эпохи (Средневековый напольный обжиговый горн с открытым куполом)
  const m = new THREE.Group();
  const groundClay = 0x78350f;
  const darkWood = 0x451a03;
  const oakWood = 0x78350f;
  const warmTimber = 0x92400e;
  const brick = 0x991b1b;
  const darkBrick = 0x7f1d1d;
  const freshBrick = 0xdc2626;
  const rawClay = 0xb45309;
  const stone = 0x64748b;
  const lightStone = 0x94a3b8;
  const fireOrange = 0xf97316;
  const fireGold = 0xfef08a;
  const iron = 0x334155;

  // 1. Глинистая площадка двора печи (верх на y = 0.03)
  m.add(box(0.88, 0.03, 0.88, groundClay, 0, 0.015, 0));

  // 2. Каменное основание и круглый купольный горн без высокой трубы (слева-сзади)
  const kx = -0.14;
  const kz = -0.15;
  m.add(box(0.5, 0.055, 0.44, stone, kx, 0.057, kz));

  // Цилиндрическая обжиговая камера (y = 0.085..0.295)
  m.add(cyl(0.2, 0.22, 0.21, 14, brick, kx, 0.19, kz));

  // Железные стяжные обручи подняты строго выше арки топки (без пересечений)
  m.add(cyl(0.216, 0.216, 0.013, 14, iron, kx, 0.232, kz));
  m.add(cyl(0.206, 0.206, 0.013, 14, iron, kx, 0.275, kz));

  // Низкий сводчатый купол горна с верхним дымовым устьем (y = 0.295..0.485)
  m.add(cone(0.205, 0.17, 14, darkBrick, kx, 0.38, kz));
  m.add(cyl(0.088, 0.105, 0.045, 12, brick, kx, 0.455, kz));
  m.add(cyl(0.112, 0.112, 0.02, 12, lightStone, kx, 0.482, kz));
  m.add(cyl(0.068, 0.068, 0.01, 12, 0x0f172a, kx, 0.494, kz));

  // Вынесенный вперёд сводчатый портал топки с бесшовным оранжевым жаром
  const portalZ = kz + 0.212;
  for (const px of [kx - 0.062, kx + 0.062]) {
    m.add(box(0.022, 0.06, 0.048, lightStone, px, 0.115, portalZ));
  }
  m.add(romanArch(0.052, 0.022, 0.048, brick, kx, 0.145, portalZ, lightStone));
  m.add(
    solidArchGlow(
      0.051,
      0.06,
      0.038,
      fireOrange,
      fireGold,
      kx,
      0.085,
      portalZ - 0.002,
      0.55,
    ),
  );

  // 3. Навес-сушилка для сырцового кирпича со стойками, подогнанными под наклон ската (справа-сзади)
  const sx = 0.26;
  const sz = -0.18;
  for (const [dx, postH] of [
    [sx - 0.11, 0.275],
    [sx + 0.11, 0.24],
  ]) {
    for (const dz of [sz - 0.11, sz + 0.11]) {
      m.add(box(0.022, postH, 0.022, darkWood, dx, 0.03 + postH * 0.5, dz));
    }
  }
  const shedRoof = box(0.29, 0.018, 0.28, oakWood, sx, 0.29, sz);
  shedRoof.rotation.z = -0.16;
  m.add(shedRoof);

  for (let row = 0; row < 3; row++) {
    for (let col = 0; col < 2; col++) {
      m.add(
        box(
          0.075,
          0.028,
          0.16,
          rawClay,
          sx - 0.045 + col * 0.09,
          0.045 + row * 0.036,
          sz,
        ),
      );
    }
  }

  // 4. Формовочный стол с глиной и деревянной формой-рамкой (слева спереди)
  m.add(box(0.22, 0.02, 0.14, oakWood, -0.22, 0.13, 0.26));
  for (const dx of [-0.31, -0.13]) {
    for (const dz of [0.21, 0.31]) {
      m.add(box(0.02, 0.1, 0.02, darkWood, dx, 0.075, dz));
    }
  }
  m.add(box(0.09, 0.035, 0.07, rawClay, -0.25, 0.158, 0.26));
  m.add(box(0.06, 0.025, 0.045, darkWood, -0.16, 0.152, 0.26));

  // Поленница дров для топки горна (по центру спереди)
  for (let row = 0; row < 2; row++) {
    for (let col = 0; col < 2; col++) {
      const log = cyl(
        0.018,
        0.018,
        0.13,
        6,
        warmTimber,
        -0.03 + col * 0.042,
        0.048 + row * 0.034,
        0.27,
      );
      log.rotation.x = Math.PI / 2;
      m.add(log);
    }
  }

  // 5. Штабель готового обожжённого кирпича на деревянном поддоне (справа спереди)
  m.add(box(0.21, 0.014, 0.17, darkWood, 0.21, 0.037, 0.25));
  for (let row = 0; row < 4; row++) {
    for (let col = 0; col < 2; col++) {
      m.add(
        box(
          0.085,
          0.03,
          0.145,
          freshBrick,
          0.16 + col * 0.1,
          0.06 + row * 0.036,
          0.25,
        ),
      );
    }
  }

  return m;
}

function buildIndustrialBrickKiln() {
  // Стадия II эпохи (Ренессанс — Итальянская многокамерная обжиговая печь fornace XVI века)
  const m = new THREE.Group();
  const groundStone = 0x57534e;
  const darkWood = 0x451a03;
  const oakWood = 0x78350f;
  const warmTimber = 0x92400e;
  const freshCut = 0xfde68a;
  const brick = 0x991b1b;
  const darkBrick = 0x7f1d1d;
  const freshBrick = 0xdc2626;
  const rawClay = 0xb45309;
  const limePlaster = 0xfef3c7;
  const coppiTile = 0xb91c1c;
  const coppiDark = 0x991b1b;
  const stone = 0x64748b;
  const travertine = 0xcbd5e1;
  const fireOrange = 0xf97316;
  const fireGold = 0xfef08a;
  const iron = 0x1e293b;

  m.add(box(0.88, 0.03, 0.88, groundStone, 0, 0.015, 0));

  const kx = -0.14;
  const kz = -0.15;

  m.add(box(0.56, 0.06, 0.45, stone, kx, 0.06, kz));
  m.add(box(0.5, 0.29, 0.4, brick, kx, 0.235, kz));

  for (const bx of [kx - 0.245, kx, kx + 0.245]) {
    m.add(box(0.048, 0.29, 0.43, darkBrick, bx, 0.235, kz));
    m.add(box(0.056, 0.022, 0.445, stone, bx, 0.382, kz));
  }

  m.add(box(0.53, 0.024, 0.43, darkBrick, kx, 0.392, kz));
  m.add(box(0.46, 0.045, 0.36, darkBrick, kx, 0.425, kz));

  for (const dx of [kx - 0.118, kx + 0.118]) {
    for (const px of [dx - 0.062, dx + 0.062]) {
      m.add(box(0.022, 0.1, 0.034, darkBrick, px, 0.14, kz + 0.205));
    }
    m.add(
      romanArch(0.051, 0.022, 0.034, brick, dx, 0.19, kz + 0.205, travertine),
    );
    m.add(
      solidArchGlow(
        0.05,
        0.1,
        0.026,
        fireOrange,
        fireGold,
        dx,
        0.09,
        kz + 0.202,
        0.55,
      ),
    );
  }

  for (const hy of [0.285, 0.345]) {
    m.add(box(0.556, 0.014, 0.446, iron, kx, hy, kz));
  }

  m.add(box(0.19, 0.12, 0.19, darkBrick, kx, 0.5, kz - 0.06));
  m.add(cyl(0.066, 0.088, 0.48, 8, brick, kx, 0.78, kz - 0.06));
  m.add(cyl(0.096, 0.096, 0.026, 8, travertine, kx, 1.03, kz - 0.06));
  m.add(cyl(0.088, 0.088, 0.035, 8, darkBrick, kx, 1.06, kz - 0.06));
  m.add(cyl(0.052, 0.052, 0.01, 8, 0x0f172a, kx, 1.08, kz - 0.06));

  const sx = 0.27;
  const sz = -0.17;
  m.add(box(0.24, 0.022, 0.3, stone, sx, 0.041, sz));
  for (const dx of [sx - 0.105, sx + 0.105]) {
    for (const dz of [sz - 0.125, sz + 0.125]) {
      m.add(box(0.022, 0.25, 0.022, darkWood, dx, 0.175, dz));
    }
  }
  m.add(pitchedRoof(0.22, 0.09, 0.26, limePlaster, sx, 0.3, sz));
  m.add(tiledRoof(0.26, 0.105, 0.31, coppiTile, coppiDark, sx, 0.3, sz));

  for (let row = 0; row < 3; row++) {
    for (let col = 0; col < 2; col++) {
      m.add(
        box(
          0.072,
          0.026,
          0.19,
          rawClay,
          sx - 0.045 + col * 0.09,
          0.065 + row * 0.042,
          sz,
        ),
      );
    }
  }

  const tx = -0.25;
  const tz = 0.24;
  m.add(box(0.22, 0.02, 0.14, oakWood, tx, 0.135, tz));
  for (const dx of [tx - 0.09, tx + 0.09]) {
    for (const dz of [tz - 0.05, tz + 0.05]) {
      m.add(box(0.02, 0.105, 0.02, darkWood, dx, 0.082, dz));
    }
  }
  m.add(box(0.085, 0.036, 0.068, rawClay, tx - 0.04, 0.163, tz));
  m.add(box(0.062, 0.024, 0.046, darkWood, tx + 0.05, 0.157, tz));

  const wx = -0.02;
  const wz = 0.25;
  m.add(box(0.15, 0.014, 0.16, darkWood, wx, 0.037, wz));
  for (let row = 0; row < 3; row++) {
    for (let col = 0; col < 3; col++) {
      const lx = wx - 0.045 + col * 0.045 + (row % 2) * 0.008;
      const ly = 0.062 + row * 0.036;
      const log = cyl(0.018, 0.018, 0.14, 8, warmTimber, lx, ly, wz);
      log.rotation.x = Math.PI / 2;
      m.add(log);
      const cut = cyl(0.014, 0.014, 0.144, 8, freshCut, lx, ly, wz);
      cut.rotation.x = Math.PI / 2;
      m.add(cut);
    }
  }

  m.add(box(0.22, 0.016, 0.18, darkWood, 0.24, 0.038, 0.22));
  for (let row = 0; row < 4; row++) {
    for (let col = 0; col < 2; col++) {
      m.add(
        box(
          0.085,
          0.03,
          0.15,
          freshBrick,
          0.19 + col * 0.1,
          0.061 + row * 0.036,
          0.22,
        ),
      );
    }
  }

  const bx = 0.24;
  const bz = 0.36;
  m.add(box(0.13, 0.042, 0.085, oakWood, bx, 0.072, bz));
  m.add(box(0.095, 0.024, 0.065, freshBrick, bx, 0.102, bz));
  const barrowWheel = cyl(0.034, 0.034, 0.014, 10, iron, bx - 0.082, 0.064, bz);
  barrowWheel.rotation.x = Math.PI / 2;
  m.add(barrowWheel);

  return m;
}

function buildModernBrickKiln() {
  const m = new THREE.Group();
  const concrete = 0x64748b;
  const darkConcrete = 0x475569;
  const steel = 0x334155;
  const brickWall = 0x991b1b;
  const freshBrick = 0xdc2626;
  const fireOrange = 0xf97316;
  const fireGold = 0xfef08a;
  const palletWood = 0x92400e;

  m.add(box(0.88, 0.03, 0.88, concrete, 0, 0.015, 0));

  m.add(box(0.76, 0.34, 0.42, brickWall, -0.02, 0.2, -0.14));
  m.add(box(0.78, 0.04, 0.44, steel, -0.02, 0.38, -0.14));

  for (const dx of [-0.28, -0.11, 0.07, 0.24]) {
    m.add(box(0.035, 0.36, 0.45, darkConcrete, dx, 0.2, -0.14));
  }

  for (const dx of [-0.19, 0.15]) {
    m.add(box(0.11, 0.13, 0.025, fireOrange, dx, 0.13, 0.075, fireGold));
  }

  m.add(cyl(0.045, 0.062, 0.62, 12, steel, 0.28, 0.68, -0.22));
  m.add(cyl(0.068, 0.068, 0.024, 12, darkConcrete, 0.28, 0.98, -0.22));

  m.add(box(0.72, 0.02, 0.14, steel, -0.02, 0.07, 0.18));
  for (let i = 0; i < 4; i++) {
    m.add(box(0.09, 0.055, 0.1, freshBrick, -0.28 + i * 0.16, 0.11, 0.18));
  }
  for (const px of [-0.18, 0.14]) {
    m.add(box(0.18, 0.018, 0.16, palletWood, px, 0.04, 0.34));
    m.add(box(0.15, 0.12, 0.13, freshBrick, px, 0.11, 0.34));
  }
  return m;
}

export function buildBrickKiln(g) {
  const med = buildMedievalBrickKiln();
  const industrial = buildIndustrialBrickKiln();
  const modern = buildModernBrickKiln();
  industrial.visible = false;
  modern.visible = false;
  g.add(med, industrial, modern);
  g.userData.eraModels = {
    medieval: med,
    industrial,
    modern,
  };
  g.userData.eraChimneys = {
    medieval: [{ x: -0.14, y: 0.52, z: -0.15, color: "dark" }],
    industrial: [{ x: -0.14, y: 1.12, z: -0.21, color: "dark" }],
    modern: [{ x: 0.28, y: 1.02, z: -0.22, color: "light" }],
  };
  g.userData.eraSparks = {
    medieval: [{ x: -0.14, y: 0.14, z: 0.08, spread: 0.04, height: 0.26 }],
    industrial: [
      { x: -0.258, y: 0.15, z: 0.06, spread: 0.04, height: 0.28 },
      { x: -0.022, y: 0.15, z: 0.06, spread: 0.04, height: 0.28 },
    ],
    modern: Array.of(),
  };
  g.userData.chimneys = g.userData.eraChimneys.medieval;
  g.userData.sparks = g.userData.eraSparks.medieval;
  return 1.14;
}
