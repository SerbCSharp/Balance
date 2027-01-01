import * as THREE from "three";
import { box, cyl } from "../../meshPrimitives.js";
import { buildBlueprintGroup } from "../../builders/blueprintBuilder.js";

export function buildSteamQuarry() {
  const brick = 0x991b1b;
  const darkBrick = 0x7f1d1d;
  const rockDark = 0x334155;
  const rockMid = 0x475569;
  const rockLight = 0x64748b;
  const trim = 0xcbd5e1;
  const slate = 0x475569;
  const iron = 0x1e293b;
  const steel = 0x334155;
  const brass = 0xd97706;
  const darkWood = 0x451a03;
  const oakWood = 0x78350f;
  const fireOrange = 0xf97316;
  const fireGold = 0xfef08a;

  const craneX = 0.08;
  const craneZ = -0.02;
  const loadX = craneX - 0.17;
  const loadZ = craneZ + 0.14;

  const crushX = -0.25;
  const crushZ = 0.25;

  const items = Array.of(
    // 1. Щебёночно-каменная площадка парового карьера (верх y = 0.03)
    {
      box: [0.9, 0.03, 0.9],
      color: rockMid,
      pos: [0, 0.015, 0],
      surface: "soil",
    },

    // 2. Ступенчатый гранитный скальный массив со следами буровзрывной добычи (сзади)
    {
      box: [0.86, 0.44, 0.24],
      color: rockMid,
      pos: [0, 0.25, -0.3],
      surface: "stone",
    },
    {
      box: [0.62, 0.34, 0.18],
      color: rockLight,
      pos: [-0.09, 0.62, -0.32],
      surface: "stone",
    },
    {
      box: [0.38, 0.24, 0.14],
      color: rockDark,
      pos: [-0.18, 0.88, -0.34],
      surface: "stone",
    },

    // Боковые скальные крылья с пороховыми шпурами и обрушенной каменной осыпью
    {
      box: [0.22, 0.34, 0.24],
      color: rockDark,
      pos: [-0.31, 0.2, -0.06],
      surface: "stone",
    },
    {
      box: [0.16, 0.2, 0.18],
      color: rockMid,
      pos: [-0.32, 0.46, -0.09],
      surface: "stone",
    },
    {
      box: [0.22, 0.3, 0.22],
      color: rockLight,
      pos: [0.31, 0.18, -0.07],
      surface: "stone",
    },

    // Отколотый взрывом уступ породы и шпуры закладки пороха
    {
      box: [0.36, 0.2, 0.15],
      color: trim,
      pos: [-0.04, 0.13, -0.14],
      surface: "stone",
    },
    ...Array.of(-0.14, -0.04, 0.06).map((sx) => ({
      cyl: [0.01, 0.01, 0.04, 8],
      color: 0x090d16,
      pos: [sx, 0.24, -0.14],
    })),

    // 3. Паровой деррик-кран на клёпаной платформе с вертикальным котлом (по центру)
    {
      box: [0.24, 0.045, 0.24],
      color: iron,
      pos: [craneX, 0.052, craneZ],
      surface: "riveted_iron",
    },
    // Вертикальный паровой котёл лебёдки крана с топкой и трубой
    {
      cyl: [0.056, 0.062, 0.28, 12],
      color: steel,
      pos: [craneX + 0.065, 0.21, craneZ - 0.045],
    },
    {
      box: [0.055, 0.055, 0.02],
      color: fireOrange,
      emissive: fireGold,
      pos: [craneX + 0.065, 0.12, craneZ + 0.015],
    },
    ...Array.of(0.14, 0.28).map((hy) => ({
      cyl: [0.064, 0.064, 0.012, 12],
      color: brass,
      pos: [craneX + 0.065, hy, craneZ - 0.045],
    })),
    {
      cyl: [0.022, 0.026, 0.34, 10],
      color: iron,
      pos: [craneX + 0.065, 0.52, craneZ - 0.045],
    },
    {
      cyl: [0.036, 0.026, 0.03, 10],
      color: brass,
      pos: [craneX + 0.065, 0.695, craneZ - 0.045],
    },
    {
      cyl: [0.026, 0.026, 0.006, 10],
      color: 0x090d16,
      pos: [craneX + 0.065, 0.712, craneZ - 0.045],
    },

    // Стальная мачта, подкос, стрела крана и подвешенный каменный блок
    {
      box: [0.042, 0.66, 0.042],
      color: iron,
      pos: [craneX - 0.02, 0.4, craneZ],
    },
    {
      box: [0.028, 0.52, 0.028],
      color: steel,
      pos: [craneX + 0.06, 0.34, craneZ - 0.09],
      rot: [0.34, 0, -0.32],
    },
    {
      box: [0.032, 0.032, 0.36],
      color: steel,
      pos: [craneX - 0.09, 0.68, craneZ + 0.07],
      rot: [-0.22, -0.62, 0],
    },
    {
      box: [0.022, 0.022, 0.24],
      color: brass,
      pos: [craneX - 0.065, 0.54, craneZ + 0.05],
      rot: [-0.78, -0.62, 0],
    },
    {
      box: [0.01, 0.34, 0.01],
      color: iron,
      pos: [loadX, 0.52, loadZ],
    },
    {
      box: [0.135, 0.1, 0.115],
      color: trim,
      pos: [loadX, 0.3, loadZ],
      surface: "stone",
    },
    {
      box: [0.145, 0.014, 0.125],
      color: iron,
      pos: [loadX, 0.3, loadZ],
    },

    // 4. Щёковая камнедробилка Блейка с бункером щебня (слева спереди)
    {
      box: [0.22, 0.13, 0.18],
      color: iron,
      pos: [crushX, 0.095, crushZ],
      surface: "riveted_iron",
    },
    // Загрузочная воронка дробилки
    {
      box: [0.16, 0.075, 0.14],
      color: steel,
      pos: [crushX, 0.195, crushZ],
    },
    {
      box: [0.13, 0.02, 0.11],
      color: rockLight,
      pos: [crushX, 0.235, crushZ],
    },
    // Кучка дробленого щебня на выходе из дробилки
    {
      box: [0.16, 0.045, 0.12],
      color: trim,
      pos: [crushX, 0.052, crushZ + 0.13],
      surface: "soil",
    },

    // 5. Кирпично-чугунный пороховой погреб / будка взрывников (справа-сзади у края)
    {
      box: [0.18, 0.19, 0.18],
      color: darkBrick,
      pos: [0.33, 0.125, 0.08],
      surface: "red_brick",
    },
    {
      roof: [0.21, 0.08, 0.21],
      color: slate,
      pos: [0.33, 0.22, 0.08],
      surface: "slate_roof",
    },
    {
      box: [0.085, 0.14, 0.02],
      color: iron,
      pos: [0.33, 0.1, 0.172],
      surface: "riveted_iron",
    },
    // Бочонок чёрного пороха у будки
    {
      prefab: "barrel",
      props: {
        x: 0.21,
        baseY: 0.03,
        z: 0.12,
        radius: 0.032,
        height: 0.075,
        woodColor: oakWood,
        hoopColor: brass,
      },
    },

    // 6. Узкоколейный рельсовый путь и клёпаная вагонетка с камнем (справа спереди)
    {
      prefab: "narrowGaugeTrack",
      props: {
        x: 0.26,
        baseY: 0.03,
        zStart: 0.18,
        zEnd: 0.43,
        gauge: 0.12,
        sleeperStep: 0.055,
      },
    },
    {
      box: [0.16, 0.095, 0.19],
      color: steel,
      pos: [0.26, 0.112, 0.31],
      surface: "riveted_iron",
    },
    {
      box: [0.17, 0.014, 0.2],
      color: iron,
      pos: [0.26, 0.162, 0.31],
    },
    {
      box: [0.135, 0.045, 0.16],
      color: trim,
      pos: [0.26, 0.185, 0.31],
      surface: "stone",
    },
    ...Array.of(0.188, 0.332).flatMap((wx) =>
      Array.of(0.245, 0.375).map((wz) => ({
        cyl: [0.025, 0.025, 0.016, 10],
        color: iron,
        pos: [wx, 0.065, wz],
        rot: [0, 0, Math.PI / 2],
      })),
    ),
  );

  const m = buildBlueprintGroup(items);

  // Живая анимация: чугунный маховик камнедробилки Блейка на левом торце (ось X)
  const indRotor = new THREE.Group();
  indRotor.position.set(crushX - 0.125, 0.125, crushZ);
  const flyRim = cyl(0.088, 0.088, 0.02, 16, iron, 0, 0, 0);
  flyRim.rotation.z = Math.PI / 2;
  indRotor.add(flyRim);
  const flyHub = cyl(0.024, 0.024, 0.032, 10, brass, 0, 0, 0);
  flyHub.rotation.z = Math.PI / 2;
  indRotor.add(flyHub);
  indRotor.add(box(0.014, 0.16, 0.016, steel, 0, 0, 0));
  indRotor.add(box(0.014, 0.016, 0.16, steel, 0, 0, 0));
  m.add(indRotor);

  return { group: m, rotor: indRotor };
}
