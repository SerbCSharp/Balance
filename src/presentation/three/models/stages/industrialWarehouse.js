import * as THREE from "three";
import { box, cyl, cone, pitchedRoof } from "../../meshPrimitives.js";
import { buildBlueprintGroup } from "../../builders/blueprintBuilder.js";

export function buildIndustrialWarehouse() {
  const brick = 0x991b1b;
  const darkBrick = 0x7f1d1d;
  const stone = 0x64748b;
  const trim = 0xcbd5e1;
  const steel = 0x334155;
  const iron = 0x1e293b;
  const slate = 0x475569;
  const timber = 0x78350f;
  const darkWood = 0x451a03;
  const brass = 0xd97706;
  const sackCloth = 0xfef3c7;

  const hallX = -0.11;
  const hallZ = -0.09;
  const hallW = 0.6;
  const hallD = 0.54;
  const hallFrontZ = hallZ + hallD / 2;
  const hallBackZ = hallZ - hallD / 2;
  const hallLeftX = hallX - hallW / 2;

  const towerX = 0.31;
  const towerZ = -0.13;
  const towerW = 0.22;
  const towerD = 0.44;
  const towerFrontZ = towerZ + towerD / 2;

  const items = Array.of(
    // 1. Заводская булыжно-гранитная площадка (верх y = 0.03)
    {
      box: [0.92, 0.03, 0.92],
      color: 0x475569,
      pos: [0, 0.015, 0],
      surface: "cobblestone",
    },

    // 2. Высокая гранитная погрузочная рампа (дебаркадер) вдоль всего фасада
    {
      box: [0.86, 0.085, 0.72],
      color: stone,
      pos: [0, 0.072, -0.02],
      surface: "stone",
    },
    {
      box: [0.88, 0.02, 0.74],
      color: trim,
      pos: [0, 0.124, -0.02],
    },

    // 3. Основной трёхъярусный кирпичный корпус пакгауза с пилястрами и анкерными крестами
    {
      prefab: "industrialHall",
      props: {
        w: hallW,
        h: 0.56,
        d: hallD,
        x: hallX,
        y: 0.134,
        z: hallZ,
        plinthH: 0.045,
        baysX: 3,
        wallColor: brick,
        pilasterColor: darkBrick,
        trimColor: trim,
        ironColor: iron,
      },
    },
    // Межэтажный каменный пояс (карниз) между 2-м и 3-м ярусами
    {
      box: [hallW + 0.036, 0.018, hallD + 0.036],
      color: trim,
      pos: [hallX, 0.44, hallZ],
    },

    // 4. Двускатная фальцевая кровля + компактный зенитный световой фонарь в средней части конька (без пересечения с фронтоном)
    {
      roof: [hallW + 0.06, 0.23, hallD + 0.05],
      color: slate,
      pos: [hallX, 0.71, hallZ],
      surface: "slate_roof",
    },
    {
      box: [0.27, 0.075, 0.22],
      color: iron,
      pos: [hallX, 0.91, hallZ - 0.03],
    },
    {
      box: [0.278, 0.042, 0.19],
      color: 0xfef08a,
      emissive: 0xf59e0b,
      pos: [hallX, 0.912, hallZ - 0.03],
    },
    {
      roof: [0.31, 0.055, 0.25],
      color: slate,
      pos: [hallX, 0.948, hallZ - 0.03],
      surface: "slate_roof",
    },

    // 5. Кирпичный щипец-фронтон над центральной погрузочной шахтой и выносная чугунная кран-балка
    {
      box: [0.19, 0.16, 0.045],
      color: brick,
      pos: [hallX, 0.79, hallFrontZ + 0.012],
      surface: "red_brick",
    },
    {
      roof: [0.22, 0.085, 0.055],
      color: slate,
      pos: [hallX, 0.87, hallFrontZ + 0.012],
      surface: "slate_roof",
    },
    {
      box: [0.23, 0.016, 0.06],
      color: trim,
      pos: [hallX, 0.87, hallFrontZ + 0.014],
    },

    // Чугунная кран-балка (укосина) с роликом, цепью и подвешенным товарным ящиком
    {
      box: [0.034, 0.038, 0.24],
      color: iron,
      pos: [hallX, 0.84, hallFrontZ + 0.11],
    },
    {
      box: [0.024, 0.11, 0.024],
      color: iron,
      pos: [hallX, 0.785, hallFrontZ + 0.055],
      rot: [0.75, 0, 0],
    },
    {
      cyl: [0.022, 0.022, 0.028, 10],
      color: brass,
      pos: [hallX, 0.835, hallFrontZ + 0.21],
      rot: [0, 0, Math.PI / 2],
    },
    {
      box: [0.01, 0.19, 0.01],
      color: iron,
      pos: [hallX, 0.73, hallFrontZ + 0.21],
    },
    {
      box: [0.115, 0.095, 0.115],
      color: timber,
      pos: [hallX, 0.59, hallFrontZ + 0.21],
      surface: "wood",
    },
    {
      box: [0.122, 0.014, 0.122],
      color: iron,
      pos: [hallX, 0.59, hallFrontZ + 0.21],
    },

    // 6. Вертикальная погрузочная шахта: ворота на 1-м ярусе и двустворчатые люки на 2-м и 3-м ярусах
    {
      box: [0.16, 0.23, 0.026],
      color: darkWood,
      pos: [hallX, 0.27, hallFrontZ + 0.006],
      surface: "wood",
    },
    {
      box: [0.012, 0.232, 0.03],
      color: iron,
      pos: [hallX, 0.27, hallFrontZ + 0.008],
    },
    {
      box: [0.18, 0.02, 0.034],
      color: trim,
      pos: [hallX, 0.392, hallFrontZ + 0.006],
    },

    // Верхний разгрузочный люк 3-го яруса под кран-балкой
    {
      box: [0.135, 0.165, 0.024],
      color: darkWood,
      pos: [hallX, 0.56, hallFrontZ + 0.006],
      surface: "wood",
    },
    {
      box: [0.01, 0.168, 0.028],
      color: iron,
      pos: [hallX, 0.56, hallFrontZ + 0.008],
    },
    {
      box: [0.155, 0.018, 0.032],
      color: trim,
      pos: [hallX, 0.65, hallFrontZ + 0.006],
    },

    // 7. Складские зарешёченные окна XIX века по бокам от погрузочной шахты и на заднем фасаде
    ...Array.of(hallX - 0.195, hallX + 0.195).flatMap((wx) =>
      Array.of(
        {
          prefab: "industrialWindow",
          props: {
            x: wx,
            y: 0.3,
            z: hallFrontZ + 0.004,
            w: 0.095,
            h: 0.14,
            cols: 2,
            rows: 3,
          },
        },
        {
          prefab: "industrialWindow",
          props: {
            x: wx,
            y: 0.56,
            z: hallFrontZ + 0.004,
            w: 0.095,
            h: 0.14,
            cols: 2,
            rows: 3,
          },
        },
        {
          prefab: "industrialWindow",
          props: {
            x: wx,
            y: 0.56,
            z: hallBackZ - 0.004,
            w: 0.095,
            h: 0.14,
            rotY: Math.PI,
            cols: 2,
            rows: 3,
          },
        },
      ),
    ),

    // Задние ворота приёмки и окна на левом торце корпуса
    {
      box: [0.15, 0.21, 0.024],
      color: iron,
      pos: [hallX, 0.26, hallBackZ - 0.006],
      surface: "riveted_iron",
    },
    {
      box: [0.17, 0.02, 0.032],
      color: trim,
      pos: [hallX, 0.372, hallBackZ - 0.006],
    },
    ...Array.of(hallZ - 0.12, hallZ + 0.12).map((wz) => ({
      prefab: "industrialWindow",
      props: {
        x: hallLeftX - 0.004,
        y: 0.56,
        z: wz,
        w: 0.105,
        h: 0.14,
        rotY: -Math.PI / 2,
        cols: 2,
        rows: 3,
      },
    })),

    // 8. Наклонный клёпаный козырёк дебаркадера на чугунных кронштейнах
    {
      box: [0.58, 0.02, 0.15],
      color: slate,
      pos: [hallX, 0.425, hallFrontZ + 0.075],
      rot: [0.16, 0, 0],
      surface: "riveted_iron",
    },
    ...Array.of(hallX - 0.24, hallX - 0.1, hallX + 0.1, hallX + 0.24).map(
      (bx) => ({
        box: [0.016, 0.07, 0.016],
        color: iron,
        pos: [bx, 0.388, hallFrontZ + 0.045],
        rot: [0.75, 0, 0],
      }),
    ),

    // 9. Кирпичная часовая башня справа с рустом, циферблатом со стрелками и сланцевым шатром
    {
      box: [towerW, 0.62, towerD],
      color: darkBrick,
      pos: [towerX, 0.444, towerZ],
      surface: "red_brick",
    },
    {
      box: [towerW + 0.028, 0.022, towerD + 0.028],
      color: trim,
      pos: [towerX, 0.44, towerZ],
    },
    {
      box: [towerW + 0.036, 0.026, towerD + 0.036],
      color: trim,
      pos: [towerX, 0.765, towerZ],
    },
    // Башенные часы в латунной оправе со стрелками
    {
      cyl: [0.06, 0.06, 0.018, 16],
      color: brass,
      pos: [towerX, 0.63, towerFrontZ + 0.008],
      rot: [Math.PI / 2, 0, 0],
    },
    {
      cyl: [0.048, 0.048, 0.022, 16],
      color: 0xfef08a,
      pos: [towerX, 0.63, towerFrontZ + 0.01],
      rot: [Math.PI / 2, 0, 0],
    },
    {
      box: [0.006, 0.034, 0.006],
      color: iron,
      pos: [towerX, 0.644, towerFrontZ + 0.022],
    },
    {
      box: [0.028, 0.006, 0.006],
      color: iron,
      pos: [towerX + 0.012, 0.63, towerFrontZ + 0.022],
    },
    {
      prefab: "industrialWindow",
      props: {
        x: towerX,
        y: 0.3,
        z: towerFrontZ + 0.004,
        w: 0.095,
        h: 0.14,
        cols: 2,
        rows: 3,
      },
    },
    // Шатер башни и латунный шпиль
    {
      cone: [0.165, 0.22, 4],
      color: slate,
      pos: [towerX, 0.885, towerZ],
      rot: [0, Math.PI / 4, 0],
    },
    {
      cyl: [0.008, 0.012, 0.08, 8],
      color: brass,
      pos: [towerX, 1.02, towerZ],
    },

    // 10. Узкоколейный рельсовый путь вдоль рампы и складские товары XIX века
    {
      prefab: "narrowGaugeTrack",
      props: {
        x: 0,
        baseY: 0.03,
        zStart: 0.38,
        zEnd: 0.42,
        gauge: 0.78,
      },
    },
    {
      box: [0.125, 0.11, 0.125],
      color: timber,
      pos: [-0.32, 0.189, 0.27],
      surface: "wood",
    },
    {
      box: [0.132, 0.014, 0.132],
      color: iron,
      pos: [-0.32, 0.189, 0.27],
    },
    {
      box: [0.105, 0.095, 0.105],
      color: 0x92400e,
      pos: [-0.32, 0.291, 0.27],
      surface: "wood",
    },
    {
      prefab: "grainSack",
      props: {
        x: 0.08,
        baseY: 0.134,
        z: 0.27,
        radiusTop: 0.038,
        radiusBot: 0.044,
        height: 0.095,
        clothColor: sackCloth,
        tieColor: darkWood,
      },
    },
    {
      prefab: "barrel",
      props: {
        x: 0.22,
        baseY: 0.134,
        z: 0.26,
        radius: 0.042,
        height: 0.12,
        woodColor: timber,
        hoopColor: iron,
      },
    },
    {
      prefab: "barrel",
      props: {
        x: 0.33,
        baseY: 0.134,
        z: 0.26,
        radius: 0.042,
        height: 0.12,
        woodColor: darkWood,
        hoopColor: iron,
      },
    },
  );

  const m = buildBlueprintGroup(items);

  // Аккуратный чугунно-латунный турбодефлектор на коньке за световым фонарём (x = hallX, z = hallZ - 0.20)
  const ventX = hallX;
  const ventZ = hallZ - 0.2;
  m.add(cyl(0.032, 0.04, 0.075, 12, iron, ventX, 0.96, ventZ));
  m.add(cyl(0.044, 0.044, 0.012, 12, trim, ventX, 0.998, ventZ));
  const indRotor = new THREE.Group();
  indRotor.position.set(ventX, 1.022, ventZ);
  indRotor.add(cyl(0.022, 0.028, 0.03, 12, brass, 0, 0, 0));
  indRotor.add(box(0.095, 0.008, 0.014, trim, 0, 0.004, 0));
  indRotor.add(box(0.014, 0.008, 0.095, trim, 0, 0.004, 0));
  indRotor.add(cone(0.046, 0.028, 12, steel, 0, 0.024, 0));
  m.add(indRotor);
  return { group: m, rotor: indRotor };
}
