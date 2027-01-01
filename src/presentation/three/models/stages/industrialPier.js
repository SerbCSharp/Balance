import * as THREE from "three";
import { box, cyl, cone } from "../../meshPrimitives.js";
import { buildBlueprintGroup } from "../../builders/blueprintBuilder.js";

export function buildIndustrialPier() {
  const brick = 0x991b1b;
  const darkBrick = 0x7f1d1d;
  const stoneQuay = 0x475569;
  const stoneTrim = 0xcbd5e1;
  const slate = 0x475569;
  const iron = 0x2d3748;
  const steel = 0x475569;
  const brass = 0xd97706;
  const timber = 0x78350f;
  const darkWood = 0x451a03;
  const coalBlack = 0x18181b;
  const coalGloss = 0x27272a;

  const hallX = -0.15;
  const hallZ = -0.22;
  const hallW = 0.54;
  const hallD = 0.38;
  const hallFrontZ = hallZ + hallD / 2;
  const hallBackZ = hallZ - hallD / 2;

  const craneZ = 0.86;

  // Каменные быки мола и швартовые кнехты вдоль пирса
  const pierPiers = Array.of(0.18, 0.68, 1.18, 1.66).map((dz) => ({
    box: [0.48, 0.38, 0.18],
    color: stoneQuay,
    pos: [0, -0.11, dz],
    surface: "stone",
  }));

  const bollards = Array.of(0.32, 0.82, 1.32, 1.68).flatMap((dz) =>
    Array.of(
      {
        box: [0.036, 0.24, 0.06],
        color: timber,
        pos: [0.272, 0.02, dz],
      },
      {
        box: [0.036, 0.24, 0.06],
        color: timber,
        pos: [-0.272, 0.02, dz],
      },
      {
        cyl: [0.024, 0.03, 0.075, 10],
        color: iron,
        pos: [0.215, 0.16, dz],
      },
      {
        cyl: [0.032, 0.032, 0.014, 10],
        color: brass,
        pos: [0.215, 0.2, dz],
      },
    ),
  );

  const items = Array.of(
    // 1. Береговая гранитная набережная с каменным поребриком (верх y = 0.088)
    {
      box: [0.92, 0.07, 0.52],
      color: stoneQuay,
      pos: [0, 0.035, -0.2],
      surface: "stone",
    },
    {
      box: [0.94, 0.022, 0.54],
      color: stoneTrim,
      pos: [0, 0.078, -0.2],
    },

    // 2. Таможенный кирпичный пакгауз с пилястрами, окнами и световым фонарём (слева на берегу)
    {
      prefab: "industrialHall",
      props: {
        w: hallW,
        h: 0.36,
        d: hallD,
        x: hallX,
        y: 0.089,
        z: hallZ,
        plinthH: 0.04,
        baysX: 2,
        wallColor: brick,
        pilasterColor: darkBrick,
        trimColor: stoneTrim,
        ironColor: iron,
      },
    },
    {
      prefab: "clerestoryRoof",
      props: {
        w: hallW + 0.06,
        h: 0.18,
        d: hallD + 0.05,
        x: hallX,
        y: 0.465,
        z: hallZ,
        roofColor: slate,
        withMonitor: false,
      },
    },
    // Выносная чугунная кран-балка с латунным блоком на коньке со стороны пирса
    {
      box: [0.026, 0.028, 0.14],
      color: iron,
      pos: [hallX, 0.625, hallFrontZ + 0.04],
    },
    {
      cyl: [0.018, 0.018, 0.022, 10],
      color: brass,
      pos: [hallX, 0.618, hallFrontZ + 0.1],
      rot: [0, 0, Math.PI / 2],
    },
    {
      box: [0.008, 0.11, 0.008],
      color: iron,
      pos: [hallX, 0.555, hallFrontZ + 0.1],
    },

    // Окованные ворота пакгауза со стороны берега (-Z) и окна со стороны пирса (+Z) и торца (+X)
    {
      box: [0.18, 0.22, 0.024],
      color: darkWood,
      pos: [hallX, 0.2, hallBackZ - 0.004],
      surface: "wood",
    },
    {
      box: [0.012, 0.222, 0.028],
      color: iron,
      pos: [hallX, 0.2, hallBackZ - 0.006],
    },
    {
      box: [0.2, 0.02, 0.032],
      color: stoneTrim,
      pos: [hallX, 0.318, hallBackZ - 0.004],
    },

    ...Array.of(hallX - 0.13, hallX + 0.13).map((wx) => ({
      prefab: "industrialWindow",
      props: {
        x: wx,
        y: 0.27,
        z: hallFrontZ + 0.004,
        w: 0.115,
        h: 0.17,
        cols: 3,
        rows: 3,
      },
    })),
    {
      prefab: "industrialWindow",
      props: {
        x: hallX + hallW / 2 + 0.004,
        y: 0.27,
        z: hallZ,
        w: 0.13,
        h: 0.17,
        rotY: Math.PI / 2,
        cols: 3,
        rows: 3,
      },
    },

    // 3. Массивный каменный пирс-мол на опорах со швартовыми кнехтами (до z = 1.78)
    ...pierPiers,
    {
      box: [0.52, 0.07, 1.78],
      color: stoneQuay,
      pos: [0, 0.075, 0.85],
      surface: "cobblestone",
    },
    {
      box: [0.54, 0.02, 1.8],
      color: stoneTrim,
      pos: [0, 0.116, 0.85],
    },
    ...bollards,

    // 4. Узкоколейный рельсовый путь во всю длину пирса (верх настила y = 0.126)
    {
      prefab: "narrowGaugeTrack",
      props: {
        x: 0,
        baseY: 0.126,
        zStart: 0.04,
        zEnd: 1.7,
        gauge: 0.26,
        sleeperStep: 0.08,
      },
    },

    // 5. Паровой рельсовый портальный кран XIX века (на z = 0.86)
    ...Array.of(-0.14, 0.14).flatMap((lx) =>
      Array.of(craneZ - 0.13, craneZ + 0.13).map((lz) => ({
        box: [0.032, 0.27, 0.032],
        color: steel,
        pos: [lx, 0.27, lz],
      })),
    ),
    {
      box: [0.34, 0.034, 0.32],
      color: iron,
      pos: [0, 0.415, craneZ],
      surface: "riveted_iron",
    },
    {
      box: [0.22, 0.16, 0.22],
      color: brick,
      pos: [-0.02, 0.51, craneZ - 0.02],
      surface: "red_brick",
    },
    {
      box: [0.24, 0.02, 0.24],
      color: steel,
      pos: [-0.02, 0.595, craneZ - 0.02],
    },
    // Паровая труба крана с латунным раструбом и устьем
    {
      cyl: [0.016, 0.02, 0.18, 10],
      color: iron,
      pos: [-0.08, 0.675, craneZ - 0.08],
    },
    {
      cyl: [0.026, 0.018, 0.022, 10],
      color: brass,
      pos: [-0.08, 0.77, craneZ - 0.08],
    },
    {
      cyl: [0.018, 0.018, 0.005, 10],
      color: 0x090d16,
      pos: [-0.08, 0.783, craneZ - 0.08],
    },

    // Стрела крана, трос и окованный груз над бортом парохода
    {
      box: [0.045, 0.045, 0.56],
      color: brass,
      pos: [0.11, 0.65, craneZ + 0.18],
      rot: [-0.52, 0.42, 0],
    },
    {
      box: [0.012, 0.26, 0.012],
      color: iron,
      pos: [0.23, 0.63, craneZ + 0.38],
    },
    {
      box: [0.13, 0.11, 0.13],
      color: timber,
      pos: [0.23, 0.46, craneZ + 0.38],
      surface: "wood",
    },
    {
      box: [0.138, 0.014, 0.138],
      color: iron,
      pos: [0.23, 0.46, craneZ + 0.38],
    },

    // 6. Сигнальный чугунный фонарь на оконечности пирса
    {
      cyl: [0.02, 0.028, 0.36, 10],
      color: iron,
      pos: [-0.18, 0.3, 1.68],
    },
    {
      box: [0.048, 0.058, 0.048],
      color: 0xfef08a,
      emissive: 0xf59e0b,
      pos: [-0.18, 0.5, 1.68],
    },
    {
      cone: [0.04, 0.036, 4],
      color: iron,
      pos: [-0.18, 0.548, 1.68],
      rot: [0, Math.PI / 4, 0],
    },

    // 7. Бункеровочный угольный закром для пароходов и складские грузы на пристани
    {
      prefab: "coalBunker",
      props: {
        x: 0.28,
        baseY: 0.089,
        z: -0.2,
        w: 0.24,
        d: 0.2,
        wallColor: steel,
        coalColor: coalBlack,
        glossColor: coalGloss,
      },
    },
    {
      box: [0.18, 0.024, 0.26],
      color: stoneTrim,
      pos: [-0.14, 0.138, 0.28],
    },
    {
      box: [0.14, 0.09, 0.14],
      color: timber,
      pos: [-0.14, 0.195, 0.23],
      surface: "wood",
    },
    {
      box: [0.148, 0.012, 0.148],
      color: iron,
      pos: [-0.14, 0.195, 0.23],
    },
    {
      prefab: "barrel",
      props: {
        x: -0.14,
        baseY: 0.15,
        z: 0.35,
        radius: 0.038,
        height: 0.095,
        woodColor: timber,
        hoopColor: iron,
      },
    },
  );

  return buildBlueprintGroup(items);
}
