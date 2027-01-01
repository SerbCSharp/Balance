import * as THREE from "three";
import { box, cyl } from "../meshPrimitives.js";
import { buildBlueprintGroup } from "../builders/blueprintBuilder.js";

export function buildCokingPlant(g) {
  const brick = 0x991b1b;
  const darkBrick = 0x7f1d1d;
  const stone = 0x475569;
  const trim = 0xcbd5e1;
  const iron = 0x1e293b;
  const steel = 0x334155;
  const slate = 0x475569;
  const brass = 0xd97706;
  const fireOrange = 0xf97316;
  const fireGold = 0xfef08a;
  const coalBlack = 0x18181b;
  const cokeSilver = 0x71717a;
  const cokeLight = 0x94a3b8;

  const batX = -0.02;
  const batZ = -0.14;
  const batW = 0.56;
  const batD = 0.36;
  const batFrontZ = batZ + batD / 2;
  const batBackZ = batZ - batD / 2;

  const towerX = -0.34;
  const towerZ = -0.16;

  // 5 узких камер коксования
  const chamberXs = Array.of(-0.22, -0.12, -0.02, 0.08, 0.18);

  const items = Array.of(
    // 1. Шлако-гранитная площадка коксохимического завода (верх y = 0.03)
    {
      box: [0.9, 0.03, 0.9],
      color: stone,
      pos: [0, 0.015, 0],
      surface: "stone",
    },

    // 2. Угольная башня (бункер-дозатор угля) слева-сзади
    {
      box: [0.22, 0.56, 0.34],
      color: darkBrick,
      pos: [towerX, 0.31, towerZ],
      surface: "red_brick",
    },
    {
      box: [0.24, 0.022, 0.36],
      color: trim,
      pos: [towerX, 0.6, towerZ],
    },
    {
      roof: [0.26, 0.11, 0.38],
      color: slate,
      pos: [towerX, 0.611, towerZ],
      surface: "slate_roof",
    },
    // Угольный затвор-воронка под башней и окно лестничной клетки
    {
      box: [0.14, 0.08, 0.14],
      color: steel,
      pos: [towerX, 0.14, towerZ + 0.12],
      surface: "riveted_iron",
    },
    {
      prefab: "industrialWindow",
      props: {
        x: towerX,
        y: 0.42,
        z: towerZ + 0.172,
        w: 0.09,
        h: 0.16,
        cols: 2,
        rows: 3,
      },
    },
    {
      prefab: "industrialWindow",
      props: {
        x: towerX,
        y: 0.42,
        z: towerZ - 0.172,
        w: 0.09,
        h: 0.16,
        rotY: Math.PI,
        cols: 2,
        rows: 3,
      },
    },

    // 3. Массивная кирпичная коксовая батарея на гранитном фундаменте
    {
      box: [batW + 0.04, 0.065, batD + 0.04],
      color: stone,
      pos: [batX, 0.062, batZ],
      surface: "stone",
    },
    {
      box: [batW + 0.05, 0.016, batD + 0.05],
      color: trim,
      pos: [batX, 0.102, batZ],
    },
    {
      box: [batW, 0.34, batD],
      color: brick,
      pos: [batX, 0.28, batZ],
      surface: "red_brick",
    },
    // Верхняя огнеупорная площадка свода батареи с рельсами загрузочного вагона
    {
      box: [batW + 0.04, 0.026, batD + 0.04],
      color: trim,
      pos: [batX, 0.463, batZ],
    },

    // Мощные вертикальные чугунные анкерные стойки (стяжки кладки) между камерами
    ...Array.of(-0.27, -0.17, -0.07, 0.03, 0.13, 0.23).flatMap((ax) =>
      Array.of(
        {
          box: [0.022, 0.38, batD + 0.046],
          color: iron,
          pos: [ax, 0.285, batZ],
        },
        {
          box: [0.032, 0.016, batD + 0.054],
          color: brass,
          pos: [ax, 0.465, batZ],
        },
      ),
    ),

    // 5 узких камер коксования: чугунные двери с жаром кокса спереди, люки и газоотводящие стояки сверху
    ...chamberXs.flatMap((cx) =>
      Array.of(
        // Передняя чугунная дверь камеры с запорным ригелем и огненной щелью
        {
          box: [0.068, 0.25, 0.024],
          color: iron,
          pos: [cx, 0.26, batFrontZ + 0.006],
        },
        {
          box: [0.044, 0.19, 0.028],
          color: fireOrange,
          emissive: fireGold,
          pos: [cx, 0.26, batFrontZ + 0.008],
        },
        {
          box: [0.074, 0.012, 0.032],
          color: steel,
          pos: [cx, 0.31, batFrontZ + 0.01],
        },
        {
          box: [0.074, 0.012, 0.032],
          color: steel,
          pos: [cx, 0.21, batFrontZ + 0.01],
        },
        // Задняя дверь коксовыталкивателя
        {
          box: [0.068, 0.25, 0.024],
          color: iron,
          pos: [cx, 0.26, batBackZ - 0.006],
        },
        // Загрузочный люк на своде батареи
        {
          cyl: [0.024, 0.028, 0.022, 10],
          color: iron,
          pos: [cx, 0.486, batZ + 0.03],
        },
        // Вертикальный стояк отвода коксового газа на заднем краю свода
        {
          cyl: [0.016, 0.02, 0.14, 10],
          color: steel,
          pos: [cx, 0.545, batBackZ + 0.04],
        },
      ),
    ),

    // Магистральный газосборный коллектор (барил) вдоль всей батареи сзади
    {
      cyl: [0.032, 0.032, batW + 0.04, 14],
      color: steel,
      pos: [batX, 0.61, batBackZ + 0.04],
      rot: [0, 0, Math.PI / 2],
    },
    ...Array.of(-0.24, 0.0, 0.2).map((fx) => ({
      cyl: [0.038, 0.038, 0.014, 14],
      color: brass,
      pos: [fx, 0.61, batBackZ + 0.04],
      rot: [0, 0, Math.PI / 2],
    })),

    // 4. Загрузочный вагон (углезагрузочная тележка) на рельсах наверху батареи
    ...Array.of(batZ - 0.04, batZ + 0.1).map((rz) => ({
      box: [batW, 0.01, 0.012],
      color: iron,
      pos: [batX, 0.48, rz],
    })),
    {
      box: [0.14, 0.05, 0.16],
      color: iron,
      pos: [-0.14, 0.51, batZ + 0.03],
    },
    {
      cyl: [0.052, 0.032, 0.08, 12],
      color: steel,
      pos: [-0.14, 0.57, batZ + 0.03],
    },
    {
      cyl: [0.045, 0.045, 0.015, 12],
      color: coalBlack,
      pos: [-0.14, 0.612, batZ + 0.03],
    },

    // 5. Высокая кирпичная тяговая труба коксовой батареи (справа-сзади)
    {
      prefab: "industrialChimney",
      props: {
        x: 0.35,
        baseY: 0.03,
        z: -0.22,
        pedestalW: 0.16,
        pedestalH: 0.28,
        shaftH: 0.66,
        rBottom: 0.06,
        rTop: 0.044,
        brickColor: brick,
        darkBrick,
        trimColor: trim,
        ironColor: iron,
      },
    },

    // 6. Рельсовый путь тушильного вагона и коксовая рампа с серебристым коксом (спереди)
    {
      prefab: "narrowGaugeTrack",
      props: {
        x: -0.14,
        baseY: 0.03,
        zStart: 0.16,
        zEnd: 0.38,
        gauge: 0.56,
      },
    },

    // Решётчатый коксотушильный вагон с раскалённым коксовым пирогом (слева спереди)
    {
      box: [0.22, 0.035, 0.16],
      color: iron,
      pos: [-0.24, 0.085, 0.27],
    },
    {
      box: [0.2, 0.075, 0.14],
      color: steel,
      pos: [-0.24, 0.135, 0.27],
      surface: "riveted_iron",
    },
    {
      box: [0.17, 0.042, 0.11],
      color: fireOrange,
      emissive: fireGold,
      pos: [-0.24, 0.185, 0.27],
    },
    ...Array.of(-0.31, -0.17).flatMap((wx) =>
      Array.of(0.21, 0.33).map((wz) => ({
        cyl: [0.026, 0.026, 0.016, 10],
        color: iron,
        pos: [wx, 0.065, wz],
        rot: [0, 0, Math.PI / 2],
      })),
    ),

    // Наклонная коксовая рампа со штабелем готового серебристого металлургического кокса (справа спереди)
    {
      box: [0.34, 0.065, 0.22],
      color: stone,
      pos: [0.22, 0.062, 0.27],
      surface: "stone",
    },
    {
      box: [0.28, 0.075, 0.17],
      color: cokeSilver,
      pos: [0.22, 0.125, 0.27],
    },
    {
      box: [0.19, 0.055, 0.12],
      color: cokeLight,
      pos: [0.22, 0.18, 0.27],
    },
  );

  buildBlueprintGroup(items, g);

  g.userData.chimneys = Array.of({ x: 0.35, y: 1.04, z: -0.22, color: "dark" });
  g.userData.sparks = Array.of({
    x: -0.24,
    y: 0.21,
    z: 0.27,
    spread: 0.05,
    height: 0.22,
  });
  return 1.08;
}
