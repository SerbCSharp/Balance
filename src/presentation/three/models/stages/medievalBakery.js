import { buildBlueprintGroup } from "../../builders/blueprintBuilder.js";

export function buildMedievalBakery() {
  const darkWood = 0x3d3126;
  const agedWood = 0x5c4a38;
  const boardTint = 0x9c8770;
  const ovenClay = 0xc2b297;
  const ovenClayDark = 0xad9b7e;
  const breadGold = 0xc98a2c;
  const breadCrust = 0xd9a043;

  const bx = -0.15;
  const bz = -0.11;
  const bw = 0.48;
  const bd = 0.5;
  const frontZ = bz + bd / 2;
  const doorX = bx - 0.1;
  const winX = bx + 0.11;

  const ox = 0.26;
  const oz = -0.08;
  const ovenFrontZ = oz + 0.16;

  const woodPileX = 0.26;
  const woodPileZ = 0.3;
  const logR = 0.028;

  const items = Array.of(
    // 1. Утоптанный двор пекарни (верх y = 0.036)
    {
      box: [0.9, 0.03, 0.9],
      color: 0x6e5c49,
      pos: [0, 0.015, 0],
      surface: "soil",
    },
    {
      box: [0.82, 0.01, 0.82],
      color: 0x78736a,
      pos: [0, 0.034, 0],
      surface: "soil",
    },

    // 2. Фундамент с угловыми контрфорсами и глинобитный сруб пекарни
    {
      prefab: "stoneFoundation",
      props: {
        w: bw,
        h: 0.12,
        d: bd,
        x: bx,
        y: 0.1,
        z: bz,
        capH: 0.02,
        overhang: 0.01,
      },
    },
    {
      prefab: "timberFrameBox",
      props: {
        w: bw,
        h: 0.25,
        d: bd,
        x: bx,
        y: 0.285,
        z: bz,
        wallSurface: "plaster",
      },
    },

    // 3. Крутая тёсовая крыша с фронтоном, дверь со ступенью и окно со ставнями
    {
      prefab: "timberRoof",
      props: {
        spanX: bw + 0.1,
        height: 0.29,
        lengthZ: bd + 0.08,
        gableSurface: "plaster",
        gableInsetX: 0.05,
        gableInsetZ: 0.05,
        x: bx,
        y: 0.43,
        z: bz,
      },
    },
    {
      box: [0.072, 0.072, 0.016],
      color: darkWood,
      pos: [bx, 0.535, frontZ + 0.004],
    },
    {
      box: [0.05, 0.05, 0.014],
      pos: [bx, 0.535, frontZ + 0.009],
      surface: "wood",
    },

    {
      prefab: "peasantDoor",
      props: {
        x: doorX,
        y: 0.255,
        z: frontZ,
        step: { x: doorX, y: 0.053, z: frontZ + 0.045 },
      },
    },
    { prefab: "peasantWindow", props: { x: winX, y: 0.285, z: frontZ } },

    // 4. Сводчатая печь в глинобитной обмазке с дымоходом и лопатой (префаб clayFirebox)
    {
      plinth: [0.28, 0.08, 0.34],
      pos: [ox, 0.075, oz],
      capH: 0.014,
      overhang: 0.006,
    },
    {
      plinth: [0.27, 0.03, 0.105],
      pos: [ox, 0.145, oz + 0.18],
      capH: 0.01,
      overhang: 0.005,
    },
    {
      box: [0.26, 0.21, 0.32],
      color: ovenClay,
      pos: [ox, 0.22, oz],
      surface: "plaster",
    },
    {
      cyl: [0.13, 0.13, 0.324, 14],
      color: ovenClayDark,
      pos: [ox, 0.325, oz],
      rot: [Math.PI / 2, 0, 0],
    },
    {
      prefab: "clayFirebox",
      props: {
        x: ox,
        y: 0.202,
        z: ovenFrontZ + 0.012,
        openingW: 0.084,
        openingH: 0.084,
        pillarW: 0.028,
        depth: 0.034,
        wallColor: ovenClayDark,
        surface: "plaster",
      },
    },

    {
      box: [0.013, 0.25, 0.013],
      color: agedWood,
      pos: [0.135, 0.195, 0.12],
      rot: [0, 0, -0.16],
    },
    { box: [0.052, 0.06, 0.011], color: boardTint, pos: [0.115, 0.09, 0.12] },

    {
      prefab: "era1Chimney",
      props: {
        tiers: Array.of(
          {
            size: [0.16, 0.24, 0.16],
            pos: [ox, 0.51, oz - 0.06],
            surface: "plaster",
          },
          {
            size: [0.125, 0.21, 0.125],
            pos: [ox, 0.735, oz - 0.06],
            surface: "plaster",
          },
        ),
        capSize: [0.16, 0.03, 0.16],
        capPos: [ox, 0.85, oz - 0.06],
        flueSize: [0.09, 0.01, 0.09],
        fluePos: [ox, 0.868, oz - 0.06],
      },
    },

    // 5. Деревянный прилавок под тёсовым козырьком со свежим хлебом
    {
      prefab: "leanToShed",
      props: {
        posts: Array.of(
          Array.of(-0.27, 0.17, 0.22, 0.27),
          Array.of(0.01, 0.17, 0.22, 0.27),
        ),
        postSize: 0.022,
        roofSize: [0.35, 0.02, 0.19],
        roofPos: [-0.13, 0.33, 0.26],
        roofRot: [0.22, 0, 0],
      },
    },
    {
      prefab: "workBench",
      props: { w: 0.31, h: 0.105, d: 0.15, x: -0.13, y: 0.088, z: 0.29 },
    },

    {
      cyl: [0.032, 0.036, 0.026, 10],
      color: breadGold,
      pos: [-0.215, 0.169, 0.27],
    },
    {
      cyl: [0.024, 0.03, 0.016, 10],
      color: breadCrust,
      pos: [-0.215, 0.188, 0.27],
    },
    {
      cyl: [0.032, 0.036, 0.026, 10],
      color: breadGold,
      pos: [-0.135, 0.169, 0.27],
    },
    {
      cyl: [0.024, 0.03, 0.016, 10],
      color: breadCrust,
      pos: [-0.135, 0.188, 0.27],
    },
    {
      cyl: [0.042, 0.032, 0.042, 8],
      color: boardTint,
      pos: [-0.03, 0.177, 0.29],
    },
    {
      cyl: [0.034, 0.034, 0.018, 8],
      color: breadCrust,
      pos: [-0.03, 0.203, 0.29],
    },
    {
      box: [0.17, 0.024, 0.038],
      color: breadCrust,
      pos: [-0.17, 0.168, 0.335],
    },

    // 6. Мешки с мукой, кадка с водой и поленница дров
    { prefab: "grainSack", props: { x: -0.35, z: 0.24, height: 0.11 } },
    {
      prefab: "grainSack",
      props: { x: -0.34, z: 0.35, height: 0.1, clothColor: 0xd4c7b0 },
    },
    { prefab: "barrel", props: { x: 0.09, z: 0.33 } },

    {
      box: [0.21, 0.016, 0.16],
      pos: [woodPileX, 0.043, woodPileZ],
      surface: "wood",
    },
    {
      prefab: "logPile",
      props: {
        length: 0.16,
        radius: logR,
        logs: Array.of(
          Array.of(woodPileX - 0.032, 0.051 + logR, woodPileZ),
          Array.of(woodPileX + 0.032, 0.051 + logR, woodPileZ),
          Array.of(woodPileX, 0.051 + logR * 2.72, woodPileZ),
        ),
      },
    },
  );

  return buildBlueprintGroup(items);
}
