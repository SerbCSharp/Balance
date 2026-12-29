import * as THREE from "three";
import { box, cyl, pitchedRoof } from "../meshPrimitives.js";
import { buildBlueprintGroup } from "../builders/blueprintBuilder.js";

function buildMedievalGlassworks() {
  // Архитектура II эпохи (Ренессанс — Муранская стеклодувная мастерская fornace da vetro XVI века, Группа Б)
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

  const hx = -0.2;
  const hz = -0.17;
  const frontZ = hz + 0.18;
  const doorX = -0.29;
  const fx = 0.25;
  const fz = -0.17;

  const framePosts = Array.of(hx - 0.17, hx + 0.17).flatMap((dx) =>
    Array.of(hz - 0.17, hz + 0.17).map((dz) => ({
      box: [0.024, 0.2, 0.024],
      color: darkWood,
      pos: [dx, 0.404, dz],
    })),
  );

  const upperWindows = Array.of(
    Array.of(hx + 0.085, 0.19),
    Array.of(hx - 0.085, 0.4),
    Array.of(hx + 0.085, 0.4),
  ).flatMap(([wx, wy]) =>
    Array.of(
      {
        box: [0.078, 0.092, 0.02],
        color: travertine,
        pos: [wx, wy, frontZ + 0.006],
      },
      {
        box: [0.058, 0.072, 0.024],
        color: 0xfef08a,
        emissive: 0xf59e0b,
        pos: [wx, wy, frontZ + 0.009],
      },
    ),
  );

  const sideLogs = Array.of(0, 1).flatMap((row) =>
    Array.of(0, 1).map((col) =>
      Array.of(hx - 0.255 + col * 0.038, 0.072 + row * 0.036, hz),
    ),
  );

  const items = Array.of(
    // 1. Булыжно-каменный двор мастерской с поребриком
    { box: [0.9, 0.03, 0.9], color: darkStone, pos: [0, 0.015, 0] },
    { box: [0.84, 0.01, 0.84], color: lightStone, pos: [0, 0.035, 0] },

    // 2. Ремесленное здание стеклодувной мастерской (префабы coppiRoof и archedPortal)
    { box: [0.4, 0.05, 0.4], color: darkStone, pos: [hx, 0.065, hz] },
    { box: [0.36, 0.19, 0.36], color: stone, pos: [hx, 0.185, hz] },
    { box: [0.39, 0.024, 0.39], color: travertine, pos: [hx, 0.292, hz] },
    { box: [0.36, 0.2, 0.36], color: limePlaster, pos: [hx, 0.404, hz] },
    ...framePosts,
    { box: [0.39, 0.022, 0.38], color: travertine, pos: [hx, 0.515, hz] },

    {
      prefab: "coppiRoof",
      props: {
        w: 0.42,
        h: 0.19,
        d: 0.42,
        x: hx,
        y: 0.526,
        z: hz,
        roofColor: coppiTile,
        ridgeColor: coppiDark,
        gableColor: limePlaster,
        consoleColor: darkWood,
        withGable: true,
        consolesZ: 0.185,
        consoleY: -0.028,
        consoleSize: [0.018, 0.024, 0.048],
        consoleXs: Array.of(hx - 0.13, hx, hx + 0.13),
      },
    },
    {
      prefab: "archedPortal",
      props: {
        x: doorX,
        z: frontZ + 0.002,
        baseY: 0.04,
        innerR: 0.04,
        pillarW: 0.024,
        doorH: 0.16,
        depth: 0.028,
        stoneColor: travertine,
        keystoneColor: lightStone,
        doorColor: oakWood,
        withStep: false,
      },
    },
    ...upperWindows,

    // Дровяной навес у левой стены мастерской с поленницей (префаб logPile)
    { box: [0.11, 0.014, 0.22], color: darkWood, pos: [hx - 0.235, 0.047, hz] },
    ...Array.of(hz - 0.09, hz + 0.09).map((dz) => ({
      box: [0.018, 0.17, 0.018],
      color: darkWood,
      pos: [hx - 0.275, 0.125, dz],
    })),
    {
      prefab: "logPile",
      props: {
        logs: sideLogs,
        length: 0.18,
        radius: 0.016,
        barkColor: warmTimber,
        cutColor: freshCut,
        segments: 8,
      },
    },
    {
      box: [0.14, 0.018, 0.25],
      color: coppiDark,
      pos: [hx - 0.235, 0.22, hz],
      rot: [0, 0, 0.25],
    },

    // 3. Сводчатая купольная стекловарная печь с топкой (префаб archedFirebox)
    { box: [0.31, 0.06, 0.31], color: darkStone, pos: [fx, 0.065, fz] },
    { cyl: [0.145, 0.155, 0.23, 16], color: brick, pos: [fx, 0.21, fz] },
    ...Array.of(0.105, 0.285).map((hy) => ({
      cyl: [0.158, 0.158, 0.013, 16],
      color: iron,
      pos: [fx, hy, fz],
    })),
    { cone: [0.15, 0.16, 16], color: darkBrick, pos: [fx, 0.405, fz] },
    { cyl: [0.056, 0.074, 0.44, 12], color: brick, pos: [fx, 0.67, fz] },
    { cyl: [0.082, 0.082, 0.024, 12], color: travertine, pos: [fx, 0.9, fz] },
    { cyl: [0.046, 0.046, 0.01, 12], color: 0x0f172a, pos: [fx, 0.913, fz] },
    {
      prefab: "archedFirebox",
      props: {
        x: fx,
        z: fz + 0.143,
        baseY: 0.095,
        legH: 0.07,
        innerR: 0.038,
        archThick: 0.018,
        depth: 0.036,
        wallColor: brick,
        keystoneColor: travertine,
        fireColor: fireOrange,
        fireEmissive: fireGold,
        emissiveIntensity: 0.55,
      },
    },

    // 4. Стойки для стеклодувной трубки и кадка с водой (префаб barrel)
    ...Array.of(0.055, 0.135).map((rz) => ({
      box: [0.014, 0.13, 0.014],
      color: iron,
      pos: [fx, 0.105, rz],
    })),
    {
      prefab: "barrel",
      props: {
        x: 0.36,
        baseY: 0.04,
        z: 0.06,
        radius: 0.038,
        height: 0.085,
        woodColor: oakWood,
        hoopColor: iron,
        fillColor: glassCyan,
      },
    },

    // 5. Ящик с кварцевым песком, бочонок поташа (префаб barrel) и витринный стол с готовым стеклом
    { box: [0.24, 0.075, 0.15], color: oakWood, pos: [-0.24, 0.078, 0.25] },
    { box: [0.2, 0.024, 0.11], color: sandGold, pos: [-0.24, 0.12, 0.25] },
    {
      prefab: "barrel",
      props: {
        x: -0.06,
        baseY: 0.04,
        z: 0.26,
        radius: 0.044,
        height: 0.11,
        woodColor: limePlaster,
        hoopColor: oakWood,
      },
    },

    { box: [0.28, 0.075, 0.15], color: oakWood, pos: [0.2, 0.078, 0.315] },
    { box: [0.3, 0.016, 0.17], color: darkWood, pos: [0.2, 0.122, 0.315] },

    {
      box: [0.085, 0.105, 0.01],
      color: glass,
      emissive: glassCyan,
      pos: [0.11, 0.18, 0.315],
    },
    {
      cyl: [0.024, 0.032, 0.075, 10],
      color: glass,
      pos: [0.2, 0.168, 0.315],
    },
    {
      cyl: [0.012, 0.016, 0.03, 10],
      color: glass,
      pos: [0.2, 0.215, 0.315],
    },
    {
      cyl: [0.022, 0.028, 0.068, 10],
      color: glassTeal,
      pos: [0.28, 0.164, 0.315],
    },
  );

  const m = buildBlueprintGroup(items);

  // Живая анимация: стеклодувная трубка с горизонтальной раскалённой каплей на козлах перед печью
  const medRotor = new THREE.Group();
  medRotor.position.set(fx, 0.175, 0.095);
  const pipe = cyl(0.008, 0.01, 0.2, 8, iron, 0, 0, 0.015);
  pipe.rotation.x = Math.PI / 2;
  medRotor.add(pipe);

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
  for (const dx of Array.of(-0.37, -0.15, 0.07, 0.27)) {
    m.add(box(0.045, 0.46, 0.49, darkBrick, dx, 0.24, -0.13));
  }
  m.add(pitchedRoof(0.74, 0.18, 0.52, steel, -0.05, 0.46, -0.13));

  for (const dx of Array.of(-0.24, 0.04)) {
    m.add(box(0.11, 0.12, 0.025, fireOrange, dx, 0.16, 0.105, fireGold));
  }

  m.add(box(0.16, 0.2, 0.16, darkBrick, 0.34, 0.12, -0.24));
  m.add(cyl(0.048, 0.065, 0.78, 12, brick, 0.34, 0.58, -0.24));
  m.add(cyl(0.068, 0.068, 0.025, 12, iron, 0.34, 0.96, -0.24));

  m.add(box(0.46, 0.025, 0.14, steel, -0.12, 0.11, 0.25));
  for (const rx of Array.of(-0.28, -0.18, -0.08, 0.02)) {
    const roll = cyl(0.014, 0.014, 0.13, 8, iron, rx, 0.132, 0.25);
    roll.rotation.x = Math.PI / 2;
    m.add(roll);
  }
  m.add(box(0.32, 0.012, 0.11, glass, -0.12, 0.15, 0.25, glassCyan));

  m.add(box(0.24, 0.04, 0.18, steel, 0.27, 0.05, 0.27));
  for (const [gx, gz] of Array.of(
    Array.of(0.21, 0.23),
    Array.of(0.32, 0.23),
    Array.of(0.21, 0.31),
    Array.of(0.32, 0.31),
  )) {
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
    medieval: Array.of({ x: 0.25, y: 0.94, z: -0.17, color: "dark" }),
    industrial: Array.of({ x: 0.34, y: 1.0, z: -0.24, color: "dark" }),
    modern: Array.of(),
  };
  g.userData.eraSparks = {
    medieval: Array.of({
      x: 0.25,
      y: 0.16,
      z: 0.01,
      spread: 0.035,
      height: 0.24,
    }),
    industrial: Array.of(
      { x: -0.24, y: 0.17, z: 0.12, spread: 0.04, height: 0.24 },
      { x: 0.04, y: 0.17, z: 0.12, spread: 0.04, height: 0.24 },
    ),
    modern: Array.of(),
  };
  g.userData.chimneys = g.userData.eraChimneys.medieval;
  g.userData.sparks = g.userData.eraSparks.medieval;
  return 0.98;
}
