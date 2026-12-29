import * as THREE from "three";
import { box, cyl, cone, pitchedRoof } from "../meshPrimitives.js";
import { buildBlueprintGroup } from "../builders/blueprintBuilder.js";

function addMedievalFabricStall(
  m,
  { x, z, rotY = 0, mainColor, stripeColor, darkWood, buildGoods },
) {
  const stall = new THREE.Group();
  stall.position.set(x, 0, z);
  stall.rotation.y = rotY;

  const stripes = Array.of(-0.105, -0.035, 0.035, 0.105);
  const items = Array.of(
    {
      prefab: "workBench",
      props: {
        w: 0.28,
        h: 0.088,
        d: 0.17,
        y: 0.086,
        topH: 0.014,
        overhang: 0.01,
      },
    },
    {
      box: [0.017, 0.26, 0.017],
      color: darkWood,
      pos: [-0.125, 0.172, -0.072],
    },
    { box: [0.017, 0.2, 0.017], color: darkWood, pos: [-0.125, 0.142, 0.072] },
    {
      box: [0.017, 0.26, 0.017],
      color: darkWood,
      pos: [0.125, 0.172, -0.072],
    },
    { box: [0.017, 0.2, 0.017], color: darkWood, pos: [0.125, 0.142, 0.072] },
    { box: [0.27, 0.014, 0.014], color: darkWood, pos: [0, 0.295, -0.072] },
    { box: [0.27, 0.014, 0.014], color: darkWood, pos: [0, 0.235, 0.072] },
    ...stripes.map((sx, idx) => ({
      box: [0.07, 0.026, 0.01],
      color: idx % 2 === 0 ? mainColor : stripeColor,
      pos: [sx, 0.224, 0.098],
      surface: "fabric",
    })),
  );
  buildBlueprintGroup(items, stall);

  const awning = new THREE.Group();
  awning.position.set(0, 0.272, 0);
  awning.rotation.x = 0.34;
  stripes.forEach((sx, idx) => {
    const col = idx % 2 === 0 ? mainColor : stripeColor;
    awning.add(box(0.07, 0.012, 0.21, col, sx, 0, 0, 0, "fabric"));
  });
  stall.add(awning);

  if (buildGoods) buildGoods(stall);
  m.add(stall);
}

function buildMedievalMarket() {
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

function buildRenaissanceMarket() {
  // Архитектура II эпохи (Ренессанс — Торговая лоджия Mercato Nuovo с арочной галереей, башенными часами и фонтаном)
  const stoneTint = 0xc8c2b8;
  const darkStone = 0x7a756c;
  const travertine = 0xe2ddd4;
  const marbleWhite = 0xf8fafc;
  const stuccoTint = 0xf4ebd9;
  const roofTint = 0xc85232;
  const ridgeColor = 0x8a331c;
  const darkWood = 0x3b2414;
  const oakWood = 0x6b4226;
  const linenCream = 0xf5efe2;
  const crimsonCloth = 0xb91c1c;
  const cobaltCloth = 0x1d4ed8;
  const goldOchre = 0xd97706;
  const goldHand = 0xfbbf24;
  const brass = 0xd97706;
  const iron = 0x1e293b;
  const lx = -0.04;
  const lz = -0.22;
  const lw = 0.72;
  const ld = 0.32;
  const gableZ = lz + 0.162;
  const gableCenterY = 0.642;
  const fx = 0.02;
  const fz = 0.08;
  const items = Array.of(
    // 1. Мощёная рыночная площадь с каменным поребриком
    {
      box: [0.92, 0.03, 0.92],
      color: darkStone,
      pos: [0, 0.015, 0],
      surface: "stone",
    },
    {
      box: [0.84, 0.012, 0.84],
      color: stoneTint,
      pos: [0, 0.036, 0],
      surface: "stone",
    },
    // 2. Двухэтажная ренессансная торговая лоджия (префаб arcadeLoggia)
    {
      box: [lw + 0.04, 0.046, ld + 0.04],
      color: darkStone,
      pos: [lx, 0.065, lz],
      surface: "stone",
    },
    {
      box: [lw - 0.02, 0.232, 0.038],
      color: stuccoTint,
      pos: [lx, 0.204, lz - 0.135],
      surface: "plaster",
    },
    ...Array.of(lx - 0.325, lx + 0.325).map((sx) => ({
      box: [0.068, 0.232, ld],
      color: stoneTint,
      pos: [sx, 0.204, lz],
      surface: "stone",
    })),
    {
      prefab: "arcadeLoggia",
      props: {
        colXs: Array.of(lx - 0.28, lx - 0.093, lx + 0.093, lx + 0.28),
        baseY: 0.088,
        archY: 0.238,
        z: lz + 0.135,
        colRadius: 0.017,
        colHeight: 0.15,
        archThick: 0.022,
        archDepth: 0.034,
        wallColor: stuccoTint,
        columnColor: marbleWhite,
        trimColor: travertine,
      },
    },
    // Весовой прилавок с латунными весами и дверь в глубине галереи
    {
      box: [0.22, 0.076, 0.11],
      color: oakWood,
      pos: [lx - 0.12, 0.126, lz - 0.02],
      surface: "wood",
    },
    {
      cyl: [0.007, 0.011, 0.088, 6],
      color: brass,
      pos: [lx - 0.12, 0.208, lz - 0.02],
    },
    {
      box: [0.075, 0.007, 0.007],
      color: brass,
      pos: [lx - 0.12, 0.242, lz - 0.02],
    },
    {
      box: [0.11, 0.165, 0.022],
      color: oakWood,
      pos: [lx + 0.14, 0.17, lz - 0.112],
    },
    // Межэтажный карниз marcapiano, второй этаж и окна с сандриками (префаб pedimentWindow)
    {
      box: [lw + 0.05, 0.026, ld + 0.05],
      color: travertine,
      pos: [lx, 0.333, lz],
    },
    {
      box: [lw, 0.2, ld],
      color: stuccoTint,
      pos: [lx, 0.446, lz],
      surface: "plaster",
    },
    ...Array.of(lx - 0.345, lx, lx + 0.345).map((px) => ({
      box: [0.026, 0.2, 0.024],
      color: travertine,
      pos: [px, 0.446, lz + 0.158],
    })),
    ...Array.of(lx - 0.175, lx + 0.175).map((wx) => ({
      prefab: "pedimentWindow",
      props: { w: 0.064, h: 0.082, x: wx, y: 0.446, z: lz + 0.164 },
    })),
    {
      box: [lw + 0.05, 0.026, ld + 0.05],
      color: travertine,
      pos: [lx, 0.559, lz],
    },
    // Поперечная рельефная терракотовая кровля coppi (префаб coppiRoof)
    {
      prefab: "coppiRoof",
      props: {
        w: ld + 0.08,
        h: 0.18,
        d: lw + 0.08,
        x: lx,
        y: 0.572,
        z: lz,
        roofColor: roofTint,
        ridgeColor: ridgeColor,
        withGable: false,
        rotated: true,
      },
    },
    // 3. Фронтон с городскими часами и золотой стрелкой
    {
      box: [0.18, 0.14, 0.044],
      color: stuccoTint,
      pos: [lx, gableCenterY, gableZ],
      surface: "plaster",
    },
    {
      roof: [0.21, 0.075, 0.052],
      color: travertine,
      pos: [lx, 0.712, gableZ],
    },
    {
      cyl: [0.042, 0.042, 0.014, 16],
      color: brass,
      pos: [lx, gableCenterY, gableZ + 0.022],
      rot: [Math.PI / 2, 0, 0],
    },
    {
      cyl: [0.034, 0.034, 0.018, 16],
      color: 0x1e3a8a,
      pos: [lx, gableCenterY, gableZ + 0.024],
      rot: [Math.PI / 2, 0, 0],
    },
    // 4. Восьмигранный двухъярусный ренессансный фонтан на площади
    {
      cyl: [0.135, 0.145, 0.024, 8],
      color: darkStone,
      pos: [fx, 0.054, fz],
    },
    {
      cyl: [0.11, 0.12, 0.072, 8],
      color: stoneTint,
      pos: [fx, 0.102, fz],
    },
    {
      cyl: [0.095, 0.095, 0.01, 8],
      color: 0x0ea5e9,
      pos: [fx, 0.138, fz],
    },
    {
      cyl: [0.02, 0.028, 0.12, 8],
      color: travertine,
      pos: [fx, 0.195, fz],
    },
    {
      cyl: [0.062, 0.032, 0.028, 10],
      color: marbleWhite,
      pos: [fx, 0.258, fz],
    },
    {
      cyl: [0.052, 0.052, 0.008, 10],
      color: 0x38bdf8,
      pos: [fx, 0.273, fz],
    },
    {
      cone: [0.018, 0.05, 8],
      color: brass,
      pos: [fx, 0.302, fz],
    },
    // 5. Каменные фонарные столбы у входа на площадь
    ...Array.of(-0.37, 0.37).flatMap((sx) =>
      Array.of(
        {
          box: [0.06, 0.07, 0.06],
          color: travertine,
          pos: [sx, 0.075, 0.37],
        },
        {
          box: [0.022, 0.28, 0.022],
          color: iron,
          pos: [sx, 0.25, 0.37],
        },
        {
          box: [0.046, 0.056, 0.046],
          color: 0xfef08a,
          emissive: 0xf59e0b,
          pos: [sx, 0.41, 0.37],
        },
      ),
    ),
  );
  const m = buildBlueprintGroup(items);
  // Часовая стрелка на циферблате
  const handPivot = new THREE.Group();
  handPivot.position.set(lx, gableCenterY, gableZ + 0.035);
  handPivot.rotation.z = -0.78;
  handPivot.add(box(0.006, 0.026, 0.005, goldHand, 0, 0.01, 0, 0xb45309));
  const boss = cyl(0.006, 0.006, 0.007, 8, goldHand, 0, 0, 0);
  boss.rotation.x = Math.PI / 2;
  handPivot.add(boss);
  m.add(handPivot);
  // Два торговых прилавка с полосатыми тентами
  addMedievalFabricStall(m, {
    x: -0.25,
    z: 0.24,
    rotY: 0,
    mainColor: crimsonCloth,
    stripeColor: linenCream,
    darkWood,
    buildGoods: (s) => {
      s.add(box(0.095, 0.014, 0.11, 0xb08458, -0.08, 0.15, 0.01));
      for (const bz of Array.of(-0.02, 0.026)) {
        s.add(cyl(0.026, 0.03, 0.022, 8, 0xd97706, -0.08, 0.168, bz));
      }
      for (const [rx, col] of Array.of(
        Array.of(0.02, cobaltCloth),
        Array.of(0.085, goldOchre),
      )) {
        const roll = cyl(0.022, 0.022, 0.11, 10, col, rx, 0.165, 0.01);
        roll.rotation.x = Math.PI / 2;
        s.add(roll);
      }
    },
  });
  addMedievalFabricStall(m, {
    x: 0.25,
    z: 0.24,
    rotY: 0,
    mainColor: cobaltCloth,
    stripeColor: linenCream,
    darkWood,
    buildGoods: (s) => {
      for (const [kx, col] of Array.of(
        Array.of(-0.075, 0xb45309),
        Array.of(-0.01, 0x9a3412),
      )) {
        s.add(cyl(0.022, 0.032, 0.056, 8, col, kx, 0.172, 0.01));
        s.add(cyl(0.026, 0.016, 0.018, 8, col, kx, 0.206, 0.01));
      }
      buildBlueprintGroup(
        Array.of({
          prefab: "barrel",
          props: {
            x: 0.075,
            baseY: 0.145,
            z: 0.01,
            radius: 0.032,
            height: 0.07,
            woodColor: oakWood,
            hoopColor: iron,
          },
        }),
        s,
      );
    },
  });
  return m;
}
function buildIndustrialMarket() {
  const m = new THREE.Group();
  const brick = 0x991b1b;
  const darkBrick = 0x7f1d1d;
  const stone = 0x64748b;
  const trim = 0xe2e8f0;
  const steel = 0x334155;
  const iron = 0x1e293b;
  const glass = 0xbae6fd;
  m.add(box(0.9, 0.03, 0.9, 0x94a3b8, 0, 0.015, 0));
  m.add(box(0.82, 0.07, 0.68, stone, 0, 0.065, -0.04));
  m.add(box(0.76, 0.38, 0.6, brick, 0, 0.29, -0.04));
  for (const dx of Array.of(-0.36, -0.14, 0.14, 0.36)) {
    m.add(box(0.045, 0.4, 0.63, darkBrick, dx, 0.29, -0.04));
  }
  m.add(box(0.8, 0.03, 0.64, trim, 0, 0.49, -0.04));
  for (const dx of Array.of(-0.25, 0.25)) {
    m.add(box(0.14, 0.22, 0.025, 0xfef08a, dx, 0.27, 0.265, 0xf59e0b));
    m.add(box(0.15, 0.02, 0.03, trim, dx, 0.39, 0.265));
  }
  for (const dz of Array.of(-0.18, 0.1)) {
    m.add(box(0.025, 0.2, 0.14, 0xfef08a, -0.385, 0.28, dz, 0xf59e0b));
    m.add(box(0.025, 0.2, 0.14, 0xfef08a, 0.385, 0.28, dz, 0xf59e0b));
  }
  m.add(box(0.18, 0.26, 0.03, iron, 0, 0.23, 0.265));
  const awning = box(0.24, 0.025, 0.14, 0xdc2626, 0, 0.37, 0.32);
  awning.rotation.x = 0.25;
  m.add(awning);
  m.add(pitchedRoof(0.82, 0.22, 0.66, steel, 0, 0.5, -0.04));
  m.add(box(0.46, 0.07, 0.22, glass, 0, 0.69, -0.08, 0x38bdf8));
  m.add(pitchedRoof(0.5, 0.07, 0.24, iron, 0, 0.725, -0.08));
  m.add(box(0.18, 0.22, 0.18, brick, 0, 0.72, 0.16));
  m.add(box(0.21, 0.025, 0.21, trim, 0, 0.83, 0.16));
  const clock = cyl(0.055, 0.055, 0.02, 12, 0xfef08a, 0, 0.73, 0.252);
  clock.rotation.x = Math.PI / 2;
  m.add(clock);
  const cupola = cone(0.13, 0.18, 4, steel, 0, 0.93, 0.16);
  cupola.rotation.y = Math.PI / 4;
  m.add(cupola);
  m.add(box(0.2, 0.09, 0.12, 0x78350f, -0.25, 0.075, 0.37));
  m.add(box(0.07, 0.04, 0.09, 0xf59e0b, -0.3, 0.14, 0.37));
  m.add(box(0.07, 0.04, 0.09, 0xef4444, -0.2, 0.14, 0.37));
  m.add(cyl(0.015, 0.022, 0.36, 8, iron, 0.34, 0.21, 0.37));
  m.add(box(0.05, 0.065, 0.05, 0xfef08a, 0.34, 0.41, 0.37, 0xf59e0b));
  return m;
}
function buildModernMarket() {
  const m = new THREE.Group();
  const pavement = 0xcbd5e1;
  const concrete = 0x94a3b8;
  const wallWhite = 0xf8fafc;
  const accentTeal = 0x0d9488;
  const steel = 0x334155;
  const iron = 0x1e293b;
  const glass = 0xbae6fd;
  m.add(box(0.9, 0.03, 0.9, pavement, 0, 0.015, 0));
  m.add(box(0.84, 0.05, 0.68, concrete, 0, 0.055, -0.04));
  m.add(box(0.8, 0.44, 0.62, wallWhite, 0, 0.3, -0.04));
  for (const dx of Array.of(-0.38, -0.14, 0.14, 0.38)) {
    m.add(box(0.035, 0.46, 0.64, concrete, dx, 0.3, -0.04));
  }
  for (const fy of Array.of(0.2, 0.39)) {
    for (const dx of Array.of(-0.26, 0.26)) {
      m.add(box(0.18, 0.13, 0.025, 0xfef08a, dx, fy, 0.275, 0xf59e0b));
    }
  }
  m.add(box(0.22, 0.24, 0.028, glass, 0, 0.2, 0.275, 0x38bdf8));
  m.add(box(0.26, 0.026, 0.16, accentTeal, 0, 0.34, 0.33));
  m.add(box(0.46, 0.075, 0.035, accentTeal, 0, 0.56, 0.26));
  m.add(box(0.84, 0.035, 0.66, steel, 0, 0.535, -0.04));
  m.add(box(0.34, 0.08, 0.24, concrete, 0, 0.59, -0.12));
  for (const dx of Array.of(-0.34, 0.34)) {
    m.add(box(0.12, 0.05, 0.1, concrete, dx, 0.055, 0.37));
    m.add(box(0.09, 0.04, 0.07, 0x16a34a, dx, 0.095, 0.37));
    m.add(cyl(0.014, 0.018, 0.4, 8, iron, dx, 0.23, 0.37));
    m.add(box(0.06, 0.02, 0.03, 0xfef08a, dx, 0.43, 0.37, 0xf59e0b));
  }
  return m;
}
export function buildMarket(g) {
  const medieval = buildMedievalMarket();
  const renaissance = buildRenaissanceMarket();
  const industrial = buildIndustrialMarket();
  const modern = buildModernMarket();
  renaissance.visible = false;
  industrial.visible = false;
  modern.visible = false;
  g.add(medieval, renaissance, industrial, modern);
  g.userData.eraModels = {
    medieval,
    renaissance,
    industrial,
    modern,
  };
  return 0.78;
}
