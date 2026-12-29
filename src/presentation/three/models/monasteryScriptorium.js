import * as THREE from "three";
import { buildBlueprintGroup } from "../builders/blueprintBuilder.js";

export function buildMonasteryScriptorium(g) {
  const wallPlaster = 0xdfd6c5;
  const wallWarm = 0xd4c7b0;
  const trimStone = 0xb8b2a6;
  const darkStone = 0x78736a;
  const roofDark = 0x7a6248;
  const darkWood = 0x3d3126;
  const agedWood = 0x6b533b;
  const goldAccent = 0xc98a2c;
  const yardCobble = 0x9c968b;
  const gardenGrass = 0x6b8e4e;

  const hx = 0.11;
  const hz = -0.11;
  const tx = -0.27;
  const tz = 0.09;
  const lx = hx;
  const lz = 0.155;

  const items = Array.of(
    // 1. Мощёный монастырский двор с каменным поребриком
    {
      box: [0.9, 0.03, 0.9],
      color: darkStone,
      pos: [0, 0.015, 0],
      surface: "stone",
    },
    {
      box: [0.84, 0.01, 0.84],
      color: yardCobble,
      pos: [0, 0.035, 0],
      surface: "cobblestone",
    },

    // 2. Главный зал скриптория: бутовый цоколь с плитой + оштукатуренные стены
    {
      prefab: "stoneFoundation",
      props: {
        w: 0.68,
        h: 0.08,
        d: 0.54,
        x: hx,
        y: 0.075,
        z: hz,
        capH: 0.016,
        overhang: 0.01,
        withButtresses: false,
      },
    },
    {
      box: [0.66, 0.44, 0.52],
      color: wallPlaster,
      pos: [hx, 0.335, hz],
      surface: "plaster",
    },
    {
      box: [0.71, 0.035, 0.57],
      color: trimStone,
      pos: [hx, 0.555, hz],
      surface: "soil",
    },

    // Боковые контрфорсы из тёсаного известняка с каменными пинаклями
    ...Array.of(-0.19, 0.41).flatMap((dx) =>
      Array.of(
        {
          box: [0.05, 0.46, 0.58],
          color: trimStone,
          pos: [dx, 0.315, hz],
          surface: "soil",
        },
        {
          box: [0.065, 0.22, 0.61],
          color: darkStone,
          pos: [dx, 0.19, hz],
          surface: "soil",
        },
        {
          cone: [0.03, 0.075, 4],
          color: trimStone,
          pos: [dx, 0.59, hz + 0.285],
        },
      ),
    ),
    {
      box: [0.05, 0.46, 0.06],
      color: trimStone,
      pos: [hx, 0.315, hz - 0.26],
      surface: "soil",
    },
    {
      box: [0.065, 0.22, 0.08],
      color: darkStone,
      pos: [hx, 0.19, hz - 0.265],
      surface: "soil",
    },

    // Крутая двускатная тёсовая кровля с золочёным гребнем
    {
      prefab: "timberRoof",
      props: {
        spanX: 0.74,
        height: 0.34,
        lengthZ: 0.6,
        gableSurface: "plaster",
        gableInsetX: 0.06,
        gableInsetZ: 0.06,
        ridgeColor: darkWood,
        ridgeRadius: 0.02,
        x: hx,
        y: 0.572,
        z: hz,
      },
    },
    {
      box: [0.014, 0.022, 0.54],
      color: goldAccent,
      pos: [hx, 0.944, hz],
    },

    // Слуховое окно-люкарна по центру фронтона зала
    {
      box: [0.125, 0.11, 0.12],
      color: wallPlaster,
      pos: [lx, 0.635, lz],
      surface: "plaster",
    },
    {
      roof: [0.155, 0.07, 0.145],
      color: roofDark,
      pos: [lx, 0.69, lz],
      surface: "wood",
    },
    {
      box: [0.018, 0.018, 0.155],
      color: darkWood,
      pos: [lx, 0.76, lz],
    },
    {
      prefab: "peasantWindow",
      props: {
        x: lx,
        y: 0.635,
        z: lz + 0.06,
        w: 0.052,
        h: 0.052,
        frameColor: trimStone,
        sillColor: darkStone,
      },
    },

    // Два симметричных романских окна-ланцета
    ...Array.of(-0.048, 0.268).flatMap((dx) =>
      Array.of(
        {
          box: [0.102, 0.24, 0.024],
          color: trimStone,
          pos: [dx, 0.31, 0.154],
        },
        {
          box: [0.116, 0.022, 0.036],
          color: darkStone,
          pos: [dx, 0.185, 0.156],
          surface: "soil",
        },
        {
          box: [0.068, 0.2, 0.028],
          color: 0xe8b86b,
          emissive: 0x8a5219,
          pos: [dx, 0.31, 0.158],
        },
        {
          cone: [0.052, 0.062, 4],
          color: trimStone,
          pos: [dx, 0.452, 0.154],
          rot: [0, Math.PI / 4, 0],
        },
      ),
    ),

    // Парные узкие окна-ланцеты на правом торце скриптория
    ...Array.of(-0.17, -0.05).flatMap((dz) =>
      Array.of(
        {
          box: [0.024, 0.23, 0.06],
          color: trimStone,
          pos: [0.442, 0.33, dz],
        },
        {
          box: [0.028, 0.195, 0.038],
          color: 0xe8b86b,
          emissive: 0x8a5219,
          pos: [0.445, 0.33, dz],
        },
      ),
    ),

    // 3. Романская башня-звонница со светлыми стенами и известняковыми углами
    {
      prefab: "timberFrameBox",
      props: {
        w: 0.27,
        h: 0.55,
        d: 0.28,
        x: tx,
        y: 0.31,
        z: tz,
        wallSurface: "plaster",
        wallColor: wallWarm,
        timberColor: trimStone,
        postSize: 0.03,
      },
    },
    {
      box: [0.29, 0.024, 0.3],
      color: darkStone,
      pos: [tx, 0.35, tz],
      surface: "soil",
    },
    {
      box: [0.31, 0.036, 0.32],
      color: trimStone,
      pos: [tx, 0.585, tz],
      surface: "soil",
    },
    {
      prefab: "peasantWindow",
      props: {
        x: tx,
        y: 0.22,
        z: tz + 0.14,
        w: 0.044,
        h: 0.125,
        frameColor: trimStone,
        sillColor: darkStone,
      },
    },

    // Романское круглое окно-роза
    {
      cyl: [0.072, 0.072, 0.022, 16],
      color: trimStone,
      pos: [tx, 0.47, tz + 0.143],
      rot: [Math.PI / 2, 0, 0],
    },
    {
      cyl: [0.056, 0.056, 0.026, 16],
      color: 0xe8b86b,
      pos: [tx, 0.47, tz + 0.145],
      rot: [Math.PI / 2, 0, 0],
    },
    {
      box: [0.01, 0.11, 0.03],
      color: trimStone,
      pos: [tx, 0.47, tz + 0.147],
    },
    {
      box: [0.11, 0.01, 0.03],
      color: trimStone,
      pos: [tx, 0.47, tz + 0.147],
    },

    // Верхний ярус звонницы с угловыми колонками, арками и бронзовым колоколом
    {
      prefab: "timberFrameBox",
      props: {
        w: 0.23,
        h: 0.34,
        d: 0.24,
        x: tx,
        y: 0.77,
        z: tz,
        wallSurface: "plaster",
        wallColor: wallPlaster,
        timberColor: trimStone,
        postSize: 0.025,
      },
    },
    { box: [0.11, 0.17, 0.25], color: 0x171717, pos: [tx, 0.78, tz] },
    { box: [0.24, 0.17, 0.11], color: 0x171717, pos: [tx, 0.78, tz] },
    { box: [0.19, 0.022, 0.022], color: agedWood, pos: [tx, 0.84, tz] },
    { cone: [0.052, 0.095, 10], color: goldAccent, pos: [tx, 0.785, tz] },
    {
      cyl: [0.056, 0.056, 0.014, 10],
      color: goldAccent,
      pos: [tx, 0.74, tz],
    },

    // Карниз и шатровый шпиль с позолоченным монастырским крестом
    {
      box: [0.28, 0.036, 0.285],
      color: trimStone,
      pos: [tx, 0.95, tz],
      surface: "soil",
    },
    {
      cone: [0.21, 0.39, 4],
      color: roofDark,
      pos: [tx, 1.16, tz],
      rot: [0, Math.PI / 4, 0],
    },
    {
      cyl: [0.024, 0.024, 0.028, 12],
      color: goldAccent,
      pos: [tx, 1.36, tz],
    },
    { box: [0.014, 0.13, 0.014], color: goldAccent, pos: [tx, 1.43, tz] },
    { box: [0.075, 0.014, 0.014], color: goldAccent, pos: [tx, 1.45, tz] },

    // 4. Каменный портал входа со ступенями и козырьком по центру фасада
    {
      prefab: "peasantDoor",
      props: {
        x: 0.11,
        y: 0.18,
        z: 0.145,
        w: 0.158,
        h: 0.25,
        frameColor: trimStone,
        plankColor: agedWood,
        step: {
          w: 0.19,
          h: 0.03,
          d: 0.1,
          x: 0.11,
          y: 0.05,
          z: 0.21,
        },
      },
    },
    {
      roof: [0.18, 0.08, 0.13],
      color: roofDark,
      pos: [0.11, 0.33, 0.195],
      surface: "wood",
    },

    // 5. Монастырский клуатр-садик с кипарисом, пюпитром, фолиантами и фонарём
    {
      box: [0.25, 0.03, 0.22],
      color: gardenGrass,
      pos: [0.29, 0.05, 0.3],
      surface: "soil",
    },
    {
      box: [0.27, 0.052, 0.024],
      color: trimStone,
      pos: [0.29, 0.06, 0.19],
      surface: "soil",
    },
    {
      box: [0.024, 0.052, 0.23],
      color: trimStone,
      pos: [0.165, 0.06, 0.3],
      surface: "soil",
    },

    { cyl: [0.012, 0.015, 0.05, 6], color: agedWood, pos: [0.37, 0.085, 0.24] },
    { cone: [0.038, 0.16, 8], color: 0x4b6e52, pos: [0.37, 0.17, 0.24] },
    { cone: [0.028, 0.11, 8], color: 0x628056, pos: [0.37, 0.24, 0.24] },

    { box: [0.042, 0.14, 0.042], color: darkWood, pos: [0.27, 0.125, 0.31] },
    {
      box: [0.115, 0.02, 0.082],
      color: 0xefe6d5,
      pos: [0.27, 0.195, 0.31],
      rot: [0.35, 0, 0],
    },
    {
      box: [0.032, 0.022, 0.042],
      color: 0x9e3628,
      pos: [0.255, 0.197, 0.31],
      rot: [0.35, 0, 0],
    },

    {
      cyl: [0.03, 0.024, 0.048, 8],
      color: darkStone,
      pos: [0.2, 0.088, 0.25],
    },
    {
      plinth: [0.16, 0.05, 0.06],
      color: trimStone,
      capColor: darkStone,
      pos: [-0.07, 0.06, 0.33],
      capH: 0.012,
      overhang: 0.006,
    },
    {
      box: [0.055, 0.022, 0.045],
      color: 0x8a3324,
      pos: [-0.1, 0.096, 0.33],
    },
    {
      box: [0.05, 0.02, 0.042],
      color: 0x365578,
      pos: [-0.1, 0.118, 0.33],
      rot: [0, 0.22, 0],
    },

    {
      prefab: "streetLantern",
      props: {
        x: -0.35,
        z: 0.32,
        baseY: 0.03,
        postH: 0.34,
        armX: 0.03,
        lanternX: 0.06,
        postColor: darkWood,
        emissiveColor: 0x8a5219,
      },
    },
  );

  buildBlueprintGroup(items, g);
  return 1.5;
}
