import * as THREE from "three";
import { box, cyl, pitchedRoof } from "../meshPrimitives.js";
import { buildBlueprintGroup } from "../builders/blueprintBuilder.js";
import { buildMillWaterSystem } from "../prefabs/era2Prefabs.js";

function buildMedievalPowderMill() {
  // Архитектура II эпохи (Ренессанс — Водяная пороховая мельница XVI века с защитным валом и рельефной лёгкой кровлей)
  const earthBerm = 0x57534e;
  const darkWood = 0x451a03;
  const oakWood = 0x78350f;
  const warmTimber = 0x92400e;
  const shingleTile = 0x854d0e;
  const shingleDark = 0x451a03;
  const stone = 0x64748b;
  const darkStone = 0x475569;
  const lightStone = 0x94a3b8;
  const limePlaster = 0xfef3c7;
  const sulfurYellow = 0xeab308;
  const saltpeterWhite = 0xf8fafc;
  const charcoalBlack = 0x1e293b;
  const bronze = 0xb45309;

  const hx = 0.07;
  const hz = -0.15;
  const frontZ = hz + 0.19;
  const doorX = hx - 0.09;
  const millX = -0.15;
  const millZ = 0.22;

  const framePosts = Array.of(hx - 0.22, hx, hx + 0.22).flatMap((dx) =>
    Array.of(hz - 0.17, hz + 0.17).map((dz) => ({
      box: [0.022, 0.13, 0.022],
      color: darkWood,
      pos: [dx, 0.387, dz],
    })),
  );

  const upperShutters = Array.of(hx - 0.11, hx + 0.11).flatMap((wx) =>
    Array.of(
      {
        box: [0.072, 0.068, 0.018],
        color: darkWood,
        pos: [wx, 0.387, hz + 0.182],
      },
      {
        box: [0.054, 0.05, 0.022],
        color: warmTimber,
        pos: [wx, 0.387, hz + 0.184],
      },
    ),
  );

  const pestles = Array.of(
    Array.of(millX - 0.036, 0.205),
    Array.of(millX + 0.036, 0.235),
  ).flatMap(([px, py]) =>
    Array.of(
      { box: [0.024, 0.135, 0.024], color: warmTimber, pos: [px, py, millZ] },
      {
        box: [0.03, 0.022, 0.03],
        color: bronze,
        pos: [px, py - 0.068, millZ],
      },
    ),
  );

  const ingredientTubs = Array.of(
    Array.of(0.01, 0.22, saltpeterWhite),
    Array.of(0.08, 0.31, sulfurYellow),
    Array.of(-0.01, 0.33, charcoalBlack),
  ).map(([cx, cz, col]) => ({
    prefab: "barrel",
    props: {
      x: cx,
      baseY: 0.03,
      z: cz,
      radius: 0.032,
      height: 0.072,
      woodColor: oakWood,
      hoopColor: bronze,
      fillColor: col,
    },
  }));

  const powderKegs = Array.of(
    Array.of(0.19, 0.19, 0.048, 0.095),
    Array.of(0.29, 0.19, 0.048, 0.095),
    Array.of(0.19, 0.29, 0.048, 0.095),
    Array.of(0.29, 0.29, 0.048, 0.095),
    Array.of(0.24, 0.24, 0.143, 0.085),
  ).map(([bx, bz, by, h]) => ({
    prefab: "barrel",
    props: {
      x: bx,
      baseY: by,
      z: bz,
      radius: 0.035,
      height: h,
      woodColor: oakWood,
      hoopColor: bronze,
    },
  }));

  const items = Array.of(
    // 1. Загородная площадка с защитным земляным валом-бруствером
    { box: [0.88, 0.03, 0.88], color: earthBerm, pos: [0, 0.015, 0] },
    { box: [0.62, 0.09, 0.06], color: earthBerm, pos: [0.09, 0.075, -0.4] },
    { box: [0.06, 0.09, 0.78], color: earthBerm, pos: [0.4, 0.075, 0] },

    // 2. Толстостенный каменный корпус толчейного цеха (префабы archedPortal и coppiRoof)
    { box: [0.52, 0.05, 0.42], color: darkStone, pos: [hx, 0.055, hz] },
    { box: [0.48, 0.22, 0.38], color: stone, pos: [hx, 0.19, hz] },
    {
      box: [0.04, 0.22, 0.41],
      color: darkStone,
      pos: [hx - 0.23, 0.19, hz],
    },
    {
      box: [0.04, 0.22, 0.41],
      color: darkStone,
      pos: [hx + 0.23, 0.19, hz],
    },
    {
      prefab: "archedPortal",
      props: {
        x: doorX,
        z: frontZ,
        baseY: 0.04,
        innerR: 0.04,
        pillarW: 0.02,
        doorH: 0.15,
        stoneColor: lightStone,
        keystoneColor: darkStone,
        doorColor: oakWood,
        stepW: 0.13,
        stepH: 0.022,
      },
    },
    {
      box: [0.092, 0.088, 0.02],
      color: lightStone,
      pos: [hx + 0.11, 0.185, frontZ + 0.006],
    },
    {
      box: [0.07, 0.066, 0.024],
      color: 0xfef08a,
      emissive: 0xf59e0b,
      pos: [hx + 0.11, 0.185, frontZ + 0.009],
    },

    // Верхний фахверковый ярус проветривания
    { box: [0.5, 0.022, 0.4], color: darkWood, pos: [hx, 0.311, hz] },
    { box: [0.46, 0.13, 0.36], color: limePlaster, pos: [hx, 0.387, hz] },
    ...framePosts,
    ...upperShutters,

    // Рельефная лёгкая кровля со светлым тимпаном и консолями (префаб coppiRoof)
    {
      prefab: "coppiRoof",
      props: {
        w: 0.54,
        h: 0.2,
        d: 0.43,
        x: hx,
        y: 0.452,
        z: hz,
        roofColor: shingleTile,
        ridgeColor: shingleDark,
        gableColor: limePlaster,
        consoleColor: darkWood,
        withGable: true,
        consolesZ: 0.185,
        consoleSize: [0.018, 0.024, 0.048],
        consoleXs: Array.of(hx - 0.18, hx - 0.06, hx + 0.06, hx + 0.18),
      },
    },

    // 3. Толчейная ступа с бронзовыми пестами для смешивания пороховой мякоти
    { box: [0.18, 0.1, 0.14], color: oakWood, pos: [millX, 0.08, millZ] },
    { box: [0.19, 0.014, 0.15], color: bronze, pos: [millX, 0.115, millZ] },
    {
      box: [0.14, 0.012, 0.1],
      color: charcoalBlack,
      pos: [millX, 0.132, millZ],
    },
    {
      box: [0.02, 0.23, 0.022],
      color: darkWood,
      pos: [millX - 0.082, 0.145, millZ],
    },
    {
      box: [0.02, 0.23, 0.022],
      color: darkWood,
      pos: [millX + 0.082, 0.145, millZ],
    },
    { box: [0.19, 0.02, 0.024], color: darkWood, pos: [millX, 0.25, millZ] },
    ...pestles,

    // 4. Трёхкомпонентный участок (селитра, сера, уголь) и склад бочонков (префабы barrel)
    ...ingredientTubs,
    { box: [0.2, 0.018, 0.22], color: darkWood, pos: [0.24, 0.039, 0.24] },
    ...powderKegs,
  );

  const m = buildBlueprintGroup(items);

  // 5. Водовод-акведук, каменный канал и верхнебойное водяное колесо (префаб buildMillWaterSystem)
  const waterSys = buildMillWaterSystem({
    wheelX: -0.32,
    wheelZ: -0.14,
    wheelRadius: 0.145,
    wheelWidth: 0.088,
    wheelY: 0.19,
    axleLen: 0.28,
    axleCenterX: -0.23,
    flumeY: 0.36,
    stoneColor: stone,
    oakColor: oakWood,
    darkWood,
    timberColor: warmTimber,
  });
  m.add(waterSys.group);

  return { group: m, rotor: waterSys.rotor };
}

function buildIndustrialPowderMill() {
  const m = new THREE.Group();
  const stone = 0x475569;
  const brick = 0x991b1b;
  const darkBrick = 0x7f1d1d;
  const steel = 0x334155;
  const iron = 0x1e293b;
  const waterBlue = 0x0284c7;
  const sulfurYellow = 0xeab308;

  m.add(box(0.88, 0.03, 0.88, stone, 0, 0.015, 0));
  m.add(box(0.22, 0.022, 0.86, waterBlue, -0.3, 0.032, 0));

  m.add(box(0.56, 0.48, 0.48, brick, 0.08, 0.26, -0.12));
  for (const dx of [-0.18, 0.0, 0.18, 0.34]) {
    m.add(box(0.04, 0.5, 0.51, darkBrick, dx, 0.26, -0.12));
  }
  m.add(pitchedRoof(0.62, 0.18, 0.54, steel, 0.08, 0.5, -0.12));

  const wheel = cyl(0.15, 0.15, 0.1, 16, iron, -0.3, 0.2, -0.12);
  wheel.rotation.z = Math.PI / 2;
  m.add(wheel);

  m.add(box(0.26, 0.08, 0.2, iron, -0.06, 0.07, 0.24));
  for (const rx of [-0.12, 0.0]) {
    const millStone = cyl(0.065, 0.065, 0.035, 14, stone, rx, 0.16, 0.24);
    millStone.rotation.z = Math.PI / 2;
    m.add(millStone);
  }

  m.add(box(0.24, 0.04, 0.18, steel, 0.26, 0.05, 0.26));
  for (const [bx, bz, col] of [
    [0.2, 0.22, iron],
    [0.31, 0.22, sulfurYellow],
    [0.2, 0.3, iron],
    [0.31, 0.3, iron],
  ]) {
    m.add(cyl(0.038, 0.038, 0.11, 10, col, bx, 0.125, bz));
  }

  return m;
}

function buildModernPowderMill() {
  const m = new THREE.Group();
  const concrete = 0x64748b;
  const darkConcrete = 0x475569;
  const wallLight = 0xf8fafc;
  const accentBlue = 0x0284c7;
  const steel = 0x334155;
  const hazardOrange = 0xf97316;

  m.add(box(0.88, 0.03, 0.88, concrete, 0, 0.015, 0));

  m.add(box(0.74, 0.44, 0.48, wallLight, -0.03, 0.24, -0.12));
  m.add(box(0.76, 0.045, 0.5, accentBlue, -0.03, 0.44, -0.12));
  m.add(pitchedRoof(0.78, 0.14, 0.52, steel, -0.03, 0.465, -0.12));

  for (const dx of [-0.38, 0.32]) {
    m.add(box(0.04, 0.46, 0.52, darkConcrete, dx, 0.24, -0.12));
  }

  m.add(box(0.32, 0.16, 0.16, steel, -0.16, 0.11, 0.26));
  m.add(cyl(0.06, 0.06, 0.26, 14, accentBlue, -0.16, 0.22, 0.26));

  m.add(box(0.26, 0.03, 0.18, steel, 0.24, 0.045, 0.27));
  for (const [bx, bz] of [
    [0.18, 0.23],
    [0.29, 0.23],
    [0.18, 0.31],
    [0.29, 0.31],
  ]) {
    m.add(cyl(0.036, 0.036, 0.11, 10, hazardOrange, bx, 0.115, bz));
  }

  return m;
}

export function buildPowderMill(g) {
  const med = buildMedievalPowderMill();
  const industrial = buildIndustrialPowderMill();
  const modern = buildModernPowderMill();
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
    medieval: Array.of(),
    industrial: Array.of(),
    modern: Array.of(),
  };
  g.userData.chimneys = g.userData.eraChimneys.medieval;
  return 0.96;
}
