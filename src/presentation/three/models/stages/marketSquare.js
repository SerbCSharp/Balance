import { box, cyl } from "../../meshPrimitives.js";
import { buildBlueprintGroup } from "../../builders/blueprintBuilder.js";
import { addMedievalFabricStall } from "./marketStall.js";

export function buildMarketSquare() {
  const darkWood = 0x3d3126;
  const agedWood = 0x5c4a38;
  const weatheredTimber = 0x7a6248;
  const boardTint = 0xa38b70;
  const stoneTint = 0xb8b2a6;
  const darkStone = 0x78736a;
  const curbStone = 0x8f877b;
  const linenNatural = 0xe8dec8;
  const madderRed = 0x9e3628;
  const woadBlue = 0x365578;
  const weldGold = 0xc48b2c;
  const iron = 0x262626;
  const brass = 0xc98a2c;

  const hx = -0.2;
  const hz = -0.22;
  const tx = 0.24;
  const tz = -0.23;
  const fx = 0.03;
  const fz = 0.02;
  const cartX = 0.24;
  const cartZ = 0.31;

  const tentPosts = Array.from({ length: 6 }, (_, i) => {
    const a = (i * Math.PI) / 3;
    return {
      box: [0.018, 0.245, 0.018],
      color: darkWood,
      pos: [tx + Math.cos(a) * 0.135, 0.182, tz + Math.sin(a) * 0.135],
    };
  });

  const tentRolls = Array.of(
    Array.of(-0.055, 0.156, madderRed),
    Array.of(0.0, 0.156, woadBlue),
    Array.of(0.055, 0.156, weldGold),
    Array.of(-0.028, 0.19, linenNatural),
    Array.of(0.028, 0.19, 0x5c7344),
  ).map(([rx, ry, col]) => ({
    cyl: [0.019, 0.019, 0.115, 8],
    color: col,
    pos: [tx + rx, ry, tz + 0.025],
    rot: [Math.PI / 2, 0, 0],
  }));

  const items = Array.of(
    // 1. Мощёная рыночная площадь с каменным поребриком и булыжным покрытием сверху
    {
      box: [0.92, 0.036, 0.92],
      color: curbStone,
      pos: [0, 0.018, 0],
      surface: "soil",
    },
    { box: [0.86, 0.012, 0.86], pos: [0, 0.039, 0], surface: "cobblestone" },

    // 2. Весовая палата с тёсаным подиумом, задней стенкой, прилавком, весами и тёсовой крышей
    {
      box: [0.47, 0.032, 0.37],
      color: darkStone,
      pos: [hx, 0.058, hz],
      surface: "soil",
    },
    {
      box: [0.45, 0.144, 0.034],
      color: stoneTint,
      pos: [hx, 0.146, hz - 0.155],
      surface: "soil",
    },
    {
      box: [0.466, 0.014, 0.05],
      color: darkStone,
      pos: [hx, 0.216, hz - 0.155],
      surface: "soil",
    },
    ...Array.of(-0.19, 0, 0.19).flatMap((dx) =>
      Array.of(-0.15, 0.15).map((dz) => ({
        box: [0.028, 0.265, 0.028],
        color: darkWood,
        pos: [hx + dx, 0.205, hz + dz],
      })),
    ),
    { box: [0.44, 0.022, 0.34], color: darkWood, pos: [hx, 0.345, hz] },
    {
      prefab: "workBench",
      props: {
        w: 0.28,
        h: 0.082,
        d: 0.135,
        x: hx - 0.02,
        y: 0.115,
        z: hz + 0.03,
        topH: 0.014,
      },
    },

    {
      cyl: [0.007, 0.012, 0.095, 6],
      color: brass,
      pos: [hx + 0.05, 0.212, hz + 0.04],
    },
    {
      box: [0.08, 0.007, 0.007],
      color: brass,
      pos: [hx + 0.05, 0.248, hz + 0.04],
    },
    {
      cyl: [0.016, 0.012, 0.006, 8],
      color: brass,
      pos: [hx + 0.018, 0.222, hz + 0.04],
    },
    {
      cyl: [0.016, 0.012, 0.006, 8],
      color: brass,
      pos: [hx + 0.082, 0.222, hz + 0.04],
    },

    {
      box: [0.11, 0.082, 0.082],
      pos: [hx - 0.11, 0.115, hz - 0.09],
      surface: "wood",
    },
    {
      box: [0.114, 0.01, 0.086],
      color: iron,
      pos: [hx - 0.11, 0.135, hz - 0.09],
    },
    {
      box: [0.08, 0.088, 0.075],
      color: linenNatural,
      pos: [hx + 0.12, 0.118, hz - 0.08],
      surface: "fabric",
    },
    {
      cyl: [0.034, 0.034, 0.01, 8],
      color: agedWood,
      pos: [hx + 0.12, 0.16, hz - 0.08],
    },

    {
      prefab: "timberRoof",
      props: { spanX: 0.5, height: 0.22, lengthZ: 0.4, x: hx, y: 0.356, z: hz },
    },

    // 3. Купеческий шатёр с рулонами сукна
    { box: [0.28, 0.026, 0.28], pos: [tx, 0.055, tz], surface: "wood" },
    ...tentPosts,
    { cone: [0.185, 0.2, 12], color: woadBlue, pos: [tx, 0.408, tz] },
    {
      cyl: [0.175, 0.175, 0.024, 12],
      color: linenNatural,
      pos: [tx, 0.305, tz],
    },
    { cyl: [0.008, 0.01, 0.06, 6], color: darkWood, pos: [tx, 0.535, tz] },
    { box: [0.21, 0.078, 0.13], pos: [tx, 0.098, tz + 0.025], surface: "wood" },
    ...tentRolls,

    // 4. Ступенчатый каменный фонтан-столб из тёсаного известняка
    {
      box: [0.27, 0.024, 0.27],
      color: darkStone,
      pos: [fx, 0.054, fz],
      surface: "soil",
    },
    {
      box: [0.2, 0.024, 0.2],
      color: stoneTint,
      pos: [fx, 0.078, fz],
      surface: "soil",
    },
    {
      box: [0.13, 0.032, 0.13],
      color: darkStone,
      pos: [fx, 0.106, fz],
      surface: "soil",
    },
    { cyl: [0.022, 0.03, 0.22, 8], color: stoneTint, pos: [fx, 0.232, fz] },
    { box: [0.076, 0.022, 0.076], color: darkStone, pos: [fx, 0.348, fz] },
    { box: [0.022, 0.095, 0.022], color: stoneTint, pos: [fx, 0.405, fz] },
    { box: [0.078, 0.02, 0.022], color: stoneTint, pos: [fx, 0.415, fz] },

    // 5. Дубовые бочки, телега с товаром и уличный фонарь (префаб streetLantern)
    {
      prefab: "barrel",
      props: {
        x: -0.04,
        baseY: 0.042,
        z: 0.33,
        height: 0.11,
        hoopColor: darkWood,
      },
    },
    {
      prefab: "barrel",
      props: {
        x: 0.04,
        baseY: 0.042,
        z: 0.35,
        height: 0.11,
        hoopColor: darkWood,
      },
    },

    {
      prefab: "workBench",
      props: {
        w: 0.19,
        h: 0.062,
        d: 0.135,
        x: cartX,
        y: 0.114,
        z: cartZ,
        topH: 0.014,
        overhang: 0.005,
      },
    },
    {
      box: [0.08, 0.048, 0.09],
      pos: [cartX - 0.04, 0.176, cartZ],
      surface: "wood",
    },
    {
      box: [0.072, 0.068, 0.072],
      color: linenNatural,
      pos: [cartX + 0.045, 0.184, cartZ],
      surface: "fabric",
    },
    {
      cyl: [0.01, 0.01, 0.185, 8],
      color: iron,
      pos: [cartX, 0.09, cartZ],
      rot: [Math.PI / 2, 0, 0],
    },
    ...Array.of(cartZ - 0.08, cartZ + 0.08).flatMap((oz) =>
      Array.of(
        {
          cyl: [0.05, 0.05, 0.016, 12],
          color: darkWood,
          pos: [cartX, 0.09, oz],
          rot: [Math.PI / 2, 0, 0],
        },
        {
          cyl: [0.015, 0.015, 0.022, 8],
          color: iron,
          pos: [cartX, 0.09, oz],
          rot: [Math.PI / 2, 0, 0],
        },
      ),
    ),
    ...Array.of(cartZ - 0.04, cartZ + 0.04).map((sz) => ({
      box: [0.13, 0.014, 0.014],
      color: darkWood,
      pos: [cartX - 0.13, 0.074, sz],
      rot: [0, 0, 0.24],
    })),

    {
      prefab: "streetLantern",
      props: {
        x: 0.39,
        z: 0.39,
        baseY: 0.04,
        postH: 0.38,
        armX: -0.03,
        lanternX: -0.07,
        emissiveColor: 0x9a5414,
      },
    },
  );

  const m = buildBlueprintGroup(items);

  addMedievalFabricStall(m, {
    x: -0.24,
    z: 0.23,
    rotY: 0.24,
    mainColor: madderRed,
    stripeColor: linenNatural,
    darkWood,
    buildGoods: (s) => {
      s.add(box(0.09, 0.014, 0.105, boardTint, -0.08, 0.15, 0.01));
      for (const bz of Array.of(-0.02, 0.026)) {
        s.add(cyl(0.026, 0.03, 0.022, 8, 0xb87a2e, -0.08, 0.168, bz));
      }
      s.add(cyl(0.038, 0.028, 0.04, 8, weatheredTimber, 0.01, 0.164, 0.01));
      s.add(cyl(0.03, 0.03, 0.015, 8, 0x6b8e4e, 0.01, 0.186, 0.01));
      s.add(
        box(0.068, 0.056, 0.068, linenNatural, 0.09, 0.172, 0.01, 0, "fabric"),
      );
    },
  });

  addMedievalFabricStall(m, {
    x: 0.27,
    z: 0.07,
    rotY: -0.28,
    mainColor: weldGold,
    stripeColor: linenNatural,
    darkWood,
    buildGoods: (s) => {
      for (const [kx, col] of Array.of(
        Array.of(-0.075, 0x9c5234),
        Array.of(-0.01, 0x7d422a),
      )) {
        s.add(cyl(0.02, 0.03, 0.054, 8, col, kx, 0.171, 0.01));
        s.add(cyl(0.024, 0.015, 0.018, 8, col, kx, 0.205, 0.01));
      }
      s.add(cyl(0.031, 0.031, 0.068, 8, agedWood, 0.075, 0.178, 0.01));
      s.add(cyl(0.034, 0.034, 0.009, 8, darkWood, 0.075, 0.178, 0.01));
    },
  });

  return m;
}
