import * as THREE from "three";
import { box, cyl } from "../meshPrimitives.js";
import { buildBlueprintGroup } from "../builders/blueprintBuilder.js";

export function buildSteamEngineWorks(g) {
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

  const hallX = -0.14;
  const hallZ = -0.14;
  const hallW = 0.56;
  const hallD = 0.48;
  const hallFrontZ = hallZ + hallD / 2;
  const hallBackZ = hallZ - hallD / 2;
  const hallLeftX = hallX - hallW / 2;

  const gateX = -0.26;
  const standX = 0.25;
  const standZ = 0.24;

  const items = Array.of(
    // 1. Заводская булыжно-гранитная площадка (верх y = 0.03)
    {
      box: [0.9, 0.03, 0.9],
      color: stone,
      pos: [0, 0.015, 0],
      surface: "cobblestone",
    },

    // 2. Главный кирпичный механико-сборочный и котельный цех (слева-сзади)
    {
      prefab: "industrialHall",
      props: {
        w: hallW,
        h: 0.48,
        d: hallD,
        x: hallX,
        y: 0.03,
        z: hallZ,
        plinthH: 0.06,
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
        w: hallW + 0.06,
        h: 0.21,
        d: hallD + 0.05,
        x: hallX,
        y: 0.526,
        z: hallZ,
        roofColor: slate,
        monitorColor: iron,
      },
    },

    // Широкие клёпаные сборочные ворота цеха для выкатки котлов и паровых машин
    {
      box: [0.18, 0.25, 0.026],
      color: iron,
      pos: [gateX, 0.215, hallFrontZ + 0.004],
      surface: "riveted_iron",
    },
    {
      box: [0.012, 0.252, 0.03],
      color: brass,
      pos: [gateX, 0.215, hallFrontZ + 0.006],
    },
    {
      box: [0.21, 0.022, 0.034],
      color: trim,
      pos: [gateX, 0.35, hallFrontZ + 0.006],
    },

    // Высокие заводские окна с чугунной расстекловкой на переднем, заднем и левом фасадах
    {
      prefab: "industrialWindow",
      props: {
        x: 0.0,
        y: 0.29,
        z: hallFrontZ + 0.004,
        w: 0.145,
        h: 0.24,
        cols: 3,
        rows: 4,
      },
    },
    ...Array.of(-0.26, 0.0).map((wx) => ({
      prefab: "industrialWindow",
      props: {
        x: wx,
        y: 0.31,
        z: hallBackZ - 0.004,
        w: 0.14,
        h: 0.2,
        rotY: Math.PI,
        cols: 3,
        rows: 3,
      },
    })),
    ...Array.of(hallZ - 0.1, hallZ + 0.1).map((wz) => ({
      prefab: "industrialWindow",
      props: {
        x: hallLeftX - 0.004,
        y: 0.31,
        z: wz,
        w: 0.125,
        h: 0.2,
        rotY: -Math.PI / 2,
        cols: 3,
        rows: 3,
      },
    })),

    // 3. Заводская котельная с клёпаным паровым котлом и кирпичной трубой (справа-сзади)
    {
      prefab: "steamBoiler",
      props: {
        x: 0.26,
        baseY: 0.03,
        z: -0.1,
        length: 0.26,
        radius: 0.082,
        brickColor: brick,
        ironColor: iron,
        brassColor: brass,
      },
    },
    // Паропровод от котла в механический цех и на испытательный стенд
    {
      cyl: [0.02, 0.02, 0.16, 8],
      color: brass,
      pos: [0.18, 0.31, -0.13],
      rot: [0, 0, Math.PI / 2],
    },
    {
      cyl: [0.016, 0.016, 0.26, 8],
      color: brass,
      pos: [0.22, 0.24, 0.08],
      rot: [Math.PI / 2, 0, 0],
    },

    // Высокая кирпичная дымовая труба котельной
    {
      prefab: "industrialChimney",
      props: {
        x: 0.34,
        baseY: 0.03,
        z: -0.31,
        pedestalW: 0.15,
        pedestalH: 0.24,
        shaftH: 0.68,
        rBottom: 0.058,
        rTop: 0.042,
        brickColor: brick,
        darkBrick,
        trimColor: trim,
        ironColor: iron,
      },
    },

    // 4. Рельсовый путь выкатки из сборочных ворот и готовый клёпаный котёл на слегах (слева спереди)
    {
      prefab: "narrowGaugeTrack",
      props: {
        x: gateX,
        baseY: 0.03,
        zStart: 0.09,
        zEnd: 0.43,
        gauge: 0.13,
        sleeperStep: 0.055,
      },
    },
    // Деревянные ложементы-слеги и готовый цилиндрический паровой котёл с латунными обручами
    ...Array.of(0.19, 0.35).map((sz) => ({
      box: [0.22, 0.045, 0.04],
      color: darkWood,
      pos: [gateX, 0.068, sz],
    })),
    {
      cyl: [0.068, 0.068, 0.24, 14],
      color: steel,
      pos: [gateX, 0.145, 0.27],
      rot: [Math.PI / 2, 0, 0],
    },
    ...Array.of(0.19, 0.27, 0.35).map((bz) => ({
      cyl: [0.072, 0.072, 0.012, 14],
      color: brass,
      pos: [gateX, 0.145, bz],
      rot: [Math.PI / 2, 0, 0],
    })),
    {
      cyl: [0.024, 0.028, 0.045, 10],
      color: brass,
      pos: [gateX, 0.225, 0.24],
    },

    // 5. Испытательный стенд горизонтальной стационарной паровой машины (справа спереди)
    {
      box: [0.32, 0.055, 0.32],
      color: trim,
      pos: [standX, 0.058, standZ],
    },
    {
      box: [0.28, 0.03, 0.28],
      color: iron,
      pos: [standX, 0.098, standZ],
    },
    // Паровой цилиндр в медной обшивке и золотниковая коробка
    {
      cyl: [0.058, 0.058, 0.18, 14],
      color: copper,
      pos: [standX - 0.03, 0.175, standZ - 0.05],
      rot: [Math.PI / 2, 0, 0],
    },
    ...Array.of(standZ - 0.12, standZ + 0.02).map((fz) => ({
      cyl: [0.064, 0.064, 0.014, 14],
      color: brass,
      pos: [standX - 0.03, 0.175, fz],
      rot: [Math.PI / 2, 0, 0],
    })),
    // Коренной подшипник и станина коленчатого вала
    {
      box: [0.16, 0.11, 0.07],
      color: steel,
      pos: [standX + 0.02, 0.155, standZ + 0.07],
    },
  );

  buildBlueprintGroup(items, g);

  // Живая анимация: большой спицованный чугунный маховик испытуемой паровой машины (ось X!)
  const rotor = new THREE.Group();
  rotor.position.set(standX + 0.115, 0.21, standZ + 0.07);

  const rim = cyl(0.125, 0.125, 0.024, 18, iron, 0, 0, 0);
  rim.rotation.z = Math.PI / 2;
  rotor.add(rim);

  const brassBand = cyl(0.128, 0.128, 0.01, 18, brass, 0, 0, 0);
  brassBand.rotation.z = Math.PI / 2;
  rotor.add(brassBand);

  const hub = cyl(0.028, 0.028, 0.042, 10, brass, 0, 0, 0);
  hub.rotation.z = Math.PI / 2;
  rotor.add(hub);

  rotor.add(box(0.018, 0.23, 0.016, steel, 0, 0, 0));
  rotor.add(box(0.018, 0.016, 0.23, steel, 0, 0, 0));
  g.add(rotor);

  g.userData.rotor = rotor;
  g.userData.rotorAxis = "x";
  g.userData.chimneys = Array.of({ x: 0.34, y: 1.0, z: -0.31, color: "dark" });

  return 1.06;
}
