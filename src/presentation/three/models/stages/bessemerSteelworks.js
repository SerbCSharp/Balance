import * as THREE from "three";
import { box, cyl } from "../../meshPrimitives.js";
import { buildBlueprintGroup } from "../../builders/blueprintBuilder.js";

export function addSteelSlabStack(m, brightSteel) {
  m.add(box(0.32, 0.024, 0.2, 0x334155, 0.25, 0.042, 0.3, 0, "riveted_iron"));
  for (let row = 0; row < 3; row++) {
    for (let col = 0; col < 2; col++) {
      const bx = 0.18 + col * 0.14;
      const by = 0.072 + row * 0.04;
      m.add(box(0.115, 0.032, 0.16, brightSteel, bx, by, 0.3));
    }
  }
}

export function buildBessemerSteelworks() {
  const brick = 0x991b1b;
  const darkBrick = 0x7f1d1d;
  const iron = 0x1e293b;
  const steel = 0x334155;
  const brightSteel = 0x94a3b8;
  const trimStone = 0xcbd5e1;
  const brass = 0xd97706;
  const fireOrange = 0xf97316;
  const fireGold = 0xfef08a;

  const hallX = -0.17;
  const hallZ = -0.15;
  const hallW = 0.48;
  const hallD = 0.44;
  const hallFrontZ = hallZ + hallD / 2;
  const hallBackZ = hallZ - hallD / 2;
  const hallLeftX = hallX - hallW / 2;

  const convX = 0.25;
  const convZ = -0.15;
  const pitX = -0.06;
  const pitZ = 0.25;

  const items = Array.of(
    // 1. Заводская шлако-гранитная площадка бессемеровского цеха (верх y = 0.03)
    {
      box: [0.9, 0.03, 0.9],
      color: 0x334155,
      pos: [0, 0.015, 0],
      surface: "stone",
    },

    // 2. Главный кирпичный корпус шихтового и воздуходувного отделения (слева-сзади)
    {
      prefab: "industrialHall",
      props: {
        w: hallW,
        h: 0.5,
        d: hallD,
        x: hallX,
        y: 0.03,
        z: hallZ,
        plinthH: 0.065,
        baysX: 2,
        wallColor: brick,
        pilasterColor: darkBrick,
        trimColor: trimStone,
        ironColor: iron,
      },
    },
    {
      prefab: "clerestoryRoof",
      props: {
        w: hallW + 0.07,
        h: 0.22,
        d: hallD + 0.06,
        x: hallX,
        y: 0.546,
        z: hallZ,
        roofColor: 0x475569,
        monitorColor: iron,
      },
    },

    // Высокие заводские окна с каменными перемычками на переднем И заднем фасадах цеха
    ...Array.of(-0.285, -0.055).flatMap((wx) =>
      Array.of(
        {
          prefab: "industrialWindow",
          props: {
            x: wx,
            y: 0.31,
            z: hallFrontZ + 0.004,
            w: 0.125,
            h: 0.25,
            cols: 3,
            rows: 4,
          },
        },
        {
          prefab: "industrialWindow",
          props: {
            x: wx,
            y: 0.36,
            z: hallBackZ - 0.004,
            w: 0.115,
            h: 0.16,
            rotY: Math.PI,
            cols: 3,
            rows: 3,
          },
        },
      ),
    ),

    // Окна на левом торце цеха над воздуходувной машиной
    ...Array.of(hallZ - 0.1, hallZ + 0.1).map((wz) => ({
      prefab: "industrialWindow",
      props: {
        x: hallLeftX - 0.004,
        y: 0.38,
        z: wz,
        w: 0.115,
        h: 0.14,
        rotY: -Math.PI / 2,
        cols: 3,
        rows: 3,
      },
    })),

    // Чугунные ворота подачи шихты сзади слева
    {
      box: [0.13, 0.16, 0.024],
      color: iron,
      pos: [-0.285, 0.17, hallBackZ - 0.008],
      surface: "riveted_iron",
    },
    {
      box: [0.15, 0.02, 0.032],
      color: trimStone,
      pos: [-0.285, 0.258, hallBackZ - 0.008],
    },

    // 3. Башня подачи жидкого чугуна и воздуходувный тракт к цапфе конвертера
    {
      box: [0.15, 0.54, 0.38],
      color: darkBrick,
      pos: [0.065, 0.3, hallZ - 0.02],
      surface: "red_brick",
    },
    {
      box: [0.17, 0.024, 0.4],
      color: trimStone,
      pos: [0.065, 0.582, hallZ - 0.02],
    },
    {
      box: [0.16, 0.055, 0.38],
      color: 0x475569,
      pos: [0.065, 0.62, hallZ - 0.02],
      surface: "riveted_iron",
    },
    {
      prefab: "industrialWindow",
      props: {
        x: 0.065,
        y: 0.38,
        z: hallZ - 0.212,
        w: 0.085,
        h: 0.15,
        rotY: Math.PI,
        cols: 2,
        rows: 3,
      },
    },

    // Главный воздуходувный коллектор (дутьё 2 атм) от воздуходувки в полую цапфу конвертера
    {
      cyl: [0.03, 0.034, 0.2, 12],
      color: steel,
      pos: [0.13, 0.34, convZ],
      rot: [0, 0, Math.PI / 2],
    },
    {
      cyl: [0.044, 0.044, 0.018, 12],
      color: brass,
      pos: [0.15, 0.34, convZ],
      rot: [0, 0, Math.PI / 2],
    },
    {
      cyl: [0.018, 0.018, 0.15, 10],
      color: brass,
      pos: [0.145, 0.255, convZ],
    },

    // 4. Открытый клёпаный конвертерный пролёт с грушевидным бессемеровским конвертером
    {
      box: [0.3, 0.035, 0.26],
      color: 0x475569,
      pos: [convX, 0.048, convZ],
      surface: "stone",
    },
    ...Array.of(convX - 0.12, convX + 0.12).flatMap((sx) =>
      Array.of(
        {
          box: [0.045, 0.31, 0.11],
          color: iron,
          pos: [sx, 0.215, convZ],
          surface: "riveted_iron",
        },
        {
          box: [0.064, 0.028, 0.14],
          color: steel,
          pos: [sx, 0.075, convZ],
        },
      ),
    ),

    // Опорное чугунное кольцо (цапфовый пояс) и сквозная ось наклона
    {
      cyl: [0.024, 0.024, 0.28, 10],
      color: brightSteel,
      pos: [convX, 0.31, convZ],
      rot: [0, 0, Math.PI / 2],
    },
    {
      cyl: [0.118, 0.118, 0.036, 16],
      color: iron,
      pos: [convX, 0.31, convZ],
    },
    {
      cyl: [0.055, 0.055, 0.022, 12],
      color: brass,
      pos: [convX + 0.145, 0.31, convZ],
      rot: [0, 0, Math.PI / 2],
    },

    // Грушевидный корпус конвертера: скруглённое днище, воздушная коробка, пояс и горловина
    {
      cyl: [0.088, 0.058, 0.055, 16],
      color: iron,
      pos: [convX, 0.125, convZ],
    },
    {
      cyl: [0.098, 0.09, 0.045, 16],
      color: brass,
      pos: [convX, 0.175, convZ],
    },
    {
      cyl: [0.11, 0.098, 0.18, 16],
      color: steel,
      pos: [convX, 0.285, convZ],
    },
    {
      cyl: [0.062, 0.108, 0.14, 16],
      color: iron,
      pos: [convX, 0.445, convZ],
    },
    {
      cyl: [0.068, 0.068, 0.018, 16],
      color: brightSteel,
      pos: [convX, 0.518, convZ],
    },

    // Огненный факел продувки чугуна воздухом из горловины конвертера
    {
      cyl: [0.082, 0.052, 0.13, 12],
      color: fireOrange,
      pos: [convX, 0.585, convZ],
    },
    {
      cyl: [0.048, 0.032, 0.09, 10],
      color: fireGold,
      pos: [convX, 0.615, convZ],
    },

    // Вытяжной искрогасительный зонт-капюшон и дымовая труба конвертера на стальных колоннах
    ...Array.of(convX - 0.15, convX + 0.15).flatMap((cx) =>
      Array.of(convZ - 0.14, convZ + 0.14).map((cz) => ({
        box: [0.026, 0.72, 0.026],
        color: iron,
        pos: [cx, 0.39, cz],
      })),
    ),
    {
      box: [0.34, 0.026, 0.32],
      color: steel,
      pos: [convX, 0.74, convZ],
    },
    {
      cyl: [0.082, 0.16, 0.14, 14],
      color: iron,
      pos: [convX, 0.81, convZ],
    },
    {
      cyl: [0.072, 0.082, 0.3, 14],
      color: darkBrick,
      pos: [convX, 1.02, convZ],
    },
    {
      cyl: [0.088, 0.088, 0.022, 14],
      color: trimStone,
      pos: [convX, 1.175, convZ],
    },
    {
      cyl: [0.068, 0.068, 0.008, 14],
      color: 0x090d16,
      pos: [convX, 1.188, convZ],
    },
    // 5. Литейная канава со светлым гранитным бортом, поворотным краном Бессемера и изложницами
    {
      cyl: [0.195, 0.205, 0.036, 20],
      color: brightSteel,
      pos: [pitX, 0.048, pitZ],
    },
    {
      cyl: [0.162, 0.162, 0.04, 20],
      color: 0x0f172a,
      pos: [pitX, 0.05, pitZ],
    },
    {
      cyl: [0.036, 0.044, 0.24, 12],
      color: iron,
      pos: [pitX, 0.16, pitZ],
    },
    {
      box: [0.24, 0.028, 0.032],
      color: steel,
      pos: [pitX + 0.02, 0.265, pitZ],
      rot: [0, -0.35, 0],
    },
    {
      box: [0.055, 0.065, 0.055],
      color: iron,
      pos: [pitX - 0.08, 0.24, pitZ - 0.03],
    },
    {
      cyl: [0.042, 0.034, 0.068, 12],
      color: steel,
      pos: [pitX + 0.1, 0.2, pitZ + 0.038],
    },
    {
      cyl: [0.036, 0.036, 0.012, 12],
      color: fireOrange,
      pos: [pitX + 0.1, 0.236, pitZ + 0.038],
    },

    // Чугунные конические изложницы (инготницы), стоящие по дуге в литейной яме
    ...Array.of(
      Array.of(pitX - 0.11, pitZ + 0.06),
      Array.of(pitX - 0.03, pitZ + 0.115),
      Array.of(pitX + 0.06, pitZ + 0.105),
    ).flatMap(([ix, iz]) =>
      Array.of(
        {
          cyl: [0.024, 0.032, 0.115, 8],
          color: iron,
          pos: [ix, 0.1, iz],
        },
        {
          cyl: [0.018, 0.018, 0.014, 8],
          color: fireOrange,
          pos: [ix, 0.16, iz],
        },
      ),
    ),

    // 6. Паровая воздуходувная машина у левой стены цеха (цилиндр с латунными обручами)
    {
      box: [0.06, 0.13, 0.28],
      color: darkBrick,
      pos: [-0.435, 0.095, -0.14],
      surface: "red_brick",
    },
    {
      cyl: [0.042, 0.042, 0.15, 12],
      color: iron,
      pos: [-0.435, 0.19, -0.2],
      rot: [Math.PI / 2, 0, 0],
    },
    ...Array.of(-0.25, -0.15).map((bz) => ({
      cyl: [0.045, 0.045, 0.01, 12],
      color: brass,
      pos: [-0.435, 0.19, bz],
      rot: [Math.PI / 2, 0, 0],
    })),
  );

  const m = buildBlueprintGroup(items);

  // Живая анимация: чугунный спицованный маховик воздуходувной машины (ось X)
  const indRotor = new THREE.Group();
  indRotor.position.set(-0.445, 0.22, -0.05);
  const flyRim = cyl(0.125, 0.125, 0.024, 18, iron, 0, 0, 0);
  flyRim.rotation.z = Math.PI / 2;
  indRotor.add(flyRim);
  const flyHub = cyl(0.028, 0.028, 0.042, 10, brass, 0, 0, 0);
  flyHub.rotation.z = Math.PI / 2;
  indRotor.add(flyHub);
  indRotor.add(box(0.026, 0.23, 0.02, steel, 0, 0, 0));
  indRotor.add(box(0.026, 0.02, 0.23, steel, 0, 0, 0));
  m.add(indRotor);

  // Штабель готовых стальных слитков-слябов справа спереди
  addSteelSlabStack(m, brightSteel);

  return { group: m, rotor: indRotor };
}
