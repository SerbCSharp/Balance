import * as THREE from "three";
import { box, cyl } from "../../meshPrimitives.js";
import { buildBlueprintGroup } from "../../builders/blueprintBuilder.js";

export function buildLoggingCamp() {
  const brick = 0x991b1b;
  const stone = 0x475569;
  const trim = 0xcbd5e1;
  const iron = 0x1e293b;
  const steel = 0x334155;
  const brass = 0xd97706;
  const darkWood = 0x451a03;
  const oakWood = 0x78350f;
  const bark = 0x92400e;
  const cutWood = 0xfde68a;
  const fireOrange = 0xf97316;
  const fireGold = 0xfef08a;

  const cabinX = -0.18;
  const cabinZ = -0.2;
  const cabinW = 0.44;
  const cabinD = 0.34;
  const cabinFrontZ = cabinZ + cabinD / 2;
  const cabinBackZ = cabinZ - cabinD / 2;
  // Вынос наличников поверх выступающих брёвен сруба (logRadius = 0.024 -> +0.026 от стены)
  const logSurfaceOffset = 0.026;

  const donkeyX = -0.24;
  const donkeyZ = 0.22;

  const deckLogs = Array.of(
    Array.of(0.16, 0.145, -0.02),
    Array.of(0.245, 0.145, -0.02),
    Array.of(0.33, 0.145, -0.02),
    Array.of(0.202, 0.215, -0.02),
    Array.of(0.288, 0.215, -0.02),
    Array.of(0.245, 0.285, -0.02),
  );

  const items = Array.of(
    // 1. Лесосечный двор со щепой и землёй (верх y = 0.03)
    {
      box: [0.9, 0.03, 0.9],
      color: 0x57534e,
      pos: [0, 0.015, 0],
      surface: "soil",
    },

    // 2. Рубленый барак лесорубов и ремонтная мастерская на каменном цоколе (слева-сзади)
    {
      box: [cabinW + 0.03, 0.055, cabinD + 0.03],
      color: stone,
      pos: [cabinX, 0.058, cabinZ],
      surface: "stone",
    },
    {
      prefab: "logWalls",
      props: {
        w: cabinW,
        h: 0.27,
        d: cabinD,
        x: cabinX,
        y: 0.22,
        z: cabinZ,
        rows: 5,
        logRadius: 0.024,
        overhang: 0.07,
        coreColor: darkWood,
        darkLogColor: oakWood,
        lightLogColor: bark,
      },
    },
    {
      prefab: "timberRoof",
      props: {
        spanX: cabinW + 0.11,
        height: 0.22,
        lengthZ: cabinD + 0.09,
        gableSurface: "wood",
        x: cabinX,
        y: 0.355,
        z: cabinZ,
      },
    },

    // Кирпичная печная труба барака с тёмным устьем
    {
      box: [0.095, 0.24, 0.095],
      color: brick,
      pos: [cabinX - 0.13, 0.56, cabinZ - 0.06],
      surface: "red_brick",
    },
    {
      box: [0.115, 0.02, 0.115],
      color: trim,
      pos: [cabinX - 0.13, 0.69, cabinZ - 0.06],
    },
    {
      box: [0.074, 0.006, 0.074],
      color: 0x090d16,
      pos: [cabinX - 0.13, 0.703, cabinZ - 0.06],
    },

    // Дверь с навесом и окна в глубоких деревянных коробах поверх брёвен сруба (без пересечений!)
    {
      box: [0.115, 0.2, 0.032],
      color: darkWood,
      pos: [cabinX - 0.1, 0.185, cabinFrontZ + logSurfaceOffset - 0.006],
      surface: "wood",
    },
    {
      box: [0.15, 0.018, 0.09],
      color: oakWood,
      pos: [cabinX - 0.1, 0.3, cabinFrontZ + 0.055],
      rot: [0.24, 0, 0],
    },

    // Окно переднего фасада в деревянной обсадной коробке поверх брёвен
    {
      box: [0.112, 0.128, 0.028],
      color: darkWood,
      pos: [cabinX + 0.09, 0.21, cabinFrontZ + logSurfaceOffset - 0.008],
    },
    {
      prefab: "industrialWindow",
      props: {
        x: cabinX + 0.09,
        y: 0.21,
        z: cabinFrontZ + logSurfaceOffset + 0.004,
        w: 0.092,
        h: 0.108,
        cols: 2,
        rows: 2,
      },
    },

    // Два окна на заднем фасаде в обсадных коробках поверх брёвен
    ...Array.of(cabinX - 0.09, cabinX + 0.09).flatMap((wx) =>
      Array.of(
        {
          box: [0.108, 0.128, 0.028],
          color: darkWood,
          pos: [wx, 0.21, cabinBackZ - logSurfaceOffset + 0.008],
        },
        {
          prefab: "industrialWindow",
          props: {
            x: wx,
            y: 0.21,
            z: cabinBackZ - logSurfaceOffset - 0.004,
            w: 0.088,
            h: 0.108,
            rotY: Math.PI,
            cols: 2,
            rows: 2,
          },
        },
      ),
    ),

    // 3. Паровой трелёвочный локомобиль («Steam Donkey») на бревенчатых санях-полозьях (слева спереди)
    ...Array.of(donkeyZ - 0.11, donkeyZ + 0.11).map((sz) => ({
      cyl: [0.026, 0.026, 0.42, 10],
      color: darkWood,
      pos: [donkeyX, 0.056, sz],
      rot: [0, 0, Math.PI / 2],
    })),
    {
      box: [0.36, 0.032, 0.25],
      color: iron,
      pos: [donkeyX, 0.095, donkeyZ],
      surface: "riveted_iron",
    },
    {
      cyl: [0.078, 0.084, 0.34, 14],
      color: steel,
      pos: [donkeyX - 0.09, 0.28, donkeyZ],
    },
    {
      box: [0.08, 0.075, 0.024],
      color: fireOrange,
      emissive: fireGold,
      pos: [donkeyX - 0.09, 0.16, donkeyZ + 0.08],
    },
    ...Array.of(0.18, 0.36).map((hy) => ({
      cyl: [0.086, 0.086, 0.014, 14],
      color: brass,
      pos: [donkeyX - 0.09, hy, donkeyZ],
    })),
    {
      cone: [0.082, 0.055, 14],
      color: iron,
      pos: [donkeyX - 0.09, 0.475, donkeyZ],
    },

    // Высокая дымовая труба парового локомобиля с искрогасителем и тёмным устьем сверху
    {
      cyl: [0.028, 0.034, 0.38, 10],
      color: iron,
      pos: [donkeyX - 0.09, 0.68, donkeyZ],
    },
    {
      cyl: [0.048, 0.034, 0.038, 12],
      color: brass,
      pos: [donkeyX - 0.09, 0.88, donkeyZ],
    },
    {
      cyl: [0.036, 0.036, 0.006, 12],
      color: 0x090d16,
      pos: [donkeyX - 0.09, 0.902, donkeyZ],
    },

    // Двухбарабанная трелёвочная лебёдка с намотанным стальным тросом и паровой цилиндр
    ...Array.of(donkeyX + 0.01, donkeyX + 0.13).map((bx) => ({
      box: [0.024, 0.14, 0.032],
      color: iron,
      pos: [bx, 0.18, donkeyZ],
    })),
    {
      cyl: [0.052, 0.052, 0.12, 12],
      color: trim,
      pos: [donkeyX + 0.07, 0.18, donkeyZ],
      rot: [0, 0, Math.PI / 2],
    },
    {
      cyl: [0.034, 0.034, 0.13, 10],
      color: brass,
      pos: [donkeyX - 0.01, 0.145, donkeyZ + 0.095],
      rot: [0, 0, Math.PI / 2],
    },

    // Трелёвочный трос, тянущий свежесрубленный хлыст к погрузочному покату
    {
      cyl: [0.005, 0.005, 0.24, 6],
      color: trim,
      pos: [0.0, 0.13, 0.28],
      rot: [0, 0, Math.PI / 2 - 0.35],
    },
    {
      cyl: [0.044, 0.048, 0.26, 10],
      color: bark,
      pos: [0.06, 0.076, 0.34],
      rot: [0, 0, Math.PI / 2],
    },
    {
      cyl: [0.038, 0.038, 0.266, 10],
      color: cutWood,
      pos: [0.06, 0.076, 0.34],
      rot: [0, 0, Math.PI / 2],
    },

    // 4. Погрузочный покат с запасом кругляка и А-образным козловым треножником-погрузчиком (справа-сзади)
    ...Array.of(-0.18, 0.14).map((sz) => ({
      box: [0.28, 0.045, 0.036],
      color: darkWood,
      pos: [0.245, 0.085, sz],
      rot: [0, 0, -0.18],
    })),
    ...deckLogs.flatMap(([lx, ly, lz]) =>
      Array.of(
        {
          cyl: [0.042, 0.042, 0.42, 10],
          color: bark,
          pos: [lx, ly, lz],
          rot: [Math.PI / 2, 0, 0],
        },
        {
          cyl: [0.034, 0.034, 0.426, 10],
          color: cutWood,
          pos: [lx, ly, lz],
          rot: [Math.PI / 2, 0, 0],
        },
      ),
    ),

    {
      box: [0.028, 0.48, 0.028],
      color: darkWood,
      pos: [0.16, 0.26, 0.18],
      rot: [0.18, 0, -0.22],
    },
    {
      box: [0.028, 0.48, 0.028],
      color: darkWood,
      pos: [0.34, 0.26, 0.18],
      rot: [0.18, 0, 0.22],
    },
    {
      box: [0.032, 0.032, 0.12],
      color: iron,
      pos: [0.25, 0.48, 0.22],
    },
    {
      box: [0.008, 0.16, 0.008],
      color: iron,
      pos: [0.25, 0.39, 0.26],
    },

    // 5. Узкоколейная лесовозная ветка (декавилька) и деревянная платформа-сцеп с брёвнами (справа спереди)
    {
      prefab: "narrowGaugeTrack",
      props: {
        x: 0.28,
        baseY: 0.03,
        zStart: 0.08,
        zEnd: 0.43,
        gauge: 0.12,
        sleeperStep: 0.055,
      },
    },
    {
      box: [0.16, 0.026, 0.24],
      color: oakWood,
      pos: [0.28, 0.076, 0.3],
      surface: "wood",
    },
    ...Array.of(0.21, 0.39).flatMap((pz) =>
      Array.of(0.21, 0.35).map((px) => ({
        box: [0.016, 0.12, 0.016],
        color: iron,
        pos: [px, 0.13, pz],
      })),
    ),
    ...Array.of(
      Array.of(0.245, 0.118),
      Array.of(0.315, 0.118),
      Array.of(0.28, 0.175),
    ).flatMap(([lx, ly]) =>
      Array.of(
        {
          cyl: [0.034, 0.034, 0.23, 8],
          color: bark,
          pos: [lx, ly, 0.3],
          rot: [Math.PI / 2, 0, 0],
        },
        {
          cyl: [0.027, 0.027, 0.236, 8],
          color: cutWood,
          pos: [lx, ly, 0.3],
          rot: [Math.PI / 2, 0, 0],
        },
      ),
    ),

    // 6. Пень с двуручной пилой в центре двора
    {
      cyl: [0.055, 0.068, 0.09, 10],
      color: oakWood,
      pos: [-0.01, 0.075, 0.09],
    },
    {
      cyl: [0.052, 0.052, 0.01, 10],
      color: cutWood,
      pos: [-0.01, 0.122, 0.09],
    },
    {
      box: [0.16, 0.022, 0.008],
      color: trim,
      pos: [-0.01, 0.135, 0.09],
      rot: [0, 0.4, 0],
    },
  );

  const m = buildBlueprintGroup(items);

  // Живая анимация: два синхронных зубчатых колеса двухбарабанной паровой лебёдки (слева и справа от барабана, ось X)
  const indRotor = new THREE.Group();
  indRotor.position.set(donkeyX + 0.07, 0.18, donkeyZ);

  for (const [wx, r] of Array.of(
    Array.of(-0.085, 0.072),
    Array.of(0.085, 0.088),
  )) {
    const wheel = new THREE.Group();
    wheel.position.set(wx, 0, 0);

    const rim = cyl(r, r, 0.018, 16, iron, 0, 0, 0);
    rim.rotation.z = Math.PI / 2;
    wheel.add(rim);

    const hub = cyl(0.022, 0.022, 0.03, 10, brass, 0, 0, 0);
    hub.rotation.z = Math.PI / 2;
    wheel.add(hub);

    wheel.add(box(0.012, r * 1.82, 0.014, steel, 0, 0, 0));
    wheel.add(box(0.012, 0.014, r * 1.82, steel, 0, 0, 0));
    indRotor.add(wheel);
  }
  m.add(indRotor);

  return { group: m, rotor: indRotor };
}
