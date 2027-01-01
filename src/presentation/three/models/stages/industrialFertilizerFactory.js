import * as THREE from "three";
import { box, cyl, cone } from "../../meshPrimitives.js";
import { buildBlueprintGroup } from "../../builders/blueprintBuilder.js";

export function buildIndustrialFertilizerFactory() {
  const brick = 0x991b1b;
  const darkBrick = 0x7f1d1d;
  const stone = 0x475569;
  const trim = 0xcbd5e1;
  const slate = 0x475569;
  const iron = 0x2d3748;
  const steel = 0x475569;
  const brass = 0xd97706;
  const timber = 0x78350f;
  const darkWood = 0x451a03;
  const sackCream = 0xfef3c7;
  const sackWhite = 0xf8fafc;
  const agroGreen = 0x15803d;
  const acidGreen = 0x65a30d;

  // Координаты размольной башни-элеватора (слева-сзади) и примыкающего амбара вызревания суперфосфата («дена»)
  const towerX = -0.26;
  const towerZ = -0.18;
  const towerW = 0.28;
  const towerD = 0.34;
  const towerFrontZ = towerZ + towerD / 2;
  const towerBackZ = towerZ - towerD / 2;

  const denX = 0.04;
  const denZ = -0.18;
  const denW = 0.32;
  const denD = 0.3;
  const denFrontZ = denZ + denD / 2;

  const items = Array.of(
    // 1. Булыжно-каменная площадка тукового завода (верх y = 0.03)
    {
      box: [0.9, 0.03, 0.9],
      color: stone,
      pos: [0, 0.015, 0],
      surface: "cobblestone",
    },

    // 2. Трёхъярусная размольная башня-элеватор фосфоритов и селитры (слева-сзади)
    {
      prefab: "industrialHall",
      props: {
        w: towerW,
        h: 0.44,
        d: towerD,
        x: towerX,
        y: 0.03,
        z: towerZ,
        plinthH: 0.055,
        baysX: 1,
        wallColor: brick,
        pilasterColor: darkBrick,
        trimColor: trim,
        ironColor: iron,
      },
    },
    // Верхний деревянно-каркасный ярус норийного элеватора с загрузочным люком (характерный ступенчатый силуэт)
    {
      box: [0.22, 0.2, 0.24],
      color: timber,
      pos: [towerX, 0.58, towerZ],
      surface: "wood",
    },
    ...Array.of(towerX - 0.1, towerX + 0.1).flatMap((px) =>
      Array.of(towerZ - 0.11, towerZ + 0.11).map((pz) => ({
        box: [0.022, 0.21, 0.022],
        color: darkWood,
        pos: [px, 0.58, pz],
      })),
    ),
    {
      roof: [0.27, 0.11, 0.29],
      color: slate,
      pos: [towerX, 0.68, towerZ],
      surface: "slate_roof",
    },
    // Выносная балка подъёмника сырья на верхнем ярусе башни
    {
      box: [0.024, 0.024, 0.12],
      color: darkWood,
      pos: [towerX, 0.66, towerZ + 0.14],
    },
    {
      box: [0.08, 0.09, 0.02],
      color: darkWood,
      pos: [towerX, 0.57, towerZ + 0.122],
    },

    // Окна размольной башни спереди, сзади и слева
    {
      prefab: "industrialWindow",
      props: {
        x: towerX,
        y: 0.3,
        z: towerFrontZ + 0.004,
        w: 0.11,
        h: 0.18,
        cols: 2,
        rows: 3,
      },
    },
    {
      prefab: "industrialWindow",
      props: {
        x: towerX,
        y: 0.3,
        z: towerBackZ - 0.004,
        w: 0.11,
        h: 0.18,
        rotY: Math.PI,
        cols: 2,
        rows: 3,
      },
    },
    {
      prefab: "industrialWindow",
      props: {
        x: towerX - towerW / 2 - 0.004,
        y: 0.3,
        z: towerZ,
        w: 0.11,
        h: 0.18,
        rotY: -Math.PI / 2,
        cols: 2,
        rows: 3,
      },
    },

    // 3. Низкий кирпичный амбар вызревания суперфосфата («ден») с вытяжной шахтой паров (по центру-сзади)
    {
      box: [denW, 0.26, denD],
      color: darkBrick,
      pos: [denX, 0.16, denZ],
      surface: "red_brick",
    },
    {
      box: [denW + 0.03, 0.02, denD + 0.03],
      color: trim,
      pos: [denX, 0.3, denZ],
    },
    {
      roof: [denW + 0.05, 0.12, denD + 0.04],
      color: slate,
      pos: [denX, 0.31, denZ],
      surface: "slate_roof",
    },
    // Деревянная вытяжная шахта кислых паров над камерой вызревания
    {
      box: [0.08, 0.16, 0.08],
      color: darkWood,
      pos: [denX + 0.04, 0.45, denZ],
      surface: "wood",
    },
    {
      roof: [0.11, 0.04, 0.11],
      color: slate,
      pos: [denX + 0.04, 0.53, denZ],
      surface: "slate_roof",
    },
    // Широкие ворота выгрузки созревшего суперфосфата спереди «дена»
    {
      box: [0.15, 0.18, 0.024],
      color: darkWood,
      pos: [denX, 0.13, denFrontZ + 0.004],
      surface: "wood",
    },
    {
      box: [0.17, 0.018, 0.032],
      color: trim,
      pos: [denX, 0.23, denFrontZ + 0.006],
    },

    // Свинцовый желоб подачи кислоты из смесителя башни в камеру вызревания
    {
      cyl: [0.018, 0.018, 0.16, 8],
      color: trim,
      pos: [-0.08, 0.36, denZ],
      rot: [0, 0, Math.PI / 2 - 0.38],
    },

    // 4. Паровой котёл с топкой и высокая кирпичная дымовая труба (справа-сзади)
    {
      prefab: "steamBoiler",
      props: {
        x: 0.31,
        baseY: 0.03,
        z: -0.08,
        length: 0.2,
        radius: 0.065,
        brickColor: brick,
        ironColor: iron,
        brassColor: brass,
      },
    },
    {
      prefab: "industrialChimney",
      props: {
        x: 0.36,
        baseY: 0.03,
        z: -0.34,
        pedestalW: 0.12,
        pedestalH: 0.22,
        shaftH: 0.62,
        rBottom: 0.048,
        rTop: 0.034,
        brickColor: brick,
        darkBrick,
        trimColor: trim,
        ironColor: iron,
      },
    },

    // 5. Плетёные стеклянные бутыли с серной кислотой у стены башни
    ...Array.of(-0.36, -0.25).flatMap((bx) =>
      Array.of(
        {
          cyl: [0.038, 0.034, 0.075, 10],
          color: timber,
          pos: [bx, 0.068, 0.08],
        },
        {
          cyl: [0.018, 0.03, 0.032, 10],
          color: acidGreen,
          pos: [bx, 0.12, 0.08],
        },
      ),
    ),

    // 6. Деревянный погрузочный помост со штабелем мешков суперфосфата (слева спереди)
    {
      box: [0.38, 0.024, 0.2],
      color: darkWood,
      pos: [-0.19, 0.042, 0.29],
      surface: "wood",
    },
    ...Array.of(
      Array.of(-0.3, 0.082, 0.25, sackCream),
      Array.of(-0.19, 0.082, 0.25, sackWhite),
      Array.of(-0.08, 0.082, 0.25, sackCream),
      Array.of(-0.3, 0.082, 0.33, sackWhite),
      Array.of(-0.19, 0.082, 0.33, sackCream),
      Array.of(-0.08, 0.082, 0.33, sackWhite),
      Array.of(-0.245, 0.136, 0.29, sackWhite),
      Array.of(-0.135, 0.136, 0.29, sackCream),
    ).flatMap(([sx, sy, sz, col]) =>
      Array.of(
        {
          box: [0.092, 0.052, 0.072],
          color: col,
          pos: [sx, sy, sz],
        },
        {
          box: [0.095, 0.012, 0.075],
          color: agroGreen,
          pos: [sx, sy, sz],
        },
      ),
    ),
  );

  return buildBlueprintGroup(items);
}
