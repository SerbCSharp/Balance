import * as THREE from "three";
import { box, cyl } from "../../meshPrimitives.js";
import { buildBlueprintGroup } from "../../builders/blueprintBuilder.js";
import { addMedievalFabricStall } from "./marketStall.js";

export function buildMarketLoggia() {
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
