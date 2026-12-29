import * as THREE from "three";
import { box, cyl, pitchedRoof } from "../meshPrimitives.js";
import { buildBlueprintGroup } from "../builders/blueprintBuilder.js";

function buildMedievalSaltpeterWorks() {
  // Архитектура II эпохи (Ренессанс — Селитряная варница XVI века по трактатам Агриколы и Бирингуччо)
  const earthGround = 0x57534e;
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
  const compostSoil = 0x422006;
  const compostRipe = 0x5c3416;
  const ashGrey = 0x94a3b8;
  const saltWhite = 0xffffff;
  const saltCrystal = 0xf8fafc;
  const copper = 0xb45309;
  const fireOrange = 0xf97316;
  const iron = 0x1e293b;

  // 1. Слева: длинный открытый сарай-навес с двумя селитряными буртами (x = -0.28, z = -0.04)
  const sx = -0.28;
  const sz = -0.04;
  const shedPosts = Array.of(sx - 0.11, sx + 0.11).flatMap((dx) =>
    Array.of(
      Array.of(dx, 0.16, sz - 0.31, 0.26),
      Array.of(dx, 0.145, sz, 0.23),
      Array.of(dx, 0.13, sz + 0.31, 0.2),
    ),
  );

  // 2. Справа-сзади: одноэтажная каменная поварня (x = 0.23, z = -0.21)
  const hx = 0.23;
  const hz = -0.21;
  const frontZ = hz + 0.16;

  // Выносная кирпичная выпарная печь с медным котлом слева от поварни (без пересечения с крышей и карнизом)
  const fx = -0.04;
  const fz = -0.19;

  // 3. Справа спереди: каскад выщелачивательных чанов и кристаллизация
  const leachX = 0.04;
  const leachZ = 0.19;
  const leachLegs = Array.of(leachX - 0.038, leachX + 0.038).flatMap((lx) =>
    Array.of(leachZ - 0.038, leachZ + 0.038).map((lz) => ({
      box: [0.014, 0.08, 0.014],
      color: darkWood,
      pos: [lx, 0.07, lz],
    })),
  );

  const saltBarrels = Array.of(
    Array.of(0.24, saltWhite),
    Array.of(0.33, saltCrystal),
  ).map(([bx, col]) => ({
    prefab: "barrel",
    props: {
      x: bx,
      baseY: 0.046,
      z: 0.31,
      radius: 0.034,
      height: 0.088,
      woodColor: oakWood,
      hoopColor: iron,
      fillColor: col,
    },
  }));

  const items = Array.of(
    // Утрамбованный двор варницы
    { box: [0.88, 0.03, 0.88], color: earthGround, pos: [0, 0.015, 0] },

    // Длинный проветриваемый сарай-навес (префаб leanToShed) и два селитряных бурта
    {
      prefab: "leanToShed",
      props: {
        posts: shedPosts,
        postSize: 0.02,
        postColor: darkWood,
        roofSize: [0.27, 0.018, 0.7],
        roofPos: [sx, 0.265, sz],
        roofRot: [0.11, 0, 0],
        roofSurface: "wood",
      },
    },
    { box: [0.16, 0.068, 0.24], color: compostSoil, pos: [sx, 0.064, -0.2] },
    { box: [0.125, 0.026, 0.2], color: compostRipe, pos: [sx, 0.111, -0.2] },
    { box: [0.16, 0.068, 0.24], color: compostRipe, pos: [sx, 0.064, 0.12] },
    { box: [0.125, 0.026, 0.2], color: saltCrystal, pos: [sx, 0.111, 0.12] },

    // Кадка с древесной золой (поташом) у навеса
    {
      prefab: "barrel",
      props: {
        x: -0.26,
        baseY: 0.03,
        z: 0.34,
        radius: 0.036,
        height: 0.078,
        woodColor: oakWood,
        hoopColor: iron,
        fillColor: ashGrey,
      },
    },

    // Одноэтажная каменная поварня (справа-сзади)
    { box: [0.36, 0.045, 0.36], color: darkStone, pos: [hx, 0.052, hz] },
    { box: [0.32, 0.185, 0.32], color: stone, pos: [hx, 0.168, hz] },
    { box: [0.35, 0.022, 0.35], color: travertine, pos: [hx, 0.271, hz] },
    {
      prefab: "archedPortal",
      props: {
        x: hx,
        z: frontZ,
        baseY: 0.038,
        innerR: 0.036,
        pillarW: 0.018,
        doorH: 0.135,
        stoneColor: lightStone,
        keystoneColor: darkStone,
        doorColor: oakWood,
        stepW: 0.12,
        stepH: 0.018,
      },
    },
    {
      prefab: "coppiRoof",
      props: {
        w: 0.39,
        h: 0.15,
        d: 0.38,
        x: hx,
        y: 0.282,
        z: hz,
        roofColor: coppiTile,
        ridgeColor: coppiDark,
        gableColor: limePlaster,
        consoleColor: darkWood,
        withGable: true,
        consolesZ: 0.165,
        consoleSize: [0.016, 0.022, 0.042],
        consoleXs: Array.of(hx - 0.11, hx, hx + 0.11),
      },
    },

    // Выносная кирпичная выпарная печь с большим медным котлом и дымовой трубой (полностью открыта слева от поварни)
    { box: [0.19, 0.19, 0.22], color: brick, pos: [fx, 0.125, fz] },
    { box: [0.21, 0.02, 0.24], color: travertine, pos: [fx, 0.23, fz] },
    {
      prefab: "archedFirebox",
      props: {
        x: fx,
        z: fz + 0.105,
        baseY: 0.055,
        legH: 0.055,
        innerR: 0.034,
        archThick: 0.016,
        depth: 0.028,
        wallColor: brick,
        keystoneColor: travertine,
        pillarColor: brick,
        fireColor: fireOrange,
        fireEmissive: fireOrange,
        emissiveIntensity: 0.4,
      },
    },
    {
      cyl: [0.072, 0.056, 0.075, 14],
      color: copper,
      pos: [fx, 0.275, fz + 0.03],
    },
    {
      cyl: [0.062, 0.062, 0.01, 14],
      color: saltCrystal,
      pos: [fx, 0.314, fz + 0.03],
    },
    {
      prefab: "era2Chimney",
      props: {
        x: fx,
        y: 0.45,
        z: fz - 0.075,
        w: 0.1,
        h: 0.44,
        brickColor: darkBrick,
        trimColor: travertine,
      },
    },

    // Каскад выщелачивательных чанов (префабы barrel)
    ...leachLegs,
    {
      prefab: "barrel",
      props: {
        x: leachX,
        baseY: 0.102,
        z: leachZ,
        radius: 0.052,
        height: 0.094,
        woodColor: oakWood,
        hoopColor: iron,
        fillColor: compostSoil,
      },
    },
    {
      box: [0.022, 0.014, 0.075],
      color: warmTimber,
      pos: [leachX, 0.112, 0.275],
    },
    {
      prefab: "barrel",
      props: {
        x: leachX,
        baseY: 0.03,
        z: 0.33,
        radius: 0.044,
        height: 0.074,
        woodColor: oakWood,
        hoopColor: iron,
        fillColor: saltCrystal,
      },
    },

    // Кристаллизационный лоток и бочки с белой селитрой
    { box: [0.16, 0.042, 0.12], color: oakWood, pos: [0.28, 0.051, 0.14] },
    {
      box: [0.132, 0.018, 0.092],
      color: saltWhite,
      pos: [0.28, 0.076, 0.14],
    },
    { box: [0.18, 0.016, 0.13], color: darkWood, pos: [0.285, 0.038, 0.31] },
    ...saltBarrels,
  );

  return buildBlueprintGroup(items);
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
  for (const dx of Array.of(-0.35, -0.14, 0.07, 0.25)) {
    m.add(box(0.045, 0.46, 0.47, darkBrick, dx, 0.24, -0.14));
  }
  m.add(pitchedRoof(0.7, 0.18, 0.5, steel, -0.05, 0.46, -0.14));

  for (const dx of Array.of(-0.24, 0.06)) {
    m.add(box(0.11, 0.1, 0.025, 0xfef08a, dx, 0.28, 0.085, 0xf59e0b));
  }

  m.add(box(0.16, 0.2, 0.16, darkBrick, 0.34, 0.12, -0.24));
  m.add(cyl(0.048, 0.065, 0.78, 12, brick, 0.34, 0.58, -0.24));
  m.add(cyl(0.068, 0.068, 0.025, 12, iron, 0.34, 0.96, -0.24));

  for (const vx of Array.of(-0.24, -0.04)) {
    m.add(cyl(0.085, 0.085, 0.16, 14, iron, vx, 0.11, 0.23));
    m.add(cyl(0.075, 0.075, 0.012, 14, saltWhite, vx, 0.192, 0.23));
  }

  m.add(box(0.28, 0.04, 0.18, steel, 0.24, 0.05, 0.26));
  for (const [bx, bz, col] of Array.of(
    Array.of(0.17, 0.22, saltWhite),
    Array.of(0.29, 0.22, saltCrystal),
    Array.of(0.17, 0.3, saltCrystal),
    Array.of(0.29, 0.3, saltWhite),
  )) {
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

  for (const rx of Array.of(-0.26, -0.08)) {
    m.add(cyl(0.075, 0.075, 0.26, 16, steel, rx, 0.16, 0.22));
    m.add(cyl(0.078, 0.078, 0.025, 16, accentBlue, rx, 0.29, 0.22));
  }

  m.add(box(0.32, 0.03, 0.18, steel, 0.22, 0.045, 0.26));
  for (const [bx, by, col] of Array.of(
    Array.of(0.14, 0.09, saltWhite),
    Array.of(0.29, 0.09, saltSky),
    Array.of(0.215, 0.15, saltWhite),
  )) {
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
    medieval: Array.of({ x: -0.04, y: 0.71, z: -0.265, color: "dark" }),
    industrial: Array.of({ x: 0.34, y: 1.0, z: -0.24, color: "dark" }),
    modern: Array.of(),
  };
  g.userData.eraSparks = {
    medieval: Array.of({
      x: -0.04,
      y: 0.11,
      z: -0.07,
      spread: 0.03,
      height: 0.22,
    }),
    industrial: Array.of(),
    modern: Array.of(),
  };
  g.userData.chimneys = g.userData.eraChimneys.medieval;
  g.userData.sparks = g.userData.eraSparks.medieval;
  return 1.04;
}
