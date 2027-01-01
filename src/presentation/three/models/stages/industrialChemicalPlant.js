import * as THREE from "three";
import { box, cyl, cone } from "../../meshPrimitives.js";
import { buildBlueprintGroup } from "../../builders/blueprintBuilder.js";

export function buildIndustrialChemicalPlant() {
  const brick = 0x991b1b;
  const darkBrick = 0x7f1d1d;
  const stone = 0x475569;
  const trim = 0xcbd5e1;
  const iron = 0x2d3748;
  const steel = 0x475569;
  const leadLight = 0x94a3b8;
  const leadMid = 0x64748b;
  const copper = 0xb45309;
  const brass = 0xd97706;
  const timber = 0x78350f;
  const darkWood = 0x451a03;
  const fireOrange = 0xf97316;
  const fireGold = 0xfef08a;
  const acidGreen = 0x65a30d;
  const glassBottle = 0x84cc16;

  // Координаты двух свинцовых камер на высокой свайной эстакаде (главный объём завода)
  const cam1X = -0.18;
  const cam2X = 0.08;
  const camZ = -0.15;
  const camW = 0.2;
  const camD = 0.44;
  const deckY = 0.24;

  const items = Array.of(
    // 1. Кислотоупорная булыжно-каменная площадка химического завода (верх y = 0.03)
    {
      box: [0.9, 0.03, 0.9],
      color: stone,
      pos: [0, 0.015, 0],
      surface: "cobblestone",
    },

    // 2. Свайная эстакада под свинцовыми камерами (свободный проход снизу для осмотра днища!)
    ...Array.of(cam1X - 0.09, cam1X + 0.09, cam2X - 0.09, cam2X + 0.09).flatMap(
      (px) =>
        Array.of(camZ - 0.2, camZ, camZ + 0.2).flatMap((pz) =>
          Array.of(
            {
              box: [0.034, 0.04, 0.034],
              color: trim,
              pos: [px, 0.05, pz],
            },
            {
              box: [0.024, 0.2, 0.024],
              color: darkWood,
              pos: [px, 0.14, pz],
            },
          ),
        ),
    ),
    // Продольные и поперечные балки эстакады под обеими камерами
    {
      box: [0.54, 0.024, 0.48],
      color: timber,
      pos: [-0.05, deckY, camZ],
      surface: "wood",
    },

    // 3. Две огромные свинцовые камеры на наружном деревянном каркасе (система камерного синтеза)
    ...Array.of(cam1X, cam2X).flatMap((cx) =>
      Array.of(
        // Свинцовый герметичный короб камеры
        {
          box: [camW, 0.34, camD],
          color: leadLight,
          pos: [cx, deckY + 0.182, camZ],
          surface: "riveted_iron",
        },
        // Наружные горизонтальные деревянные пояса-стяжки, на которых подвешен листовой свинец
        ...Array.of(0.32, 0.43, 0.54).map((ry) => ({
          box: [camW + 0.026, 0.016, camD + 0.026],
          color: timber,
          pos: [cx, ry, camZ],
        })),
        // Вертикальные стойки наружного каркаса камеры
        ...Array.of(cx - camW / 2 - 0.008, cx + camW / 2 + 0.008).flatMap(
          (sx) =>
            Array.of(camZ - 0.2, camZ, camZ + 0.2).map((sz) => ({
              box: [0.016, 0.36, 0.016],
              color: darkWood,
              pos: [sx, deckY + 0.19, sz],
            })),
        ),
        // Лёгкая односкатная/двускатная крыша над камерой
        {
          roof: [camW + 0.05, 0.085, camD + 0.04],
          color: leadMid,
          pos: [cx, deckY + 0.355, camZ],
          surface: "slate_roof",
        },
      ),
    ),

    // Свинцовый перепускной газоход между первой и второй камерами
    {
      cyl: [0.026, 0.026, 0.12, 12],
      color: leadLight,
      pos: [-0.05, 0.48, camZ + 0.06],
      rot: [0, 0, Math.PI / 2],
    },

    // 4. Две высокие абсорбционные башни Гловера и Гей-Люссака с мостиком наверху (справа)
    ...Array.of(
      Array.of(0.32, -0.24, 0.72, 0.078),
      Array.of(0.32, 0.0, 0.64, 0.072),
    ).flatMap(([tx, tz, h, r]) =>
      Array.of(
        {
          box: [r * 2.2, 0.08, r * 2.2],
          color: trim,
          pos: [tx, 0.07, tz],
        },
        {
          cyl: [r, r * 1.04, h, 16],
          color: leadMid,
          pos: [tx, 0.11 + h / 2, tz],
        },
        ...Array.of(0.24, 0.44, 0.62).map((hy) => ({
          cyl: [r + 0.006, r + 0.006, 0.014, 16],
          color: iron,
          pos: [tx, hy, tz],
        })),
        {
          cone: [r + 0.012, 0.065, 16],
          color: iron,
          pos: [tx, 0.11 + h + 0.032, tz],
        },
      ),
    ),
    // Верхний обслуживающий мостик между башнями и свинцовый газоход из камер в башню Гей-Люссака
    {
      box: [0.14, 0.02, 0.32],
      color: darkWood,
      pos: [0.32, 0.76, -0.12],
    },
    {
      cyl: [0.024, 0.024, 0.2, 10],
      color: copper,
      pos: [0.21, 0.52, -0.02],
      rot: [0, 0, Math.PI / 2],
    },
    {
      cyl: [0.032, 0.032, 0.014, 10],
      color: brass,
      pos: [0.21, 0.52, -0.02],
      rot: [0, 0, Math.PI / 2],
    },

    // 5. Низкая кирпичная колчеданная печь обжига серы и селитряная реторта (слева спереди)
    {
      box: [0.3, 0.21, 0.24],
      color: brick,
      pos: [-0.26, 0.135, 0.25],
      surface: "red_brick",
    },
    {
      box: [0.32, 0.02, 0.26],
      color: trim,
      pos: [-0.26, 0.25, 0.25],
    },
    {
      roof: [0.33, 0.09, 0.27],
      color: leadMid,
      pos: [-0.26, 0.26, 0.25],
      surface: "slate_roof",
    },
    // Две пылающие топки обжига колчедана и селитры спереди печи
    ...Array.of(-0.32, -0.2).map((fx) => ({
      box: [0.075, 0.1, 0.026],
      color: fireOrange,
      emissive: fireGold,
      pos: [fx, 0.11, 0.372],
    })),

    // Широкий чугунный газоход от колчеданной печи вверх в свинцовую камеру
    {
      cyl: [0.028, 0.032, 0.34, 12],
      color: iron,
      pos: [-0.22, 0.36, 0.12],
      rot: [-0.62, 0, 0],
    },

    // Высокая кирпичная дымовая труба печей (в левом дальнем углу)
    {
      prefab: "industrialChimney",
      props: {
        x: -0.36,
        baseY: 0.03,
        z: -0.34,
        pedestalW: 0.12,
        pedestalH: 0.22,
        shaftH: 0.68,
        rBottom: 0.05,
        rTop: 0.036,
        brickColor: brick,
        darkBrick,
        trimColor: trim,
        ironColor: iron,
      },
    },

    // 6. Свинцовый сборник купоросного масла и плетёные стеклянные бутыли (корбои) с кислотой (справа спереди)
    {
      box: [0.18, 0.12, 0.18],
      color: leadLight,
      pos: [0.03, 0.09, 0.28],
      surface: "riveted_iron",
    },
    {
      cyl: [0.016, 0.016, 0.16, 8],
      color: leadMid,
      pos: [0.03, 0.2, 0.15],
      rot: [Math.PI / 2 - 0.35, 0, 0],
    },

    // Плетёные стеклянные бутыли с серной кислотой на поддоне (справа спереди)
    {
      box: [0.24, 0.028, 0.22],
      color: darkWood,
      pos: [0.28, 0.044, 0.28],
    },
    ...Array.of(
      Array.of(0.22, 0.23),
      Array.of(0.34, 0.23),
      Array.of(0.22, 0.33),
      Array.of(0.34, 0.33),
    ).flatMap(([bx, bz]) =>
      Array.of(
        {
          cyl: [0.042, 0.036, 0.082, 10],
          color: timber,
          pos: [bx, 0.1, bz],
        },
        {
          cyl: [0.02, 0.034, 0.036, 10],
          color: glassBottle,
          pos: [bx, 0.156, bz],
        },
        {
          cyl: [0.013, 0.015, 0.022, 8],
          color: acidGreen,
          pos: [bx, 0.184, bz],
        },
      ),
    ),
  );

  return buildBlueprintGroup(items);
}
