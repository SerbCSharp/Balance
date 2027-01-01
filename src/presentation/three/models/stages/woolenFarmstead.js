import * as THREE from "three";
import { box, cyl, fenceBox } from "../../meshPrimitives.js";
import { buildBlueprintGroup } from "../../builders/blueprintBuilder.js";
import {
  SHEEP_FENCE_POSTS,
  SHEEP_FENCE_RAILS,
  addSheepFlock,
} from "./sheepFarmFlock.js";

export function buildWoolenFarmstead() {
  const brick = 0x991b1b;
  const darkBrick = 0x7f1d1d;
  const stone = 0x475569;
  const trim = 0xcbd5e1;
  const slate = 0x475569;
  const iron = 0x2d3748;
  const steel = 0x475569;
  const brass = 0xd97706;
  const darkWood = 0x451a03;
  const oakWood = 0x78350f;
  const lightWood = 0x9c8770;
  const hayGold = 0xeab308;
  const hayBright = 0xfacc15;
  const woolWhite = 0xf8fafc;
  const woolCream = 0xfef3c7;
  const meadowGreen = 0x65a30d;
  const waterBlue = 0x0284c7;

  // Координаты кирпично-деревянной овчарни с сеновальным чердаком (слева-сзади)
  const barnX = -0.18;
  const barnZ = -0.19;
  const barnW = 0.44;
  const barnD = 0.4;
  const barnFrontZ = barnZ + barnD / 2;
  const barnBackZ = barnZ - barnD / 2;

  // Координаты открытого навеса стригалей с винтовым шерстяным прессом (справа-сзади)
  const shedX = 0.23;
  const shedZ = -0.22;

  const items = Array.of(
    // 1. Луговой выгон и мощёный хозяйственный двор у овчарни (верх y = 0.03)
    {
      box: [0.88, 0.03, 0.88],
      color: meadowGreen,
      pos: [0, 0.015, 0],
      surface: "soil",
    },
    {
      box: [0.76, 0.008, 0.44],
      color: 0x6b665e,
      pos: [0, 0.033, -0.18],
      surface: "cobblestone",
    },

    // 2. Двухъярусная кирпично-деревянная овчарня XIX века (слева-сзади)
    {
      box: [barnW + 0.03, 0.055, barnD + 0.03],
      color: stone,
      pos: [barnX, 0.058, barnZ],
      surface: "stone",
    },
    // Нижний кирпичный этаж для содержания отары
    {
      box: [barnW, 0.24, barnD],
      color: brick,
      pos: [barnX, 0.205, barnZ],
      surface: "red_brick",
    },
    ...Array.of(barnX - 0.2, barnX + 0.2).map((px) => ({
      box: [0.036, 0.245, barnD + 0.02],
      color: darkBrick,
      pos: [px, 0.205, barnZ],
    })),
    {
      box: [barnW + 0.035, 0.02, barnD + 0.035],
      color: trim,
      pos: [barnX, 0.335, barnZ],
    },

    // Двустворчатые окованные ворота загона отары спереди и окна проветривания сзади
    {
      box: [0.16, 0.19, 0.024],
      color: darkWood,
      pos: [barnX, 0.18, barnFrontZ + 0.004],
      surface: "wood",
    },
    {
      box: [0.01, 0.192, 0.028],
      color: iron,
      pos: [barnX, 0.18, barnFrontZ + 0.006],
    },
    {
      box: [0.18, 0.018, 0.032],
      color: trim,
      pos: [barnX, 0.282, barnFrontZ + 0.006],
    },
    ...Array.of(barnX - 0.11, barnX + 0.11).map((wx) => ({
      prefab: "industrialWindow",
      props: {
        x: wx,
        y: 0.21,
        z: barnBackZ - 0.004,
        w: 0.085,
        h: 0.11,
        rotY: Math.PI,
        cols: 2,
        rows: 2,
      },
    })),

    // Верхний деревянный сеновальный ярус под двускатной крышей с загрузочным люком
    {
      box: [barnW - 0.01, 0.12, barnD - 0.01],
      color: oakWood,
      pos: [barnX, 0.405, barnZ],
      surface: "wood",
    },
    {
      roof: [barnW + 0.06, 0.19, barnD + 0.05],
      color: slate,
      pos: [barnX, 0.465, barnZ],
      surface: "slate_roof",
    },
    // Чердачный сеновальный люк и выносная кран-балка на фронтоне
    {
      box: [0.11, 0.11, 0.024],
      color: darkWood,
      pos: [barnX, 0.46, barnFrontZ + 0.004],
    },
    {
      box: [0.086, 0.086, 0.028],
      color: hayGold,
      pos: [barnX, 0.46, barnFrontZ + 0.008],
    },
    {
      box: [0.024, 0.024, 0.11],
      color: darkWood,
      pos: [barnX, 0.56, barnFrontZ + 0.04],
    },

    // 3. Открытый навес стригалей с винтовым прессом для шерсти (Wool Press) справа-сзади
    {
      box: [0.28, 0.026, 0.24],
      color: trim,
      pos: [shedX, 0.046, shedZ],
    },
    ...Array.of(shedX - 0.12, shedX + 0.12).flatMap((px) =>
      Array.of(shedZ - 0.1, shedZ + 0.1).map((pz) => ({
        box: [0.024, 0.25, 0.024],
        color: darkWood,
        pos: [px, 0.18, pz],
      })),
    ),
    {
      roof: [0.32, 0.11, 0.28],
      color: slate,
      pos: [shedX, 0.305, shedZ],
      surface: "slate_roof",
    },

    // Деревянно-чугунный винтовой пресс для кип шерсти внутри навеса (слева под навесом)
    {
      box: [0.1, 0.11, 0.1],
      color: oakWood,
      pos: [shedX - 0.055, 0.114, shedZ],
      surface: "wood",
    },
    ...Array.of(shedX - 0.1, shedX - 0.01).map((sx) => ({
      box: [0.016, 0.21, 0.018],
      color: iron,
      pos: [sx, 0.17, shedZ],
    })),
    {
      box: [0.11, 0.02, 0.024],
      color: iron,
      pos: [shedX - 0.055, 0.27, shedZ],
    },
    {
      cyl: [0.012, 0.012, 0.11, 8],
      color: brass,
      pos: [shedX - 0.055, 0.22, shedZ],
    },

    // Спрессованные кипы тонкорунной шерсти в железных обручах под навесом
    ...Array.of(
      Array.of(shedX + 0.055, 0.095, shedZ - 0.04, woolWhite),
      Array.of(shedX + 0.055, 0.095, shedZ + 0.045, woolCream),
      Array.of(shedX + 0.055, 0.165, shedZ, woolWhite),
    ).flatMap(([bx, by, bz, col]) =>
      Array.of(
        {
          box: [0.095, 0.068, 0.075],
          color: col,
          pos: [bx, by, bz],
        },
        {
          box: [0.102, 0.01, 0.082],
          color: iron,
          pos: [bx, by, bz],
        },
      ),
    ),

    // 4. Каменная овцемойня (купель для мойки руна перед стрижкой) и водопойное корыто (справа в центре)
    {
      box: [0.22, 0.065, 0.12],
      color: stone,
      pos: [0.24, 0.062, -0.02],
      surface: "stone",
    },
    {
      box: [0.235, 0.014, 0.135],
      color: trim,
      pos: [0.24, 0.098, -0.02],
    },
    {
      box: [0.18, 0.012, 0.085],
      color: waterBlue,
      pos: [0.24, 0.096, -0.02],
    },

    // 5. Крепкая фермерская ограда XIX века и ясли-кормушка с сеном (спереди)
    ...SHEEP_FENCE_RAILS.map(([w, d, fx, fz]) => {
      const isX = w > 0;
      return {
        box: [isX ? w + 0.02 : 0.026, 0.02, isX ? 0.026 : d + 0.02],
        color: trim,
        pos: [fx, 0.036, fz],
      };
    }),
    // Ясли-кормушка с сеном для отары
    {
      box: [0.19, 0.06, 0.082],
      color: oakWood,
      pos: [-0.24, 0.058, 0.26],
      surface: "wood",
    },
    {
      box: [0.16, 0.04, 0.06],
      color: hayBright,
      pos: [-0.24, 0.094, 0.26],
    },
  );

  const m = buildBlueprintGroup(items);

  m.add(
    fenceBox(
      SHEEP_FENCE_POSTS,
      SHEEP_FENCE_RAILS,
      darkWood,
      lightWood,
      0.024,
      0.13,
      0.088,
      Array.of(0.068, 0.125),
      0.014,
    ),
  );

  addSheepFlock(m, woolWhite);

  return m;
}
