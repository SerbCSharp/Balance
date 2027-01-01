import * as THREE from "three";
import { box, cyl, cone } from "../../meshPrimitives.js";
import { buildBlueprintGroup } from "../../builders/blueprintBuilder.js";

export function buildIndustrialFoundry() {
  const brick = 0x991b1b;
  const darkBrick = 0x7f1d1d;
  const stone = 0x475569;
  const trim = 0xcbd5e1;
  const slate = 0x475569;
  const iron = 0x2d3748;
  const steel = 0x475569;
  const brass = 0xd97706;
  const darkWood = 0x451a03;
  const fireOrange = 0xf97316;
  const fireGold = 0xfef08a;
  const castIron = 0x52525b;

  // Высокий центральный разливочный пролёт (x = -0.02, z = -0.15)
  const mainX = -0.02;
  const mainZ = -0.15;
  const mainW = 0.38;
  const mainD = 0.46;
  const mainFrontZ = mainZ + mainD / 2;
  const mainBackZ = mainZ - mainD / 2;

  // Низкое боковое формовочно-модельное крыло слева (x = -0.31, z = -0.15)
  const wingX = -0.31;
  const wingW = 0.2;
  const wingD = 0.44;
  const wingLeftX = wingX - wingW / 2;

  // Вагранка (шахтная чугуноплавильная печь) справа-сзади (x = 0.28, z = -0.18)
  const cupX = 0.28;
  const cupZ = -0.18;

  const items = Array.of(
    // 1. Заводская булыжно-земляная площадка литейного двора (верх y = 0.03)
    {
      box: [0.9, 0.03, 0.9],
      color: stone,
      pos: [0, 0.015, 0],
      surface: "cobblestone",
    },

    // 2. Высокий центральный разливочный пролёт (базиликальный силуэт)
    {
      prefab: "industrialHall",
      props: {
        w: mainW,
        h: 0.54,
        d: mainD,
        x: mainX,
        y: 0.03,
        z: mainZ,
        plinthH: 0.055,
        baysX: 2,
        wallColor: brick,
        pilasterColor: darkBrick,
        trimColor: trim,
        ironColor: iron,
      },
    },
    {
      prefab: "clerestoryRoof",
      props: {
        w: mainW + 0.06,
        h: 0.2,
        d: mainD + 0.05,
        x: mainX,
        y: 0.586,
        z: mainZ,
        roofColor: slate,
        monitorColor: iron,
      },
    },

    // Широкие чугунные ворота разливочного зала спереди и высокие окна сзади
    {
      box: [0.22, 0.28, 0.026],
      color: iron,
      pos: [mainX, 0.23, mainFrontZ + 0.004],
      surface: "riveted_iron",
    },
    {
      box: [0.012, 0.282, 0.03],
      color: brass,
      pos: [mainX, 0.23, mainFrontZ + 0.006],
    },
    {
      box: [0.25, 0.022, 0.034],
      color: trim,
      pos: [mainX, 0.38, mainFrontZ + 0.006],
    },
    {
      prefab: "industrialWindow",
      props: {
        x: mainX,
        y: 0.46,
        z: mainFrontZ + 0.004,
        w: 0.16,
        h: 0.09,
        cols: 4,
        rows: 2,
      },
    },
    ...Array.of(mainX - 0.09, mainX + 0.09).map((wx) => ({
      prefab: "industrialWindow",
      props: {
        x: wx,
        y: 0.34,
        z: mainBackZ - 0.004,
        w: 0.11,
        h: 0.22,
        rotY: Math.PI,
        cols: 3,
        rows: 4,
      },
    })),

    // 3. Низкое боковое крыло формовочной мастерской слева под односкатной фальцевой кровлей
    {
      box: [wingW, 0.3, wingD],
      color: brick,
      pos: [wingX, 0.18, mainZ],
      surface: "red_brick",
    },
    {
      box: [wingW + 0.02, 0.018, wingD + 0.02],
      color: trim,
      pos: [wingX, 0.338, mainZ],
    },
    {
      box: [wingW + 0.04, 0.024, wingD + 0.03],
      color: slate,
      pos: [wingX - 0.008, 0.365, mainZ],
      rot: [0, 0, 0.22],
      surface: "slate_roof",
    },
    {
      prefab: "industrialWindow",
      props: {
        x: wingX,
        y: 0.2,
        z: mainZ + wingD / 2 + 0.004,
        w: 0.11,
        h: 0.16,
        cols: 3,
        rows: 3,
      },
    },
    ...Array.of(mainZ - 0.1, mainZ + 0.1).map((wz) => ({
      prefab: "industrialWindow",
      props: {
        x: wingLeftX - 0.004,
        y: 0.2,
        z: wz,
        w: 0.115,
        h: 0.16,
        rotY: -Math.PI / 2,
        cols: 3,
        rows: 3,
      },
    })),

    // 4. Клёпаная вагранка (шахтная чугуноплавильная печь) на 4 колоннах с колошниковой площадкой (справа-сзади)
    {
      box: [0.24, 0.05, 0.24],
      color: trim,
      pos: [cupX, 0.055, cupZ],
    },
    ...Array.of(cupX - 0.08, cupX + 0.08).flatMap((cx) =>
      Array.of(cupZ - 0.08, cupZ + 0.08).map((cz) => ({
        box: [0.022, 0.22, 0.022],
        color: iron,
        pos: [cx, 0.18, cz],
      })),
    ),
    // Нижний горн вагранки с пылающим летком и жёлобом жидкого чугуна
    {
      cyl: [0.095, 0.1, 0.2, 16],
      color: iron,
      pos: [cupX, 0.34, cupZ],
    },
    {
      box: [0.075, 0.075, 0.024],
      color: fireOrange,
      emissive: fireGold,
      pos: [cupX, 0.29, cupZ + 0.092],
    },
    // Колошниковая площадка загрузки шихты и переходной мостик из шихтового корпуса
    {
      box: [0.24, 0.022, 0.24],
      color: steel,
      pos: [cupX, 0.56, cupZ],
    },
    {
      box: [0.18, 0.022, 0.14],
      color: steel,
      pos: [0.16, 0.56, cupZ],
    },
    // Верхняя шахта и искрогасительный зонт-колпак вагранки
    {
      cyl: [0.082, 0.095, 0.52, 16],
      color: steel,
      pos: [cupX, 0.7, cupZ],
    },
    {
      cyl: [0.115, 0.082, 0.09, 16],
      color: iron,
      pos: [cupX, 1.0, cupZ],
    },
    {
      cone: [0.13, 0.075, 16],
      color: slate,
      pos: [cupX, 1.1, cupZ],
    },
    // Латунный воздухопровод фурменного пояса вагранки
    {
      cyl: [0.022, 0.022, 0.14, 10],
      color: brass,
      pos: [0.19, 0.32, cupZ],
      rot: [0, 0, Math.PI / 2],
    },

    // 5. Узкоколейная колея выкатки и передвижной литейный ковш с расплавленным чугуном (по центру спереди)
    {
      prefab: "narrowGaugeTrack",
      props: {
        x: mainX,
        baseY: 0.03,
        zStart: 0.08,
        zEnd: 0.43,
        gauge: 0.13,
        sleeperStep: 0.055,
      },
    },
    {
      box: [0.16, 0.028, 0.18],
      color: iron,
      pos: [mainX, 0.072, 0.25],
    },
    {
      cyl: [0.076, 0.06, 0.115, 14],
      color: steel,
      pos: [mainX, 0.142, 0.25],
    },
    {
      cyl: [0.068, 0.068, 0.014, 14],
      color: fireOrange,
      emissive: fireGold,
      pos: [mainX, 0.202, 0.25],
    },

    // 6. Поворотный настенный литейный кран и чугунные опоки на земляном полу (слева спереди)
    {
      box: [0.028, 0.32, 0.028],
      color: iron,
      pos: [-0.21, 0.19, 0.14],
    },
    {
      box: [0.18, 0.022, 0.024],
      color: brass,
      pos: [-0.27, 0.33, 0.21],
      rot: [0, 0.65, 0],
    },
    // Двухъярусные чугунные литейные опоки с ушками для заливки металла
    ...Array.of(Array.of(-0.31, 0.24), Array.of(-0.2, 0.34)).flatMap(
      ([ox, oz]) =>
        Array.of(
          {
            box: [0.12, 0.05, 0.1],
            color: iron,
            pos: [ox, 0.055, oz],
          },
          {
            box: [0.12, 0.045, 0.1],
            color: steel,
            pos: [ox, 0.104, oz],
          },
          {
            box: [0.045, 0.012, 0.045],
            color: fireOrange,
            emissive: fireGold,
            pos: [ox, 0.13, oz],
          },
        ),
    ),

    // 7. Коксовый закром и штабель готовых чугунных отливок (справа спереди)
    {
      prefab: "coalBunker",
      props: {
        x: 0.28,
        baseY: 0.03,
        z: 0.14,
        w: 0.2,
        d: 0.14,
        wallColor: steel,
        coalColor: 0x18181b,
        glossColor: 0x27272a,
      },
    },
    {
      box: [0.24, 0.02, 0.16],
      color: darkWood,
      pos: [0.27, 0.04, 0.33],
    },
    // Готовые литые чугунные блоки-корпуса и цилиндры
    ...Array.of(0.21, 0.33).map((mx) => ({
      box: [0.095, 0.075, 0.085],
      color: castIron,
      pos: [mx, 0.088, 0.31],
    })),
    {
      cyl: [0.045, 0.045, 0.08, 12],
      color: castIron,
      pos: [0.27, 0.09, 0.38],
      rot: [0, 0, Math.PI / 2],
    },
  );

  return buildBlueprintGroup(items);
}
