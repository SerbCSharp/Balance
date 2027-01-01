import * as THREE from "three";
import { buildBlueprintGroup } from "../builders/blueprintBuilder.js";

const TENEMENT_PALETTES = Array.of(
  {
    wall: 0xa62626,
    pilaster: 0x7f1d1d,
    base: 0xd6d3cb,
    roof: 0x475569,
    flipX: false,
  },
  {
    wall: 0xb45309,
    pilaster: 0x92400e,
    base: 0xe2e8f0,
    roof: 0x334155,
    flipX: true,
  },
  {
    wall: 0x9a3412,
    pilaster: 0x7c2d12,
    base: 0xcbd5e1,
    roof: 0x3b4252,
    flipX: false,
  },
);

export function buildTenementHouse(g, seed = 0) {
  const pal = TENEMENT_PALETTES[seed % TENEMENT_PALETTES.length];
  const dir = pal.flipX ? -1 : 1;

  const stone = 0x64748b;
  const trim = 0xcbd5e1;
  const marble = 0xf8fafc;
  const slate = 0x3b4252;
  const iron = 0x2d3748;
  const brass = 0xd97706;
  const oak = 0x78350f;

  const hx = 0;
  const hz = -0.02;
  const hw = 0.76;
  const hd = 0.68;
  const frontZ = hz + hd / 2;
  const backZ = hz - hd / 2;

  const bayX = 0.23 * dir;
  const sideWinX = -0.23 * dir;

  const items = Array.of(
    // 1. Городской булыжный тротуар с гранитным поребриком (верх y = 0.03)
    {
      box: [0.92, 0.03, 0.92],
      color: 0x64748b,
      pos: [0, 0.015, 0],
      surface: "cobblestone",
    },
    {
      box: [0.82, 0.08, 0.74],
      color: stone,
      pos: [hx, 0.07, hz],
      surface: "stone",
    },

    // 2. Первый доходный этаж с рустованным камнем и угловым рустом (y = 0.11..0.39)
    {
      box: [hw, 0.28, hd],
      color: pal.base,
      pos: [hx, 0.25, hz],
      surface: "stone_era2",
    },
    {
      prefab: "cornerQuoins",
      props: {
        x: hx,
        z: hz,
        halfW: hw / 2,
        halfD: hd / 2,
        startY: 0.15,
        rows: 4,
        stepY: 0.06,
        longSize: 0.068,
        shortSize: 0.048,
        outset: 0.004,
        color: trim,
      },
    },

    // 3. Три жилых этажа из рельефного жжёного кирпича с пилястрами и межэтажными поясами (y = 0.39..1.17)
    {
      box: [hw, 0.78, hd],
      color: pal.wall,
      pos: [hx, 0.78, hz],
      surface: "red_brick",
    },
    ...Array.of(-0.365, 0.365).map((dx) => ({
      box: [0.045, 0.78, hd + 0.02],
      color: pal.pilaster,
      pos: [dx, 0.78, hz],
    })),
    ...Array.of(0.39, 0.65, 0.91, 1.17).map((cy) => ({
      box: [hw + 0.04, 0.026, hd + 0.04],
      color: trim,
      pos: [hx, cy, hz],
    })),

    // 4. Парадный арочный портал подъезда со ступенями и чугунным козырьком
    {
      prefab: "archedPortal",
      props: {
        x: 0,
        z: frontZ + 0.002,
        baseY: 0.11,
        innerR: 0.056,
        pillarW: 0.032,
        doorH: 0.175,
        depth: 0.036,
        stoneColor: trim,
        keystoneColor: marble,
        doorColor: oak,
        ironColor: iron,
        stepW: 0.24,
        stepH: 0.035,
        stepD: 0.1,
        stepZOffset: 0.045,
      },
    },
    {
      box: [0.22, 0.022, 0.12],
      color: iron,
      pos: [0, 0.365, frontZ + 0.055],
      surface: "riveted_iron",
    },

    // Витринные окна доходных лавок на 1-м этаже спереди и вход во двор сзади
    ...Array.of(-0.23, 0.23).map((wx) => ({
      prefab: "industrialWindow",
      props: {
        x: wx,
        y: 0.255,
        z: frontZ + 0.004,
        w: 0.115,
        h: 0.15,
        cols: 3,
        rows: 3,
      },
    })),
    {
      box: [0.14, 0.22, 0.024],
      color: oak,
      pos: [0, 0.22, backZ - 0.004],
      surface: "wood",
    },
    {
      box: [0.16, 0.022, 0.032],
      color: trim,
      pos: [0, 0.34, backZ - 0.004],
    },

    // 5. Двухэтажный эркер на каменных консолях (2-й и 3-й этажи)
    {
      box: [0.18, 0.5, 0.08],
      color: pal.wall,
      pos: [bayX, 0.65, frontZ + 0.04],
      surface: "red_brick",
    },
    {
      box: [0.2, 0.024, 0.095],
      color: trim,
      pos: [bayX, 0.91, frontZ + 0.04],
    },
    ...Array.of(bayX - 0.06, bayX + 0.06).map((cx) => ({
      box: [0.028, 0.045, 0.075],
      color: trim,
      pos: [cx, 0.38, frontZ + 0.032],
    })),

    // 6. Ажурный чугунный балкон 2-го этажа над парадным подъездом
    {
      box: [0.26, 0.022, 0.09],
      color: trim,
      pos: [0, 0.43, frontZ + 0.045],
    },
    {
      box: [0.26, 0.075, 0.014],
      color: iron,
      pos: [0, 0.478, frontZ + 0.085],
    },
    ...Array.of(-0.125, 0.125).map((bx) => ({
      box: [0.014, 0.075, 0.085],
      color: iron,
      pos: [bx, 0.478, frontZ + 0.045],
    })),

    // 7. Окна 2-го, 3-го и 4-го жилых этажей со всех 4 фасадов (префаб industrialWindow)
    ...Array.of(0.52, 0.78, 1.04).flatMap((fy) =>
      Array.of(
        // Центральное окно
        {
          prefab: "industrialWindow",
          props: {
            x: 0,
            y: fy,
            z: frontZ + 0.004,
            w: 0.105,
            h: 0.14,
            cols: 2,
            rows: 3,
          },
        },
        // Левое/боковое окно
        {
          prefab: "industrialWindow",
          props: {
            x: sideWinX,
            y: fy,
            z: frontZ + 0.004,
            w: 0.105,
            h: 0.14,
            cols: 2,
            rows: 3,
          },
        },
        // Окно на эркере (на 2-м и 3-м этажах) или на стене (на 4-м)
        {
          prefab: "industrialWindow",
          props: {
            x: bayX,
            y: fy,
            z: fy < 0.95 ? frontZ + 0.084 : frontZ + 0.004,
            w: 0.105,
            h: 0.14,
            cols: 2,
            rows: 3,
          },
        },
        // Задний фасад (3 окна на этаж, развёрнутые на 180°)
        ...Array.of(-0.23, 0, 0.23).map((wx) => ({
          prefab: "industrialWindow",
          props: {
            x: wx,
            y: fy,
            z: backZ - 0.004,
            w: 0.105,
            h: 0.14,
            rotY: Math.PI,
            cols: 2,
            rows: 3,
          },
        })),
        // Левый и правый торцы (по 2 окна на этаж)
        ...Array.of(-0.17, 0.13).flatMap((wz) =>
          Array.of(
            {
              prefab: "industrialWindow",
              props: {
                x: -hw / 2 - 0.004,
                y: fy,
                z: wz,
                w: 0.1,
                h: 0.13,
                rotY: -Math.PI / 2,
                cols: 2,
                rows: 3,
              },
            },
            {
              prefab: "industrialWindow",
              props: {
                x: hw / 2 + 0.004,
                y: fy,
                z: wz,
                w: 0.1,
                h: 0.13,
                rotY: Math.PI / 2,
                cols: 2,
                rows: 3,
              },
            },
          ),
        ),
      ),
    ),

    // 8. Мансардный этаж под фальцевой сланцевой кровлей со слуховыми окнами-люкарнами
    {
      box: [0.68, 0.16, 0.6],
      color: slate,
      pos: [hx, 1.26, hz],
      surface: "slate_roof",
    },
    {
      roof: [0.74, 0.2, 0.66],
      color: pal.roof,
      pos: [hx, 1.34, hz],
      surface: "slate_roof",
    },
    {
      box: [0.034, 0.034, 0.68],
      color: iron,
      pos: [hx, 1.54, hz],
    },
    ...Array.of(-0.21, 0, 0.21).map((wx) => ({
      prefab: "dormerWindow",
      props: {
        x: wx,
        y: 1.26,
        z: frontZ - 0.05,
        w: 0.11,
        h: 0.11,
        d: 0.1,
        wallColor: trim,
        roofColor: slate,
        trimColor: marble,
      },
    })),

    // 9. Две кирпичные дымовые трубы с карнизами и тёмными устьями дымоходов
    ...Array.of(-0.22, 0.22).flatMap((cx) =>
      Array.of(
        {
          box: [0.11, 0.32, 0.11],
          color: pal.pilaster,
          pos: [cx, 1.48, -0.18],
          surface: "red_brick",
        },
        {
          box: [0.14, 0.026, 0.14],
          color: trim,
          pos: [cx, 1.65, -0.18],
        },
        {
          box: [0.088, 0.008, 0.088],
          color: 0x090d16,
          pos: [cx, 1.667, -0.18],
        },
      ),
    ),

    // 10. Водосточная труба и уличные газовые фонари перед фасадом
    {
      cyl: [0.014, 0.014, 1.12, 8],
      color: iron,
      pos: [-0.35 * dir, 0.6, frontZ + 0.01],
    },
    ...Array.of(-0.33, 0.33).map((lx) => ({
      prefab: "streetLantern",
      props: {
        x: lx,
        z: 0.39,
        baseY: 0.03,
        postH: 0.35,
        armX: 0,
        lanternX: 0,
        postColor: iron,
        emissiveColor: 0xf59e0b,
      },
    })),
    {
      cyl: [0.028, 0.034, 0.04, 8],
      color: brass,
      pos: [0.18 * dir, 0.05, 0.37],
    },
  );

  buildBlueprintGroup(items, g);

  g.userData.chimneys = Array.of(
    { x: -0.22, y: 1.68, z: -0.18, color: "light" },
    { x: 0.22, y: 1.68, z: -0.18, color: "light" },
  );

  return 1.74;
}
