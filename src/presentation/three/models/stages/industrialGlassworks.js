import * as THREE from "three";
import { box, cyl } from "../../meshPrimitives.js";
import { buildBlueprintGroup } from "../../builders/blueprintBuilder.js";

export function buildIndustrialGlassworks() {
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
  const fireOrange = 0xf97316;
  const fireGold = 0xfef08a;
  const glass = 0xbae6fd;
  const glassCyan = 0x38bdf8;
  const quartzSand = 0xfef9c3;

  // Гутный (выдувной) зал с высоким вытяжным шатром-колпаком над ванной печью Сименса (слева-сзади)
  const coneX = -0.17;
  const coneZ = -0.14;
  const coneW = 0.44;
  const coneD = 0.46;
  const coneFrontZ = coneZ + coneD / 2;
  const coneBackZ = coneZ - coneD / 2;
  const coneLeftX = coneX - coneW / 2;

  // Низкий корпус отжига (леры) и составной мастерской (справа-сзади)
  const annealX = 0.21;
  const annealZ = -0.16;
  const annealW = 0.32;
  const annealD = 0.38;
  const annealFrontZ = annealZ + annealD / 2;

  const items = Array.of(
    // 1. Заводская булыжно-каменная площадка стекольного завода (верх y = 0.03)
    {
      box: [0.9, 0.03, 0.9],
      color: stone,
      pos: [0, 0.015, 0],
      surface: "cobblestone",
    },

    // 2. Высокий кирпично-чугунный гутный зал со ступенчатым вытяжным шатром над печью Сименса
    {
      prefab: "industrialHall",
      props: {
        w: coneW,
        h: 0.4,
        d: coneD,
        x: coneX,
        y: 0.03,
        z: coneZ,
        plinthH: 0.055,
        baysX: 2,
        wallColor: brick,
        pilasterColor: darkBrick,
        trimColor: trim,
        ironColor: iron,
      },
    },
    // Первый ярус вытяжного шатра над ванной печью
    {
      roof: [coneW + 0.06, 0.18, coneD + 0.05],
      color: slate,
      pos: [coneX, 0.446, coneZ],
      surface: "slate_roof",
    },
    // Второй ярус вытяжного колпака с аэрационной щелью для выхода жара
    {
      box: [0.24, 0.1, 0.28],
      color: iron,
      pos: [coneX, 0.65, coneZ],
    },
    {
      roof: [0.28, 0.12, 0.32],
      color: slate,
      pos: [coneX, 0.7, coneZ],
      surface: "slate_roof",
    },

    // Ванная стекловаренная печь Сименса с железными стяжками и окнами набора стекломассы (на фасаде гутного зала)
    {
      box: [0.34, 0.22, 0.036],
      color: darkBrick,
      pos: [coneX, 0.2, coneFrontZ + 0.008],
      surface: "red_brick",
    },
    // Вертикальные железные рельсы-стяжки свода печи Сименса
    ...Array.of(coneX - 0.15, coneX - 0.05, coneX + 0.05, coneX + 0.15).map(
      (sx) => ({
        box: [0.014, 0.24, 0.044],
        color: iron,
        pos: [sx, 0.205, coneFrontZ + 0.01],
      }),
    ),
    // Три раскалённых рабочих окна выработки стекломассы
    ...Array.of(coneX - 0.1, coneX, coneX + 0.1).map((wx) => ({
      box: [0.056, 0.075, 0.04],
      color: fireOrange,
      emissive: fireGold,
      pos: [wx, 0.21, coneFrontZ + 0.012],
    })),

    // Высокие окна гутного зала на заднем и левом фасадах
    ...Array.of(coneX - 0.1, coneX + 0.1).map((wx) => ({
      prefab: "industrialWindow",
      props: {
        x: wx,
        y: 0.27,
        z: coneBackZ - 0.004,
        w: 0.11,
        h: 0.18,
        rotY: Math.PI,
        cols: 3,
        rows: 3,
      },
    })),
    ...Array.of(coneZ - 0.1, coneZ + 0.1).map((wz) => ({
      prefab: "industrialWindow",
      props: {
        x: coneLeftX - 0.004,
        y: 0.27,
        z: wz,
        w: 0.11,
        h: 0.18,
        rotY: -Math.PI / 2,
        cols: 3,
        rows: 3,
      },
    })),

    // 3. Низкий кирпичный корпус печей отжига (леров) и составной мастерской (справа-сзади)
    {
      box: [annealW, 0.28, annealD],
      color: brick,
      pos: [annealX, 0.17, annealZ],
      surface: "red_brick",
    },
    {
      box: [annealW + 0.02, 0.018, annealD + 0.02],
      color: trim,
      pos: [annealX, 0.318, annealZ],
    },
    {
      roof: [annealW + 0.04, 0.12, annealD + 0.03],
      color: slate,
      pos: [annealX, 0.328, annealZ],
      surface: "slate_roof",
    },
    {
      prefab: "industrialWindow",
      props: {
        x: annealX,
        y: 0.2,
        z: annealFrontZ + 0.004,
        w: 0.14,
        h: 0.14,
        cols: 3,
        rows: 3,
      },
    },

    // 4. Высокая кирпичная дымовая труба регенеративной печи Сименса (в дальнем правом углу)
    {
      prefab: "industrialChimney",
      props: {
        x: 0.35,
        baseY: 0.03,
        z: -0.34,
        pedestalW: 0.13,
        pedestalH: 0.24,
        shaftH: 0.7,
        rBottom: 0.054,
        rTop: 0.038,
        brickColor: brick,
        darkBrick,
        trimColor: trim,
        ironColor: iron,
      },
    },

    // 5. Угольный бункер для газогенератора и ларь с белым кварцевым песком (слева спереди)
    {
      prefab: "coalBunker",
      props: {
        x: -0.31,
        baseY: 0.03,
        z: 0.28,
        w: 0.2,
        d: 0.18,
        wallColor: steel,
        coalColor: 0x18181b,
        glossColor: 0x27272a,
      },
    },
    {
      box: [0.16, 0.085, 0.18],
      color: timber,
      pos: [-0.11, 0.072, 0.28],
      surface: "wood",
    },
    {
      box: [0.13, 0.035, 0.15],
      color: quartzSand,
      pos: [-0.11, 0.12, 0.28],
    },

    // 6. Стол резки холявного стекла и обрешётка с готовыми листами стекла (справа спереди)
    {
      box: [0.22, 0.095, 0.18],
      color: darkWood,
      pos: [0.1, 0.078, 0.28],
      surface: "wood",
    },
    {
      box: [0.18, 0.012, 0.14],
      color: glass,
      emissive: glassCyan,
      pos: [0.1, 0.132, 0.28],
    },

    // Деревянный транспортный ящик-обрешётка с листами оконного стекла и выдувными цилиндрами (справа спереди)
    {
      box: [0.18, 0.02, 0.2],
      color: darkWood,
      pos: [0.32, 0.04, 0.28],
    },
    ...Array.of(0.26, 0.3, 0.34, 0.38).map((gx) => ({
      box: [0.012, 0.16, 0.17],
      color: glass,
      emissive: glassCyan,
      pos: [gx, 0.13, 0.28],
    })),
    ...Array.of(0.24, 0.4).map((fx) => ({
      box: [0.014, 0.17, 0.18],
      color: timber,
      pos: [fx, 0.13, 0.28],
    })),
  );

  return buildBlueprintGroup(items);
}
