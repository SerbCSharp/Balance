import * as THREE from "three";
import { box, cyl, waterWheel } from "../../meshPrimitives.js";
import { buildBlueprintGroup } from "../../builders/blueprintBuilder.js";

export function buildIndustrialPowderMill() {
  const stone = 0x475569;
  const darkStone = 0x334155;
  const trim = 0xcbd5e1;
  const oakWood = 0x78350f;
  const darkWood = 0x451a03;
  const lightWood = 0x9c8770;
  const iron = 0x2d3748;
  const steel = 0x475569;
  const brass = 0xd97706;
  const waterBlue = 0x0284c7;
  const powderBlack = 0x18181b;
  const sulfurYellow = 0xeab308;

  // Координаты двух взрывозащитных каменных ячеек (казематов) с бегунными мельницами
  const bay1X = -0.05;
  const bay2X = 0.25;
  const bayZ = -0.14;

  const items = Array.of(
    // 1. Булыжно-каменная заводская площадка (верх y = 0.03)
    {
      box: [0.9, 0.03, 0.9],
      color: stone,
      pos: [0, 0.015, 0],
      surface: "cobblestone",
    },

    // 2. Водоподводящий канал слева (на пороховых заводах избегали топок с огнём)
    {
      box: [0.2, 0.022, 0.88],
      color: stone,
      pos: [-0.34, 0.036, 0],
      surface: "stone",
    },
    {
      box: [0.14, 0.026, 0.86],
      color: waterBlue,
      pos: [-0.34, 0.038, 0],
    },

    // 3. Три массивные взрывозащитные каменные стены-траверсы, разделяющие бегунные ячейки
    ...Array.of(-0.19, 0.1, 0.39).flatMap((wx) =>
      Array.of(
        {
          box: [0.065, 0.42, 0.46],
          color: darkStone,
          pos: [wx, 0.24, bayZ],
          surface: "stone",
        },
        {
          box: [0.078, 0.022, 0.48],
          color: trim,
          pos: [wx, 0.46, bayZ],
        },
      ),
    ),
    // Задняя глухая каменная стена-бруствер за обеими ячейками
    {
      box: [0.64, 0.42, 0.065],
      color: darkStone,
      pos: [0.1, 0.24, bayZ - 0.2],
      surface: "stone",
    },
    {
      box: [0.66, 0.022, 0.078],
      color: trim,
      pos: [0.1, 0.46, bayZ - 0.2],
    },

    // Лёгкая деревянная односкатная «вышибная» крыша над ячейками (без тяжёлой кирпичной кладки!)
    {
      box: [0.64, 0.02, 0.48],
      color: lightWood,
      pos: [0.1, 0.485, bayZ],
      rot: [0.12, 0, 0],
      surface: "wood",
    },

    // 4. Две бегунные чаши внутри каменных ячеек (с неподвижными основаниями; бегуны вращаются в indRotors)
    ...Array.of(bay1X, bay2X).flatMap((bx) =>
      Array.of(
        {
          cyl: [0.105, 0.115, 0.085, 16],
          color: iron,
          pos: [bx, 0.072, bayZ + 0.02],
        },
        {
          cyl: [0.092, 0.092, 0.012, 16],
          color: powderBlack,
          pos: [bx, 0.116, bayZ + 0.02],
        },
      ),
    ),

    // 5. Трансмиссионный вал от водяного колеса сквозь траверсу к приводу бегунов
    {
      cyl: [0.02, 0.02, 0.56, 10],
      color: iron,
      pos: [-0.04, 0.22, bayZ + 0.02],
      rot: [0, 0, Math.PI / 2],
    },

    // 6. Узкоколейный рельсовый путь с бронзовыми рельсами и деревянные бочонки пороха с медными обручами
    {
      prefab: "narrowGaugeTrack",
      props: {
        x: 0.06,
        baseY: 0.03,
        zStart: 0.16,
        zEnd: 0.42,
        gauge: 0.46,
        sleeperStep: 0.07,
        railColor: brass,
      },
    },

    // Деревянный помост и штабель пороховых бочонков с безыскровыми медными обручами (справа спереди)
    {
      box: [0.28, 0.02, 0.18],
      color: darkWood,
      pos: [0.25, 0.04, 0.3],
    },
    ...Array.of(
      Array.of(0.18, 0.25, 0.05),
      Array.of(0.31, 0.25, 0.05),
      Array.of(0.18, 0.35, 0.05),
      Array.of(0.31, 0.35, 0.05),
      Array.of(0.245, 0.3, 0.155),
    ).map(([bx, bz, by]) => ({
      prefab: "barrel",
      props: {
        x: bx,
        baseY: by,
        z: bz,
        radius: 0.038,
        height: 0.105,
        woodColor: oakWood,
        hoopColor: brass,
      },
    })),

    // Закром с серой и бочонок селитры у левого крыла (слева спереди)
    {
      prefab: "barrel",
      props: {
        x: -0.17,
        baseY: 0.03,
        z: 0.28,
        radius: 0.044,
        height: 0.105,
        woodColor: oakWood,
        hoopColor: brass,
        fillColor: sulfurYellow,
      },
    },
    {
      prefab: "barrel",
      props: {
        x: -0.05,
        baseY: 0.03,
        z: 0.29,
        radius: 0.044,
        height: 0.105,
        woodColor: oakWood,
        hoopColor: brass,
        fillColor: trim,
      },
    },
  );

  const m = buildBlueprintGroup(items);

  // Живая анимация:
  // 1) Приводное водяное колесо слева в канале (ось X)
  const wheel = waterWheel(
    0.165,
    0.095,
    oakWood,
    darkWood,
    brass,
    -0.34,
    0.22,
    bayZ + 0.02,
    12,
    iron,
  );
  wheel.userData.rotorAxis = "x";
  m.add(wheel);

  // 2) Две пары каменных бегунных жерновов в чашах (вращаются вокруг вертикальной оси Y!)
  const millRotors = Array.of(bay1X, bay2X).map((bx) => {
    const runner = new THREE.Group();
    runner.position.set(bx, 0.16, bayZ + 0.02);
    runner.userData.rotorAxis = "y";

    // Вертикальный вал и горизонтальная ось бегунов
    runner.add(cyl(0.014, 0.014, 0.13, 8, iron, 0, 0.02, 0));
    const axle = cyl(0.01, 0.01, 0.13, 8, brass, 0, 0, 0);
    axle.rotation.z = Math.PI / 2;
    runner.add(axle);

    // Два тяжёлых каменных жернова-бегуна
    for (const sx of Array.of(-0.046, 0.046)) {
      const stoneWheel = cyl(0.042, 0.042, 0.026, 14, trim, sx, 0, 0);
      stoneWheel.rotation.z = Math.PI / 2;
      runner.add(stoneWheel);
    }

    m.add(runner);
    return runner;
  });

  return { group: m, rotors: Array.of(wheel, ...millRotors) };
}
