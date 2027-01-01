import * as THREE from "three";
import { box, cyl, waterWheel } from "../../meshPrimitives.js";
import { buildBlueprintGroup } from "../../builders/blueprintBuilder.js";

export function buildPuddlingForge() {
  const brick = 0x991b1b;
  const darkBrick = 0x7f1d1d;
  const stone = 0x475569;
  const trim = 0xcbd5e1;
  const slate = 0x475569;
  const iron = 0x2d3748;
  const steel = 0x475569;
  const brass = 0xd97706;
  const oakWood = 0x78350f;
  const darkWood = 0x451a03;
  const waterBlue = 0x0284c7;
  const fireOrange = 0xf97316;
  const fireGold = 0xfef08a;
  const castIron = 0x52525b;
  const wroughtIron = 0x94a3b8;

  // Координаты открытого чугунного павильона пудлинговых печей (справа-сзади)
  const pavX = 0.1;
  const pavZ = -0.15;
  const pavW = 0.62;
  const pavD = 0.44;
  const roofBaseY = 0.42;

  // Две пудлинговые печи, стоящие открыто под навесом, каждая со своей кирпичной трубой
  const furnaceXs = Array.of(-0.04, 0.24);

  const items = Array.of(
    // 1. Заводская булыжно-шлаковая площадка (верх y = 0.03)
    {
      box: [0.9, 0.03, 0.9],
      color: stone,
      pos: [0, 0.015, 0],
      surface: "cobblestone",
    },

    // 2. Каменный водоподводящий канал слева для привода прокатного стана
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

    // 3. Подиум и чугунные колонны открытого пудлингового навеса (без глухих стен!)
    {
      box: [pavW + 0.04, 0.03, pavD + 0.04],
      color: trim,
      pos: [pavX, 0.045, pavZ],
    },
    ...Array.of(pavX - 0.28, pavX, pavX + 0.28).flatMap((cx) =>
      Array.of(pavZ - 0.19, pavZ + 0.19).flatMap((cz) =>
        Array.of(
          {
            box: [0.044, 0.035, 0.044],
            color: trim,
            pos: [cx, 0.075, cz],
          },
          {
            cyl: [0.016, 0.02, 0.34, 10],
            color: iron,
            pos: [cx, 0.255, cz],
          },
        ),
      ),
    ),
    // Продольные и поперечные подстропильные фермы-балки навеса
    {
      box: [pavW + 0.02, 0.026, pavD + 0.02],
      color: iron,
      pos: [pavX, roofBaseY, pavZ],
    },

    // Двускатная фальцевая кровля навеса с открытым вентиляционным продухом вдоль конька
    {
      roof: [pavW + 0.08, 0.19, pavD + 0.06],
      color: slate,
      pos: [pavX, roofBaseY + 0.013, pavZ],
      surface: "slate_roof",
    },
    {
      roof: [0.18, 0.045, pavD + 0.07],
      color: iron,
      pos: [pavX, roofBaseY + 0.215, pavZ],
    },

    // 4. Две отдельно стоящие пудлинговые печи в чугунной обвязке с индивидуальными трубами
    ...furnaceXs.flatMap((fx) =>
      Array.of(
        // Кирпично-чугунный корпус отражательной пудлинговой печи
        {
          box: [0.2, 0.24, 0.22],
          color: brick,
          pos: [fx, 0.18, pavZ - 0.02],
          surface: "red_brick",
        },
        // Наружные чугунные стяжные плиты на болтах по бокам и спереди печи
        {
          box: [0.212, 0.21, 0.18],
          color: iron,
          pos: [fx, 0.18, pavZ - 0.02],
          surface: "riveted_iron",
        },
        {
          box: [0.22, 0.02, 0.23],
          color: trim,
          pos: [fx, 0.31, pavZ - 0.02],
        },
        // Рабочее окно пудлинговщика с раскалённым чугуном спереди
        {
          box: [0.1, 0.1, 0.024],
          color: fireOrange,
          emissive: fireGold,
          pos: [fx, 0.17, pavZ + 0.085],
        },
        // Индивидуальная высокая кирпичная дымовая труба каждой печи с заслонкой наверху
        {
          box: [0.095, 0.64, 0.095],
          color: brick,
          pos: [fx, 0.63, pavZ - 0.05],
          surface: "red_brick",
        },
        {
          box: [0.115, 0.022, 0.115],
          color: trim,
          pos: [fx, 0.96, pavZ - 0.05],
        },
        {
          box: [0.07, 0.008, 0.07],
          color: 0x090d16,
          pos: [fx, 0.974, pavZ - 0.05],
        },
      ),
    ),

    // 5. Трансмиссионный вал от водяного колеса к прокатному стану криц (спереди)
    {
      box: [0.05, 0.18, 0.08],
      color: trim,
      pos: [-0.22, 0.12, 0.04],
    },
    {
      cyl: [0.018, 0.018, 0.32, 10],
      color: iron,
      pos: [-0.18, 0.2, 0.04],
      rot: [0, 0, Math.PI / 2],
    },

    // Обжимная клеть прокатного стана криц (по центру спереди, x = -0.05, z = 0.26)
    {
      box: [0.22, 0.04, 0.26],
      color: trim,
      pos: [-0.05, 0.05, 0.26],
    },
    ...Array.of(-0.12, 0.02).map((sx) => ({
      box: [0.036, 0.24, 0.075],
      color: iron,
      pos: [sx, 0.19, 0.26],
      surface: "riveted_iron",
    })),
    {
      box: [0.18, 0.03, 0.08],
      color: steel,
      pos: [-0.05, 0.32, 0.26],
    },
    // Верхний и нижний чугунные валки и раскалённая пудлинговая крица-полоса
    {
      cyl: [0.034, 0.034, 0.13, 12],
      color: steel,
      pos: [-0.05, 0.21, 0.26],
      rot: [0, 0, Math.PI / 2],
    },
    {
      cyl: [0.034, 0.034, 0.13, 12],
      color: steel,
      pos: [-0.05, 0.135, 0.26],
      rot: [0, 0, Math.PI / 2],
    },
    {
      box: [0.065, 0.016, 0.24],
      color: fireOrange,
      emissive: fireGold,
      pos: [-0.05, 0.172, 0.26],
    },

    // 6. Коксовый закром и штабель чугунных чушек и готового ковкого железа (справа спереди)
    {
      prefab: "coalBunker",
      props: {
        x: 0.27,
        baseY: 0.03,
        z: 0.16,
        w: 0.22,
        d: 0.14,
        wallColor: steel,
        coalColor: 0x18181b,
        glossColor: 0x27272a,
      },
    },
    {
      box: [0.26, 0.02, 0.16],
      color: darkWood,
      pos: [0.27, 0.04, 0.34],
    },
    ...Array.of(0, 1, 2).flatMap((row) =>
      Array.of(0.21, 0.33).map((bx) => ({
        box: [0.1, 0.022, 0.13],
        color: row === 2 ? wroughtIron : castIron,
        pos: [bx, 0.062 + row * 0.026, 0.34],
      })),
    ),
  );

  const m = buildBlueprintGroup(items);

  // Живая анимация: приводное водяное колесо в канале слева + маховик прокатного стана (ось X)
  const wheel = waterWheel(
    0.165,
    0.095,
    oakWood,
    darkWood,
    brass,
    -0.34,
    0.2,
    0.04,
    12,
    iron,
  );
  m.add(wheel);

  const flyGroup = new THREE.Group();
  flyGroup.position.set(0.065, 0.19, 0.26);
  const flyRim = cyl(0.1, 0.1, 0.022, 16, iron, 0, 0, 0);
  flyRim.rotation.z = Math.PI / 2;
  flyGroup.add(flyRim);
  const flyHub = cyl(0.024, 0.024, 0.036, 10, brass, 0, 0, 0);
  flyHub.rotation.z = Math.PI / 2;
  flyGroup.add(flyHub);
  flyGroup.add(box(0.014, 0.18, 0.016, steel, 0, 0, 0));
  flyGroup.add(box(0.014, 0.016, 0.18, steel, 0, 0, 0));
  m.add(flyGroup);

  return { group: m, rotors: Array.of(wheel, flyGroup) };
}
