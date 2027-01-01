import * as THREE from "three";
import { box, cyl, cone, romanArch } from "../../meshPrimitives.js";
import { buildBlueprintGroup } from "../../builders/blueprintBuilder.js";

export function buildCoveredMarketHall() {
  const brick = 0x991b1b;
  const darkBrick = 0x7f1d1d;
  const stone = 0x64748b;
  const trim = 0xe2e8f0;
  const slate = 0x475569;
  const iron = 0x1e293b;
  const brass = 0xd97706;
  const glassWarm = 0xfef08a;
  const glassEmissive = 0xf59e0b;
  const glassSky = 0xbae6fd;
  const awningRed = 0xb91c1c;
  const awningCream = 0xf8fafc;
  const darkWood = 0x451a03;
  const oakWood = 0x78350f;

  const hallX = 0;
  const hallZ = -0.05;
  const centerW = 0.42;
  const hallD = 0.56;
  const frontZ = hallZ + hallD / 2;
  const backZ = hallZ - hallD / 2;

  const items = Array.of(
    // 1. Булыжная рыночная площадь с гранитным тротуаром и ступенями
    {
      box: [0.92, 0.03, 0.92],
      color: 0x475569,
      pos: [0, 0.015, 0],
      surface: "cobblestone",
    },
    {
      box: [0.84, 0.04, 0.66],
      color: stone,
      pos: [0, 0.05, hallZ],
      surface: "stone",
    },
    {
      box: [0.86, 0.016, 0.68],
      color: trim,
      pos: [0, 0.078, hallZ],
    },

    // 2. Центральный высокий неф пассажа (кирпич + пилястры + анкерные кресты)
    {
      prefab: "industrialHall",
      props: {
        w: centerW,
        h: 0.46,
        d: hallD,
        x: hallX,
        y: 0.086,
        z: hallZ,
        plinthH: 0.035,
        baysX: 2,
        wallColor: brick,
        pilasterColor: darkBrick,
        trimColor: trim,
        ironColor: iron,
      },
    },

    // 3. Два низких боковых нефа-галереи (слева и справа) под односкатными фальцевыми кровлями
    ...Array.of(-0.295, 0.295).flatMap((wx) =>
      Array.of(
        {
          box: [0.18, 0.28, hallD - 0.04],
          color: brick,
          pos: [wx, 0.226, hallZ],
          surface: "red_brick",
        },
        {
          box: [0.195, 0.018, hallD - 0.02],
          color: trim,
          pos: [wx, 0.372, hallZ],
        },
        {
          box: [0.21, 0.024, hallD],
          color: slate,
          pos: [wx + (wx < 0 ? -0.008 : 0.008), 0.405, hallZ],
          rot: [0, 0, wx < 0 ? 0.24 : -0.24],
          surface: "slate_roof",
        },
        // Большие арочно-переплётные окна торговых галерей спереди и сзади
        {
          prefab: "industrialWindow",
          props: {
            x: wx,
            y: 0.23,
            z: frontZ - 0.016,
            w: 0.115,
            h: 0.18,
            cols: 3,
            rows: 3,
          },
        },
        {
          prefab: "industrialWindow",
          props: {
            x: wx,
            y: 0.23,
            z: backZ + 0.016,
            w: 0.115,
            h: 0.18,
            rotY: Math.PI,
            cols: 3,
            rows: 3,
          },
        },
      ),
    ),

    // Боковые окна на левом и правом внешних фасадах галерей
    ...Array.of(-0.388, 0.388).flatMap((sx) =>
      Array.of(hallZ - 0.14, hallZ + 0.1).map((wz) => ({
        prefab: "industrialWindow",
        props: {
          x: sx,
          y: 0.23,
          z: wz,
          w: 0.125,
          h: 0.17,
          rotY: sx < 0 ? -Math.PI / 2 : Math.PI / 2,
          cols: 3,
          rows: 3,
        },
      })),
    ),

    // 4. Парадный арочный входной портал с полосатым маркизом и гранитными ступенями
    {
      box: [0.22, 0.028, 0.09],
      color: trim,
      pos: [0, 0.092, frontZ + 0.032],
    },
    {
      box: [0.16, 0.23, 0.024],
      color: iron,
      pos: [0, 0.21, frontZ + 0.004],
    },
    {
      box: [0.125, 0.19, 0.028],
      color: glassWarm,
      emissive: glassEmissive,
      pos: [0, 0.21, frontZ + 0.006],
    },
    {
      box: [0.012, 0.23, 0.032],
      color: iron,
      pos: [0, 0.21, frontZ + 0.008],
    },
    ...Array.of(-0.088, 0.088).map((px) => ({
      box: [0.028, 0.23, 0.036],
      color: trim,
      pos: [px, 0.21, frontZ + 0.008],
    })),

    // Полосатый маркиз (тент) над главным входом на кованых кронштейнах
    ...Array.of(-0.09, -0.03, 0.03, 0.09).map((sx, idx) => ({
      box: [0.06, 0.018, 0.13],
      color: idx % 2 === 0 ? awningRed : awningCream,
      pos: [sx, 0.345, frontZ + 0.065],
      rot: [0.26, 0, 0],
    })),
    ...Array.of(-0.105, 0.105).map((bx) => ({
      box: [0.012, 0.055, 0.012],
      color: iron,
      pos: [bx, 0.32, frontZ + 0.035],
      rot: [0.75, 0, 0],
    })),

    // Окно второго света над входом и три окна на заднем фасаде центрального нефа
    {
      prefab: "industrialWindow",
      props: {
        x: 0,
        y: 0.455,
        z: frontZ + 0.004,
        w: 0.16,
        h: 0.09,
        cols: 4,
        rows: 2,
      },
    },
    {
      prefab: "industrialWindow",
      props: {
        x: 0,
        y: 0.455,
        z: backZ - 0.004,
        w: 0.16,
        h: 0.09,
        rotY: Math.PI,
        cols: 4,
        rows: 2,
      },
    },
    {
      box: [0.15, 0.21, 0.024],
      color: darkWood,
      pos: [0, 0.2, backZ - 0.006],
      surface: "wood",
    },

    // 5. Двускатная фальцевая кровля центрального нефа и длинный стеклянный световой фонарь-атриум
    {
      roof: [centerW + 0.06, 0.18, hallD + 0.05],
      color: slate,
      pos: [hallX, 0.562, hallZ],
      surface: "slate_roof",
    },
    // Остеклённый световой фонарь-атриум вдоль конька (в глубине за часовой башней)
    {
      box: [0.2, 0.072, 0.3],
      color: iron,
      pos: [hallX, 0.725, hallZ - 0.05],
    },
    {
      box: [0.208, 0.044, 0.27],
      color: glassSky,
      emissive: 0x38bdf8,
      pos: [hallX, 0.728, hallZ - 0.05],
    },
    {
      roof: [0.23, 0.055, 0.33],
      color: slate,
      pos: [hallX, 0.761, hallZ - 0.05],
      surface: "slate_roof",
    },

    // 6. Парадная фронтонная башня с городскими часами над входом
    {
      box: [0.2, 0.22, 0.16],
      color: brick,
      pos: [0, 0.67, frontZ - 0.05],
      surface: "red_brick",
    },
    {
      box: [0.225, 0.022, 0.185],
      color: trim,
      pos: [0, 0.785, frontZ - 0.05],
    },
    // Башенные часы со стрелками
    {
      cyl: [0.058, 0.058, 0.018, 16],
      color: brass,
      pos: [0, 0.68, frontZ + 0.032],
      rot: [Math.PI / 2, 0, 0],
    },
    {
      cyl: [0.046, 0.046, 0.022, 16],
      color: glassWarm,
      pos: [0, 0.68, frontZ + 0.034],
      rot: [Math.PI / 2, 0, 0],
    },
    {
      box: [0.006, 0.032, 0.006],
      color: iron,
      pos: [0, 0.692, frontZ + 0.046],
    },
    {
      box: [0.026, 0.006, 0.006],
      color: iron,
      pos: [0.011, 0.68, frontZ + 0.046],
    },
    // Шатровая крыша часовой башенки со шпилем
    {
      cone: [0.155, 0.19, 4],
      color: slate,
      pos: [0, 0.89, frontZ - 0.05],
      rot: [0, Math.PI / 4, 0],
    },
    {
      cyl: [0.008, 0.012, 0.075, 8],
      color: brass,
      pos: [0, 1.01, frontZ - 0.05],
    },

    // 7. Торговая площадь перед рынком: уличные лотки со снедью, бочки и газовые фонари
    {
      box: [0.22, 0.075, 0.11],
      color: oakWood,
      pos: [-0.25, 0.068, 0.36],
      surface: "wood",
    },
    {
      box: [0.24, 0.014, 0.13],
      color: darkWood,
      pos: [-0.25, 0.112, 0.36],
    },
    {
      box: [0.08, 0.035, 0.08],
      color: 0xf59e0b,
      pos: [-0.3, 0.135, 0.36],
    },
    {
      box: [0.08, 0.035, 0.08],
      color: 0xdc2626,
      pos: [-0.2, 0.135, 0.36],
    },

    {
      prefab: "barrel",
      props: {
        x: 0.21,
        baseY: 0.03,
        z: 0.35,
        radius: 0.036,
        height: 0.095,
        woodColor: oakWood,
        hoopColor: iron,
      },
    },
    {
      prefab: "grainSack",
      props: {
        x: 0.29,
        baseY: 0.03,
        z: 0.36,
        radiusTop: 0.034,
        radiusBot: 0.04,
        height: 0.088,
        clothColor: awningCream,
        tieColor: darkWood,
      },
    },

    // Два чугунных газовых фонаря у входа на рынок
    ...Array.of(-0.39, 0.39).flatMap((fx) =>
      Array.of(
        {
          cyl: [0.022, 0.032, 0.06, 8],
          color: iron,
          pos: [fx, 0.06, 0.36],
        },
        {
          cyl: [0.011, 0.015, 0.28, 8],
          color: iron,
          pos: [fx, 0.23, 0.36],
        },
        {
          box: [0.044, 0.056, 0.044],
          color: glassWarm,
          emissive: glassEmissive,
          pos: [fx, 0.39, 0.36],
        },
        {
          cone: [0.036, 0.035, 4],
          color: iron,
          pos: [fx, 0.435, 0.36],
          rot: [0, Math.PI / 4, 0],
        },
      ),
    ),
  );

  const m = buildBlueprintGroup(items);

  // Полуциркульная белокаменная арка над главным порталом
  m.add(
    romanArch(0.08, 0.028, 0.036, trim, 0, 0.325, frontZ + 0.008, 0xf8fafc),
  );

  return m;
}
