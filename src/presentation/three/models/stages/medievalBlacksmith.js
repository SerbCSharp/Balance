import { buildBlueprintGroup } from "../../builders/blueprintBuilder.js";
import { buildGrindstone } from "../../prefabs/era1Prefabs.js";

export function buildMedievalBlacksmith() {
  const darkWood = 0x3d3126;
  const agedWood = 0x5c4a38;
  const weatheredTimber = 0x7a6248;
  const clayPlaster = 0xd4c7b0;
  const clayPlasterSide = 0xc2b297;
  const stoneTint = 0xb8b2a6;
  const stoneDark = 0x78736a;
  const yardGround = 0x6e6254;
  const forgePad = 0x5c5349;
  const leatherTan = 0x7a5638;
  const fireOrange = 0xf97316;
  const fireGold = 0xfef08a;
  const iron = 0x262626;
  const steel = 0x525760;
  const coalAnthracite = 0x524e48;

  const bx = -0.14;
  const bz = -0.12;
  const bw = 0.5;
  const bd = 0.48;
  const frontZ = bz + bd / 2;

  const fx = -0.245;
  const fz = -0.15;
  const forgeFrontZ = fz + 0.12;

  const ax = 0.04;
  const az = 0.22;

  const grindX = 0.31;
  const grindZ = 0.28;

  const items = Array.of(
    // 1. Утоптанный земляно-шлаковый двор кузницы (верх на y = 0.036)
    {
      box: [0.9, 0.03, 0.9],
      color: yardGround,
      pos: [0, 0.015, 0],
      surface: "soil",
    },
    {
      box: [0.82, 0.01, 0.82],
      color: forgePad,
      pos: [0, 0.035, 0],
      surface: "soil",
    },

    // 2. Каменный фундамент с контрфорсами и полуоткрытый сруб кузницы
    {
      prefab: "stoneFoundation",
      props: {
        w: bw,
        h: 0.1,
        d: bd,
        x: bx,
        y: 0.09,
        z: bz,
        capH: 0.018,
        overhang: 0.01,
        buttressW: 0.044,
        buttressD: 0.05,
      },
    },
    {
      box: [bw, 0.28, 0.045],
      color: clayPlaster,
      pos: [bx, 0.28, bz - bd / 2 + 0.022],
      surface: "plaster",
    },
    {
      box: [0.045, 0.28, bd - 0.045],
      color: clayPlasterSide,
      pos: [bx - bw / 2 + 0.022, 0.28, bz + 0.0225],
      surface: "plaster",
    },
    {
      box: [0.032, 0.28, 0.032],
      color: darkWood,
      pos: [bx - bw / 2 + 0.013, 0.28, bz - bd / 2 + 0.013],
    },
    {
      box: [0.032, 0.28, 0.032],
      color: darkWood,
      pos: [bx + bw / 2 - 0.013, 0.28, bz - bd / 2 + 0.013],
    },
    {
      box: [0.032, 0.28, 0.032],
      color: darkWood,
      pos: [bx - bw / 2 + 0.013, 0.28, frontZ - 0.013],
    },
    {
      box: [0.032, 0.28, 0.032],
      color: darkWood,
      pos: [bx + 0.02, 0.28, frontZ - 0.013],
    },
    {
      box: [0.032, 0.28, 0.032],
      color: darkWood,
      pos: [bx + bw / 2 - 0.013, 0.28, frontZ - 0.013],
    },
    {
      box: [bw + 0.028, 0.024, bd + 0.028],
      color: darkWood,
      pos: [bx, 0.428, bz],
    },

    // Крутая тёсовая крыша (префаб buildTimberRoof)
    {
      prefab: "timberRoof",
      props: {
        spanX: bw + 0.1,
        height: 0.29,
        lengthZ: bd + 0.08,
        gableInsetX: 0.05,
        gableInsetZ: 0.05,
        ridgeRadius: 0.016,
        x: bx,
        y: 0.44,
        z: bz,
      },
    },

    // 3. Каменный подиум горна с глинобитным устьем, зонтом и дымоходом (префаб clayFirebox)
    {
      plinth: [0.22, 0.15, 0.24],
      color: stoneTint,
      capColor: stoneDark,
      pos: [fx, 0.115, fz],
      capH: 0.022,
      overhang: 0.012,
    },
    {
      prefab: "clayFirebox",
      props: {
        x: fx,
        y: 0.236,
        z: forgeFrontZ,
        openingW: 0.088,
        openingH: 0.068,
        pillarW: 0.024,
        depth: 0.038,
        wallColor: clayPlaster,
        lintelColor: clayPlasterSide,
        surface: "plaster",
      },
    },

    {
      box: [0.22, 0.18, 0.22],
      color: clayPlaster,
      pos: [fx, 0.365, fz],
      surface: "plaster",
    },
    {
      prefab: "era1Chimney",
      props: {
        tiers: Array.of({
          size: [0.15, 0.34, 0.15],
          color: clayPlaster,
          pos: [fx, 0.625, fz],
          surface: "plaster",
        }),
        capSize: [0.175, 0.026, 0.175],
        capPos: [fx, 0.805, fz],
        flueSize: [0.105, 0.01, 0.105],
        fluePos: [fx, 0.822, fz],
      },
    },

    // Кожаные клиновидные дутьевые меха справа от горна
    {
      box: [0.13, 0.05, 0.12],
      color: agedWood,
      pos: [fx + 0.195, 0.145, fz],
      surface: "wood",
    },
    {
      box: [0.11, 0.032, 0.1],
      color: leatherTan,
      pos: [fx + 0.195, 0.182, fz],
    },
    {
      box: [0.13, 0.014, 0.12],
      color: darkWood,
      pos: [fx + 0.195, 0.204, fz],
    },

    // 4. Двурогая наковальня на окованной дубовой колоде с раскалённой полосой и молотом
    {
      cyl: [0.08, 0.09, 0.135, 10],
      color: agedWood,
      pos: [ax, 0.105, az],
    },
    {
      cyl: [0.084, 0.084, 0.013, 10],
      color: iron,
      pos: [ax, 0.072, az],
    },
    {
      cyl: [0.084, 0.084, 0.013, 10],
      color: iron,
      pos: [ax, 0.142, az],
    },
    { box: [0.11, 0.024, 0.075], color: iron, pos: [ax, 0.184, az] },
    { box: [0.068, 0.036, 0.048], color: steel, pos: [ax, 0.214, az] },
    { box: [0.145, 0.034, 0.058], color: iron, pos: [ax, 0.248, az] },
    {
      cone: [0.026, 0.07, 10],
      color: steel,
      pos: [ax + 0.1, 0.248, az],
      rot: [0, 0, -Math.PI / 2],
    },
    {
      box: [0.085, 0.012, 0.022],
      color: fireOrange,
      emissive: fireGold,
      pos: [ax - 0.01, 0.271, az],
    },
    {
      box: [0.082, 0.01, 0.01],
      color: darkWood,
      pos: [ax - 0.02, 0.272, az + 0.02],
    },
    {
      box: [0.022, 0.02, 0.034],
      color: iron,
      pos: [ax + 0.012, 0.276, az + 0.02],
    },

    // 5. Дубовая кадка закалки с водой (префаб buildBarrel с fillColor)
    {
      prefab: "barrel",
      props: {
        x: -0.22,
        baseY: 0.036,
        z: 0.24,
        radius: 0.056,
        height: 0.125,
        woodColor: agedWood,
        fillColor: 0x2b6cb0,
      },
    },

    // Стойка с готовыми коваными изделиями (справа)
    {
      box: [0.16, 0.018, 0.11],
      color: darkWood,
      pos: [0.27, 0.045, -0.04],
      surface: "wood",
    },
    { box: [0.018, 0.21, 0.018], color: darkWood, pos: [0.21, 0.15, -0.04] },
    { box: [0.018, 0.21, 0.018], color: darkWood, pos: [0.33, 0.15, -0.04] },
    { box: [0.15, 0.016, 0.016], color: darkWood, pos: [0.27, 0.24, -0.04] },
    { box: [0.028, 0.075, 0.008], color: steel, pos: [0.24, 0.19, -0.04] },
    { box: [0.024, 0.065, 0.008], color: iron, pos: [0.3, 0.195, -0.04] },

    // Закром с древесным углём (слева спереди)
    {
      box: [0.15, 0.075, 0.13],
      color: agedWood,
      pos: [-0.35, 0.072, 0.28],
      surface: "wood",
    },
    {
      box: [0.125, 0.035, 0.105],
      color: coalAnthracite,
      pos: [-0.35, 0.115, 0.28],
      surface: "soil",
    },
  );

  const m = buildBlueprintGroup(items);

  // Живая анимация: точильный круг на деревянной станине (префаб buildGrindstone)
  const grind = buildGrindstone({
    x: grindX,
    z: grindZ,
    baseY: 0.036,
    pedestalW: 0.13,
    pedestalH: 0.085,
    pedestalD: 0.09,
    postH: 0.095,
    wheelRadius: 0.072,
    wheelWidth: 0.024,
    axleLen: 0.16,
    axleOffsetX: 0.01,
    crankX: 0.084,
    handleX: 0.107,
    woodColor: agedWood,
    postColor: darkWood,
    stoneColor: stoneTint,
    handleColor: weatheredTimber,
  });
  m.add(grind.group);

  return { group: m, rotor: grind.rotor };
}
