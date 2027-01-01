import * as THREE from "three";
import { box, cyl, romanArch } from "../../meshPrimitives.js";
import { buildBlueprintGroup } from "../../builders/blueprintBuilder.js";

export function buildForgeShop() {
  const brick = 0x991b1b;
  const darkBrick = 0x7f1d1d;
  const stone = 0x475569;
  const trim = 0xcbd5e1;
  const slate = 0x475569;
  const iron = 0x2d3748;
  const steel = 0x475569;
  const brass = 0xd97706;
  const copper = 0xb45309;
  const darkWood = 0x451a03;
  const oakWood = 0x78350f;
  const fireOrange = 0xf97316;
  const fireGold = 0xfef08a;

  // Главный широкий кузнечный павильон с 3 открытыми арками по фасаду (x = 0.04, z = -0.15)
  const hallX = 0.04;
  const hallZ = -0.15;
  const hallW = 0.72;
  const hallD = 0.42;
  const frontZ = hallZ + hallD / 2;
  const backZ = hallZ - hallD / 2;

  // Центры трёх арочных пролётов кузницы
  const archXs = Array.of(-0.19, 0.04, 0.27);
  const pierXs = Array.of(-0.305, -0.075, 0.155, 0.385);

  const items = Array.of(
    // 1. Заводской булыжно-шлаковый кузнечный двор (верх y = 0.03)
    {
      box: [0.9, 0.03, 0.9],
      color: stone,
      pos: [0, 0.015, 0],
      surface: "cobblestone",
    },

    // 2. Гранитный фундамент-стилобат кузнечного павильона
    {
      box: [hallW + 0.04, 0.05, hallD + 0.04],
      color: stone,
      pos: [hallX, 0.055, hallZ],
      surface: "stone",
    },
    {
      box: [hallW + 0.05, 0.016, hallD + 0.05],
      color: trim,
      pos: [hallX, 0.088, hallZ],
    },

    // Задняя и боковые кирпичные стены кузницы с контрфорсами (передний фасад открыт аркадой!)
    {
      box: [hallW, 0.36, 0.045],
      color: brick,
      pos: [hallX, 0.276, backZ + 0.022],
      surface: "red_brick",
    },
    ...Array.of(hallX - hallW / 2 + 0.022, hallX + hallW / 2 - 0.022).map(
      (sx) => ({
        box: [0.045, 0.36, hallD],
        color: brick,
        pos: [sx, 0.276, hallZ],
        surface: "red_brick",
      }),
    ),
    // Кирпичные пилоны (устои) трёх арочных проёмов на переднем фасаде
    ...pierXs.flatMap((px) =>
      Array.of(
        {
          box: [0.052, 0.26, 0.055],
          color: darkBrick,
          pos: [px, 0.226, frontZ - 0.022],
          surface: "red_brick",
        },
        {
          box: [0.062, 0.02, 0.064],
          color: trim,
          pos: [px, 0.358, frontZ - 0.022],
        },
      ),
    ),
    // Верхняя кирпичная перемычка над аркадой и венчающий карниз
    {
      box: [hallW, 0.1, 0.048],
      color: brick,
      pos: [hallX, 0.406, frontZ - 0.022],
      surface: "red_brick",
    },
    {
      box: [hallW + 0.05, 0.024, hallD + 0.05],
      color: trim,
      pos: [hallX, 0.468, hallZ],
    },

    // Высокие арочно-переплётные окна в задней стене цеха (для сквозного проветривания)
    ...archXs.map((wx) => ({
      prefab: "industrialWindow",
      props: {
        x: wx,
        y: 0.29,
        z: backZ - 0.004,
        w: 0.135,
        h: 0.19,
        rotY: Math.PI,
        cols: 3,
        rows: 3,
      },
    })),

    // 3. Двускатная фальцевая кровля и узкий вытяжной жалюзийный колпак над горнами (без «домика»)
    {
      roof: [hallW + 0.07, 0.2, hallD + 0.06],
      color: slate,
      pos: [hallX, 0.48, hallZ],
      surface: "slate_roof",
    },
    {
      box: [hallW * 0.76, 0.045, 0.1],
      color: iron,
      pos: [hallX, 0.68, hallZ],
    },
    {
      roof: [hallW * 0.82, 0.04, 0.13],
      color: slate,
      pos: [hallX, 0.702, hallZ],
      surface: "slate_roof",
    },

    // 4. Внутри 1-й и 2-й арок: кирпичные кузнечные горны с пылающим углём и медными вытяжными зонтами
    ...Array.of(-0.19, 0.04).flatMap((fx) =>
      Array.of(
        {
          box: [0.16, 0.13, 0.16],
          color: darkBrick,
          pos: [fx, 0.16, hallZ - 0.04],
          surface: "red_brick",
        },
        {
          box: [0.12, 0.055, 0.09],
          color: fireOrange,
          emissive: fireGold,
          pos: [fx, 0.23, hallZ - 0.02],
        },
        // Медный пирамидальный вытяжной зонт над горном
        {
          roof: [0.17, 0.09, 0.17],
          color: copper,
          pos: [fx, 0.33, hallZ - 0.04],
        },
      ),
    ),
    // Двурогая наковальня на дубовой колоде в центральной арке
    {
      cyl: [0.042, 0.048, 0.08, 10],
      color: oakWood,
      pos: [0.04, 0.136, hallZ + 0.09],
    },
    {
      box: [0.095, 0.036, 0.042],
      color: iron,
      pos: [0.04, 0.19, hallZ + 0.09],
    },

    // 5. Внутри 3-й (правой) арки: двухстоечный паровой молот Несмита на чугунном шаботе!
    {
      box: [0.095, 0.065, 0.08],
      color: iron,
      pos: [0.27, 0.128, hallZ + 0.03],
    },
    {
      box: [0.075, 0.018, 0.034],
      color: fireOrange,
      emissive: fireGold,
      pos: [0.27, 0.168, hallZ + 0.03],
    },
    ...Array.of(0.215, 0.325).map((sx) => ({
      box: [0.026, 0.24, 0.045],
      color: steel,
      pos: [sx, 0.216, hallZ + 0.03],
    })),
    {
      box: [0.06, 0.055, 0.05],
      color: iron,
      pos: [0.27, 0.24, hallZ + 0.03],
    },
    {
      cyl: [0.036, 0.036, 0.1, 12],
      color: brass,
      pos: [0.27, 0.37, hallZ + 0.03],
    },

    // 6. Клёпаный паровой котёл у левого торца кузницы и высокая кирпичная дымовая труба
    {
      prefab: "steamBoiler",
      props: {
        x: -0.37,
        baseY: 0.03,
        z: 0.08,
        length: 0.2,
        radius: 0.066,
        brickColor: brick,
        ironColor: iron,
        brassColor: brass,
      },
    },
    {
      prefab: "industrialChimney",
      props: {
        x: -0.36,
        baseY: 0.03,
        z: -0.34,
        pedestalW: 0.13,
        pedestalH: 0.24,
        shaftH: 0.72,
        rBottom: 0.052,
        rTop: 0.038,
        brickColor: brick,
        darkBrick,
        trimColor: trim,
        ironColor: iron,
      },
    },

    // 7. Открытый кузнечный двор спереди: закалочная ванна, коксовый закром и пирамида готовых инструментов
    {
      box: [0.18, 0.095, 0.14],
      color: oakWood,
      pos: [-0.28, 0.078, 0.31],
      surface: "wood",
    },
    {
      box: [0.14, 0.015, 0.1],
      color: 0x0284c7,
      pos: [-0.28, 0.128, 0.31],
    },
    {
      prefab: "coalBunker",
      props: {
        x: -0.07,
        baseY: 0.03,
        z: 0.31,
        w: 0.19,
        d: 0.15,
        wallColor: steel,
        coalColor: 0x18181b,
        glossColor: 0x27272a,
      },
    },

    // Стойка с готовыми коваными инструментами (справа спереди)
    {
      box: [0.19, 0.02, 0.12],
      color: darkWood,
      pos: [0.31, 0.04, 0.32],
    },
    ...Array.of(0.24, 0.38).map((px) => ({
      box: [0.018, 0.2, 0.018],
      color: darkWood,
      pos: [px, 0.14, 0.32],
    })),
    {
      box: [0.19, 0.016, 0.016],
      color: darkWood,
      pos: [0.31, 0.23, 0.32],
    },
    {
      box: [0.034, 0.078, 0.01],
      color: trim,
      pos: [0.28, 0.18, 0.32],
    },
    {
      box: [0.028, 0.07, 0.01],
      color: brass,
      pos: [0.34, 0.185, 0.32],
    },
  );

  const m = buildBlueprintGroup(items);

  // Три полуциркульные кирпично-каменные арки на переднем фасаде кузнечного павильона
  for (const ax of archXs) {
    m.add(
      romanArch(0.088, 0.026, 0.052, brick, ax, 0.265, frontZ - 0.022, trim),
    );
  }

  // Живая анимация: точильно-шлифовальный станок с трансмиссионным маховиком (в центре спереди, ось X)
  const grindX = 0.12;
  const grindZ = 0.31;
  m.add(box(0.14, 0.13, 0.12, iron, grindX, 0.095, grindZ));
  m.add(box(0.16, 0.018, 0.14, steel, grindX, 0.165, grindZ));

  const indRotor = new THREE.Group();
  indRotor.position.set(grindX, 0.22, grindZ);

  const stoneDisc = cyl(0.065, 0.065, 0.024, 16, trim, -0.02, 0, 0);
  stoneDisc.rotation.z = Math.PI / 2;
  indRotor.add(stoneDisc);

  const flyRim = cyl(0.088, 0.088, 0.018, 16, iron, 0.085, 0, 0);
  flyRim.rotation.z = Math.PI / 2;
  indRotor.add(flyRim);
  indRotor.add(box(0.014, 0.155, 0.014, brass, 0.085, 0, 0));
  indRotor.add(box(0.014, 0.014, 0.155, brass, 0.085, 0, 0));

  const axle = cyl(0.012, 0.012, 0.16, 8, steel, 0.03, 0, 0);
  axle.rotation.z = Math.PI / 2;
  indRotor.add(axle);

  m.add(indRotor);

  return { group: m, rotor: indRotor };
}
