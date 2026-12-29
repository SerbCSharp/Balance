import * as THREE from "three";
import { box, cyl } from "../meshPrimitives.js";
import { buildBlueprintGroup } from "../builders/blueprintBuilder.js";

function buildMedievalBrickKiln() {
  const groundClay = 0x6e5c49;
  const darkWood = 0x3d3126;
  const agedWood = 0x5c4a38;
  const boardTint = 0x9c8770;
  const kilnClay = 0x9c5234;
  const kilnClayDark = 0x82432a;
  const firedBrick = 0xb35939;
  const rawClay = 0xad7847;
  const stoneTint = 0xb8b2a6;
  const stoneDark = 0x78736a;
  const emberOrange = 0xd97706;
  const emberGold = 0xf59e0b;
  const iron = 0x262626;

  const kx = -0.14;
  const kz = -0.15;
  const sx = 0.26;
  const sz = -0.18;

  const shedPosts = Array.of(
    Array.of(sx - 0.11, 0.03 + 0.275 * 0.5, sz - 0.11, 0.275),
    Array.of(sx - 0.11, 0.03 + 0.275 * 0.5, sz + 0.11, 0.275),
    Array.of(sx + 0.11, 0.03 + 0.24 * 0.5, sz - 0.11, 0.24),
    Array.of(sx + 0.11, 0.03 + 0.24 * 0.5, sz + 0.11, 0.24),
  );

  const rawBrickItems = Array.of(0, 1, 2).flatMap((row) =>
    Array.of(0, 1).map((col) => ({
      box: [0.075, 0.028, 0.16],
      color: rawClay,
      pos: [sx - 0.045 + col * 0.09, 0.045 + row * 0.036, sz],
      surface: "soil",
    })),
  );

  const firedBrickItems = Array.of(0, 1, 2, 3).flatMap((row) =>
    Array.of(0, 1).map((col) => ({
      box: [0.085, 0.03, 0.145],
      color: firedBrick,
      pos: [0.16 + col * 0.1, 0.06 + row * 0.036, 0.25],
      surface: "soil",
    })),
  );

  const kilnLogs = Array.of(0, 1).flatMap((row) =>
    Array.of(0, 1).map((col) =>
      Array.of(-0.03 + col * 0.042, 0.048 + row * 0.034, 0.27),
    ),
  );

  const items = Array.of(
    // 1. Глинисто-земляная площадка двора печи (верх на y = 0.03)
    {
      box: [0.88, 0.03, 0.88],
      color: groundClay,
      pos: [0, 0.015, 0],
      surface: "soil",
    },

    // 2. Каменное основание с карнизной плитой и круглый купольный горн
    {
      plinth: [0.5, 0.055, 0.44],
      color: stoneTint,
      capColor: stoneDark,
      pos: [kx, 0.057, kz],
      capH: 0.014,
      overhang: 0.008,
    },
    { cyl: [0.2, 0.22, 0.21, 14], color: kilnClay, pos: [kx, 0.19, kz] },
    { cyl: [0.216, 0.216, 0.013, 14], color: iron, pos: [kx, 0.232, kz] },
    { cyl: [0.206, 0.206, 0.013, 14], color: iron, pos: [kx, 0.275, kz] },

    // Сводчатый купол горна с верхним дымовым устьем
    { cone: [0.205, 0.17, 14], color: kilnClayDark, pos: [kx, 0.38, kz] },
    { cyl: [0.088, 0.105, 0.045, 12], color: kilnClay, pos: [kx, 0.455, kz] },
    { cyl: [0.112, 0.112, 0.02, 12], color: stoneTint, pos: [kx, 0.482, kz] },
    { cyl: [0.068, 0.068, 0.01, 12], color: 0x0f172a, pos: [kx, 0.494, kz] },

    // Чело топки (префаб clayFirebox)
    {
      prefab: "clayFirebox",
      props: {
        x: kx,
        y: 0.126,
        z: kz + 0.212,
        openingW: 0.088,
        openingH: 0.082,
        pillarW: 0.028,
        depth: 0.046,
        wallColor: kilnClay,
        fireColor: emberOrange,
        fireEmissive: emberGold,
      },
    },

    // 3. Навес-сушилка для сырцового кирпича (префаб leanToShed)
    {
      prefab: "leanToShed",
      props: {
        posts: shedPosts,
        postSize: 0.022,
        roofSize: [0.29, 0.018, 0.28],
        roofPos: [sx, 0.29, sz],
        roofRot: [0, 0, -0.16],
      },
    },
    ...rawBrickItems,

    // 4. Формовочный стол с глиной и деревянной формой-рамкой (префаб workBench)
    {
      prefab: "workBench",
      props: {
        w: 0.2,
        h: 0.09,
        d: 0.12,
        x: -0.22,
        y: 0.075,
        z: 0.26,
        topColor: boardTint,
        topH: 0.02,
        overhang: 0.01,
      },
    },
    {
      box: [0.09, 0.035, 0.07],
      color: rawClay,
      pos: [-0.25, 0.158, 0.26],
      surface: "soil",
    },
    {
      box: [0.06, 0.025, 0.045],
      color: agedWood,
      pos: [-0.16, 0.152, 0.26],
      surface: "wood",
    },

    // Поленница дров для топки горна (префаб logPile)
    {
      prefab: "logPile",
      props: {
        logs: kilnLogs,
        length: 0.13,
        radius: 0.018,
        segments: 6,
      },
    },

    // 5. Штабель готового обожжённого кирпича на деревянном поддоне
    {
      box: [0.21, 0.014, 0.17],
      color: darkWood,
      pos: [0.21, 0.037, 0.25],
      surface: "wood",
    },
    ...firedBrickItems,
  );

  return buildBlueprintGroup(items);
}

function buildIndustrialBrickKiln() {
  // Архитектура II эпохи (Ренессанс — Двухтопочная кирпичная печь с тяговой трубой и черепичной сушилкой)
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

  const kx = -0.14;
  const kz = -0.15;
  const sx = 0.27;
  const sz = -0.17;
  const tx = -0.25;
  const tz = 0.24;
  const wx = -0.02;
  const wz = 0.25;
  const bx = 0.24;
  const bz = 0.36;

  const buttresses = Array.of(kx - 0.245, kx, kx + 0.245).flatMap((dx) =>
    Array.of(
      { box: [0.048, 0.29, 0.43], color: darkBrick, pos: [dx, 0.235, kz] },
      { box: [0.056, 0.022, 0.445], color: stone, pos: [dx, 0.382, kz] },
    ),
  );

  const fireboxes = Array.of(kx - 0.118, kx + 0.118).map((dx) => ({
    prefab: "archedFirebox",
    props: {
      x: dx,
      z: kz + 0.203,
      baseY: 0.09,
      legH: 0.1,
      innerR: 0.051,
      archThick: 0.022,
      depth: 0.034,
      wallColor: brick,
      keystoneColor: travertine,
      pillarColor: darkBrick,
      fireColor: fireOrange,
      fireEmissive: fireGold,
      emissiveIntensity: 0.55,
    },
  }));

  const shedPosts = Array.of(sx - 0.105, sx + 0.105).flatMap((dx) =>
    Array.of(sz - 0.125, sz + 0.125).map((dz) => ({
      box: [0.022, 0.25, 0.022],
      color: darkWood,
      pos: [dx, 0.175, dz],
    })),
  );

  const rawBricks = Array.of(0, 1, 2).flatMap((row) =>
    Array.of(0, 1).map((col) => ({
      box: [0.072, 0.026, 0.19],
      color: rawClay,
      pos: [sx - 0.045 + col * 0.09, 0.065 + row * 0.042, sz],
    })),
  );

  const woodLogs = Array.of(0, 1, 2).flatMap((row) =>
    Array.of(0, 1, 2).map((col) =>
      Array.of(
        wx - 0.045 + col * 0.045 + (row % 2) * 0.008,
        0.062 + row * 0.036,
        wz,
      ),
    ),
  );

  const firedBricks = Array.of(0, 1, 2, 3).flatMap((row) =>
    Array.of(0, 1).map((col) => ({
      box: [0.085, 0.03, 0.15],
      color: freshBrick,
      pos: [0.19 + col * 0.1, 0.061 + row * 0.036, 0.22],
    })),
  );

  const items = Array.of(
    // 1. Мощёная площадка кирпичного двора
    { box: [0.88, 0.03, 0.88], color: groundStone, pos: [0, 0.015, 0] },

    // 2. Двухтопочная кирпичная обжиговая печь со сводами и железными стяжками
    { box: [0.56, 0.06, 0.45], color: stone, pos: [kx, 0.06, kz] },
    { box: [0.5, 0.29, 0.4], color: brick, pos: [kx, 0.235, kz] },
    ...buttresses,
    { box: [0.53, 0.024, 0.43], color: darkBrick, pos: [kx, 0.392, kz] },
    { box: [0.46, 0.045, 0.36], color: darkBrick, pos: [kx, 0.425, kz] },
    ...fireboxes,
    ...Array.of(0.285, 0.345).map((hy) => ({
      box: [0.556, 0.014, 0.446],
      color: iron,
      pos: [kx, hy, kz],
    })),

    // Высокая тяговая дымовая труба с травертиновым карнизом и оголовком
    { box: [0.19, 0.12, 0.19], color: darkBrick, pos: [kx, 0.5, kz - 0.06] },
    {
      cyl: [0.066, 0.088, 0.48, 8],
      color: brick,
      pos: [kx, 0.78, kz - 0.06],
    },
    {
      cyl: [0.096, 0.096, 0.026, 8],
      color: travertine,
      pos: [kx, 1.03, kz - 0.06],
    },
    {
      cyl: [0.088, 0.088, 0.035, 8],
      color: darkBrick,
      pos: [kx, 1.06, kz - 0.06],
    },
    {
      cyl: [0.052, 0.052, 0.01, 8],
      color: 0x0f172a,
      pos: [kx, 1.08, kz - 0.06],
    },

    // 3. Сушильный навес с черепичной кровлей coppi (префаб coppiRoof) и сырцовым кирпичом
    { box: [0.24, 0.022, 0.3], color: stone, pos: [sx, 0.041, sz] },
    ...shedPosts,
    {
      prefab: "coppiRoof",
      props: {
        w: 0.26,
        h: 0.105,
        d: 0.31,
        x: sx,
        y: 0.3,
        z: sz,
        roofColor: coppiTile,
        ridgeColor: coppiDark,
        gableColor: limePlaster,
        withGable: true,
      },
    },
    ...rawBricks,

    // 4. Формовочный верстак (префаб workBench) с глиной и деревянной формой
    {
      prefab: "workBench",
      props: {
        w: 0.2,
        h: 0.095,
        d: 0.12,
        x: tx,
        y: 0.078,
        z: tz,
        topColor: oakWood,
        topH: 0.02,
        overhang: 0.01,
      },
    },
    { box: [0.085, 0.036, 0.068], color: rawClay, pos: [tx - 0.04, 0.163, tz] },
    {
      box: [0.062, 0.024, 0.046],
      color: darkWood,
      pos: [tx + 0.05, 0.157, tz],
    },

    // 5. Поленница дров (префаб logPile) на поддоне
    { box: [0.15, 0.014, 0.16], color: darkWood, pos: [wx, 0.037, wz] },
    {
      prefab: "logPile",
      props: {
        logs: woodLogs,
        length: 0.14,
        radius: 0.018,
        barkColor: warmTimber,
        cutColor: freshCut,
        segments: 8,
      },
    },

    // 6. Штабель готового обожжённого кирпича и ручная тачка
    { box: [0.22, 0.016, 0.18], color: darkWood, pos: [0.24, 0.038, 0.22] },
    ...firedBricks,
    { box: [0.13, 0.042, 0.085], color: oakWood, pos: [bx, 0.072, bz] },
    { box: [0.095, 0.024, 0.065], color: freshBrick, pos: [bx, 0.102, bz] },
    {
      cyl: [0.034, 0.034, 0.014, 10],
      color: iron,
      pos: [bx - 0.082, 0.064, bz],
      rot: [Math.PI / 2, 0, 0],
    },
  );

  return buildBlueprintGroup(items);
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
  for (const dx of Array.of(-0.28, -0.11, 0.07, 0.24)) {
    m.add(box(0.035, 0.36, 0.45, darkConcrete, dx, 0.2, -0.14));
  }
  for (const dx of Array.of(-0.19, 0.15)) {
    m.add(box(0.11, 0.13, 0.025, fireOrange, dx, 0.13, 0.075, fireGold));
  }
  m.add(cyl(0.045, 0.062, 0.62, 12, steel, 0.28, 0.68, -0.22));
  m.add(cyl(0.068, 0.068, 0.024, 12, darkConcrete, 0.28, 0.98, -0.22));
  m.add(box(0.72, 0.02, 0.14, steel, -0.02, 0.07, 0.18));
  for (let i = 0; i < 4; i++) {
    m.add(box(0.09, 0.055, 0.1, freshBrick, -0.28 + i * 0.16, 0.11, 0.18));
  }
  for (const px of Array.of(-0.18, 0.14)) {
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
    medieval: Array.of({ x: -0.14, y: 0.52, z: -0.15, color: "dark" }),
    industrial: Array.of({ x: -0.14, y: 1.12, z: -0.21, color: "dark" }),
    modern: Array.of({ x: 0.28, y: 1.02, z: -0.22, color: "light" }),
  };
  g.userData.eraSparks = {
    medieval: Array.of(),
    industrial: Array.of(
      { x: -0.258, y: 0.15, z: 0.06, spread: 0.04, height: 0.28 },
      { x: -0.022, y: 0.15, z: 0.06, spread: 0.04, height: 0.28 },
    ),
    modern: Array.of(),
  };
  g.userData.chimneys = g.userData.eraChimneys.medieval;
  g.userData.sparks = g.userData.eraSparks.medieval;
  return 1.14;
}
