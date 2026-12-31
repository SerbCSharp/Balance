import { buildBlueprintGroup } from "../../builders/blueprintBuilder.js";

export function buildMedievalBrickKiln() {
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
