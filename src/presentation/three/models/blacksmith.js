import * as THREE from "three";
import { box, cyl, cone, pitchedRoof, romanArch } from "../meshPrimitives.js";
import { buildBlueprintGroup } from "../builders/blueprintBuilder.js";
import { buildGrindstone } from "../prefabs/era1Prefabs.js";
import {
  buildCornerQuoins,
  buildCoppiRoof,
  buildDormerWindow,
  buildEra2Chimney,
  buildGuildSign,
  buildArchedFirebox,
} from "../prefabs/era2Prefabs.js";

function buildMedievalBlacksmith() {
  const darkWood = 0x3d3126;
  const agedWood = 0x5c4a38;
  const weatheredTimber = 0x7a6248;
  const clayPlaster = 0xd4c7b0;
  const clayPlasterSide = 0xc2b297;
  const stoneTint = 0xb8b2a6;
  const stoneDark = 0x78736a;
  const yardGround = 0x6e6254;
  const forgePad = 0x5c5349;
  const leatherTan = 0x7a5638;
  const fireOrange = 0xf97316;
  const fireGold = 0xfef08a;
  const iron = 0x262626;
  const steel = 0x525760;
  const coalAnthracite = 0x524e48;

  const bx = -0.14;
  const bz = -0.12;
  const bw = 0.5;
  const bd = 0.48;
  const frontZ = bz + bd / 2;

  const fx = -0.245;
  const fz = -0.15;
  const forgeFrontZ = fz + 0.12;

  const ax = 0.04;
  const az = 0.22;

  const grindX = 0.31;
  const grindZ = 0.28;

  const items = Array.of(
    // 1. Утоптанный земляно-шлаковый двор кузницы (верх на y = 0.036)
    {
      box: [0.9, 0.03, 0.9],
      color: yardGround,
      pos: [0, 0.015, 0],
      surface: "soil",
    },
    {
      box: [0.82, 0.01, 0.82],
      color: forgePad,
      pos: [0, 0.035, 0],
      surface: "soil",
    },

    // 2. Каменный фундамент с контрфорсами и полуоткрытый сруб кузницы
    {
      prefab: "stoneFoundation",
      props: {
        w: bw,
        h: 0.1,
        d: bd,
        x: bx,
        y: 0.09,
        z: bz,
        capH: 0.018,
        overhang: 0.01,
        buttressW: 0.044,
        buttressD: 0.05,
      },
    },
    {
      box: [bw, 0.28, 0.045],
      color: clayPlaster,
      pos: [bx, 0.28, bz - bd / 2 + 0.022],
      surface: "plaster",
    },
    {
      box: [0.045, 0.28, bd - 0.045],
      color: clayPlasterSide,
      pos: [bx - bw / 2 + 0.022, 0.28, bz + 0.0225],
      surface: "plaster",
    },
    {
      box: [0.032, 0.28, 0.032],
      color: darkWood,
      pos: [bx - bw / 2 + 0.013, 0.28, bz - bd / 2 + 0.013],
    },
    {
      box: [0.032, 0.28, 0.032],
      color: darkWood,
      pos: [bx + bw / 2 - 0.013, 0.28, bz - bd / 2 + 0.013],
    },
    {
      box: [0.032, 0.28, 0.032],
      color: darkWood,
      pos: [bx - bw / 2 + 0.013, 0.28, frontZ - 0.013],
    },
    {
      box: [0.032, 0.28, 0.032],
      color: darkWood,
      pos: [bx + 0.02, 0.28, frontZ - 0.013],
    },
    {
      box: [0.032, 0.28, 0.032],
      color: darkWood,
      pos: [bx + bw / 2 - 0.013, 0.28, frontZ - 0.013],
    },
    {
      box: [bw + 0.028, 0.024, bd + 0.028],
      color: darkWood,
      pos: [bx, 0.428, bz],
    },

    // Крутая тёсовая крыша (префаб buildTimberRoof)
    {
      prefab: "timberRoof",
      props: {
        spanX: bw + 0.1,
        height: 0.29,
        lengthZ: bd + 0.08,
        gableInsetX: 0.05,
        gableInsetZ: 0.05,
        ridgeRadius: 0.016,
        x: bx,
        y: 0.44,
        z: bz,
      },
    },

    // 3. Каменный подиум горна с глинобитным устьем, зонтом и дымоходом (префаб clayFirebox)
    {
      plinth: [0.22, 0.15, 0.24],
      color: stoneTint,
      capColor: stoneDark,
      pos: [fx, 0.115, fz],
      capH: 0.022,
      overhang: 0.012,
    },
    {
      prefab: "clayFirebox",
      props: {
        x: fx,
        y: 0.236,
        z: forgeFrontZ,
        openingW: 0.088,
        openingH: 0.068,
        pillarW: 0.024,
        depth: 0.038,
        wallColor: clayPlaster,
        lintelColor: clayPlasterSide,
        surface: "plaster",
      },
    },

    {
      box: [0.22, 0.18, 0.22],
      color: clayPlaster,
      pos: [fx, 0.365, fz],
      surface: "plaster",
    },
    {
      prefab: "era1Chimney",
      props: {
        tiers: Array.of({
          size: [0.15, 0.34, 0.15],
          color: clayPlaster,
          pos: [fx, 0.625, fz],
          surface: "plaster",
        }),
        capSize: [0.175, 0.026, 0.175],
        capPos: [fx, 0.805, fz],
        flueSize: [0.105, 0.01, 0.105],
        fluePos: [fx, 0.822, fz],
      },
    },

    // Кожаные клиновидные дутьевые меха справа от горна
    {
      box: [0.13, 0.05, 0.12],
      color: agedWood,
      pos: [fx + 0.195, 0.145, fz],
      surface: "wood",
    },
    {
      box: [0.11, 0.032, 0.1],
      color: leatherTan,
      pos: [fx + 0.195, 0.182, fz],
    },
    {
      box: [0.13, 0.014, 0.12],
      color: darkWood,
      pos: [fx + 0.195, 0.204, fz],
    },

    // 4. Двурогая наковальня на окованной дубовой колоде с раскалённой полосой и молотом
    {
      cyl: [0.08, 0.09, 0.135, 10],
      color: agedWood,
      pos: [ax, 0.105, az],
    },
    {
      cyl: [0.084, 0.084, 0.013, 10],
      color: iron,
      pos: [ax, 0.072, az],
    },
    {
      cyl: [0.084, 0.084, 0.013, 10],
      color: iron,
      pos: [ax, 0.142, az],
    },
    { box: [0.11, 0.024, 0.075], color: iron, pos: [ax, 0.184, az] },
    { box: [0.068, 0.036, 0.048], color: steel, pos: [ax, 0.214, az] },
    { box: [0.145, 0.034, 0.058], color: iron, pos: [ax, 0.248, az] },
    {
      cone: [0.026, 0.07, 10],
      color: steel,
      pos: [ax + 0.1, 0.248, az],
      rot: [0, 0, -Math.PI / 2],
    },
    {
      box: [0.085, 0.012, 0.022],
      color: fireOrange,
      emissive: fireGold,
      pos: [ax - 0.01, 0.271, az],
    },
    {
      box: [0.082, 0.01, 0.01],
      color: darkWood,
      pos: [ax - 0.02, 0.272, az + 0.02],
    },
    {
      box: [0.022, 0.02, 0.034],
      color: iron,
      pos: [ax + 0.012, 0.276, az + 0.02],
    },

    // 5. Дубовая кадка закалки с водой (префаб buildBarrel с fillColor)
    {
      prefab: "barrel",
      props: {
        x: -0.22,
        baseY: 0.036,
        z: 0.24,
        radius: 0.056,
        height: 0.125,
        woodColor: agedWood,
        fillColor: 0x2b6cb0,
      },
    },

    // Стойка с готовыми коваными изделиями (справа)
    {
      box: [0.16, 0.018, 0.11],
      color: darkWood,
      pos: [0.27, 0.045, -0.04],
      surface: "wood",
    },
    { box: [0.018, 0.21, 0.018], color: darkWood, pos: [0.21, 0.15, -0.04] },
    { box: [0.018, 0.21, 0.018], color: darkWood, pos: [0.33, 0.15, -0.04] },
    { box: [0.15, 0.016, 0.016], color: darkWood, pos: [0.27, 0.24, -0.04] },
    { box: [0.028, 0.075, 0.008], color: steel, pos: [0.24, 0.19, -0.04] },
    { box: [0.024, 0.065, 0.008], color: iron, pos: [0.3, 0.195, -0.04] },

    // Закром с древесным углём (слева спереди)
    {
      box: [0.15, 0.075, 0.13],
      color: agedWood,
      pos: [-0.35, 0.072, 0.28],
      surface: "wood",
    },
    {
      box: [0.125, 0.035, 0.105],
      color: coalAnthracite,
      pos: [-0.35, 0.115, 0.28],
      surface: "soil",
    },
  );

  const m = buildBlueprintGroup(items);

  // Живая анимация: точильный круг на деревянной станине (префаб buildGrindstone)
  const grind = buildGrindstone({
    x: grindX,
    z: grindZ,
    baseY: 0.036,
    pedestalW: 0.13,
    pedestalH: 0.085,
    pedestalD: 0.09,
    postH: 0.095,
    wheelRadius: 0.072,
    wheelWidth: 0.024,
    axleLen: 0.16,
    axleOffsetX: 0.01,
    crankX: 0.084,
    handleX: 0.107,
    woodColor: agedWood,
    postColor: darkWood,
    stoneColor: stoneTint,
    handleColor: weatheredTimber,
  });
  m.add(grind.group);

  return { group: m, rotor: grind.rotor };
}

function buildRenaissanceBlacksmith() {
  // Архитектура II эпохи (Ренессанс — Городская гильдейская кузница и инструментальная мастерская XVI века)
  const m = new THREE.Group();
  const darkStone = 0x475569;
  const lightStone = 0x94a3b8;
  const travertine = 0xcbd5e1;
  const marbleWhite = 0xf8fafc;
  const brick = 0x991b1b;
  const darkBrick = 0x7f1d1d;
  const limePlaster = 0xfef3c7;
  const coppiTile = 0xb91c1c;
  const coppiDark = 0x991b1b;
  const darkWood = 0x451a03;
  const oakWood = 0x78350f;
  const warmTimber = 0x92400e;
  const leatherTan = 0x7a5638;
  const fireOrange = 0xf97316;
  const fireGold = 0xfef08a;
  const iron = 0x1e293b;
  const steel = 0x64748b;
  const brass = 0xd97706;
  const coalBlack = 0x1e293b;

  // 1. Булыжная городская площадка кузнечного двора с каменным поребриком
  m.add(box(0.92, 0.03, 0.92, darkStone, 0, 0.015, 0));
  m.add(box(0.84, 0.01, 0.84, lightStone, 0, 0.035, 0));

  // 2. Каменно-кирпичный корпус гильдейской кузницы с широкой аркой ковочного зала (сзади)
  const bx = -0.06;
  const bz = -0.17;
  const bw = 0.64;
  const bd = 0.42;
  const frontZ = bz + bd / 2;

  // Цоколь, задняя и боковые стены (боковые стыкуются с передними пилонами без наложения граней)
  m.add(box(bw + 0.04, 0.05, bd + 0.04, darkStone, bx, 0.065, bz));
  m.add(box(bw, 0.27, 0.045, limePlaster, bx, 0.225, bz - bd / 2 + 0.022));
  for (const sx of Array.of(bx - bw / 2 + 0.026, bx + bw / 2 - 0.026)) {
    m.add(box(0.052, 0.27, bd - 0.045, limePlaster, sx, 0.225, bz - 0.0225));
  }

  m.add(
    buildCornerQuoins({
      x: bx,
      z: bz,
      halfW: bw / 2,
      halfD: bd / 2,
      startY: 0.13,
      rows: 3,
      stepY: 0.068,
      longSize: 0.068,
      shortSize: 0.048,
      outset: 0.008,
      color: travertine,
    }),
  );

  // Два широких открытых арочных проёма ковочного и слесарного залов на переднем фасаде
  const leftArchX = bx - 0.145;
  const rightArchX = bx + 0.145;
  for (const px of Array.of(bx - bw / 2 + 0.026, bx, bx + bw / 2 - 0.026)) {
    m.add(box(0.052, 0.27, 0.045, travertine, px, 0.225, frontZ - 0.0225));
  }
  for (const ax of Array.of(leftArchX, rightArchX)) {
    m.add(
      romanArch(
        0.095,
        0.024,
        0.045,
        limePlaster,
        ax,
        0.242,
        frontZ - 0.0225,
        marbleWhite,
      ),
    );
  }

  // Тёмный интерьер в глубине мастерской для контраста и глубины аркады
  m.add(box(bw - 0.11, 0.25, 0.02, 0x1e293b, bx, 0.215, bz - bd / 2 + 0.052));

  // Травертиновый карниз и черепичная кровля coppi со слуховым окном-люкарной и консолями
  m.add(box(bw + 0.05, 0.028, bd + 0.05, travertine, bx, 0.374, bz));
  m.add(
    buildCoppiRoof({
      w: bw + 0.09,
      h: 0.23,
      d: bd + 0.08,
      x: bx,
      y: 0.388,
      z: bz,
      roofColor: coppiTile,
      ridgeColor: coppiDark,
      gableColor: limePlaster,
      consoleColor: darkWood,
      withGable: true,
      consolesZ: bd / 2 + 0.015,
      consoleXs: Array.of(bx - 0.24, bx - 0.08, bx + 0.08, bx + 0.24),
    }),
  );

  m.add(
    buildDormerWindow({
      x: bx + 0.12,
      y: 0.485,
      z: bz + 0.16,
      w: 0.105,
      h: 0.09,
      d: 0.095,
      wallColor: limePlaster,
      roofColor: coppiDark,
      trimColor: travertine,
    }),
  );

  // Цеховая вывеска гильдии кузнецов на кованом кронштейне слева от арки
  m.add(
    buildGuildSign({
      x: bx - bw / 2 - 0.035,
      y: 0.33,
      z: frontZ - 0.01,
      dir: -1,
      ironColor: iron,
      emblemColor: brass,
    }),
  );

  // 3. Кирпичный горн со сводчатой топкой, дутьевыми мехами и высокой трубой (слева от конька)
  const fx = bx - 0.15;
  const fz = bz - 0.04;
  m.add(box(0.2, 0.14, 0.2, brick, fx, 0.11, fz));
  m.add(box(0.22, 0.02, 0.22, travertine, fx, 0.19, fz));
  m.add(
    buildArchedFirebox({
      x: fx,
      z: fz + 0.092,
      baseY: 0.198,
      legH: 0.042,
      innerR: 0.038,
      archThick: 0.016,
      depth: 0.034,
      wallColor: brick,
      keystoneColor: travertine,
      pillarColor: brick,
      fireColor: fireOrange,
      fireEmissive: fireGold,
      emissiveIntensity: 0.55,
    }),
  );
  // Вытяжной зонт и кирпичная труба с левого ската крыши (x = -0.21, в стороне от конька)
  m.add(box(0.19, 0.12, 0.18, darkBrick, fx, 0.33, fz));
  m.add(
    buildEra2Chimney({
      x: fx,
      y: 0.58,
      z: fz,
      w: 0.135,
      h: 0.42,
      brickColor: darkBrick,
      trimColor: travertine,
    }),
  );

  // Клиновидные кожаные меха в правой арке цеха
  m.add(box(0.14, 0.045, 0.12, oakWood, bx + 0.12, 0.12, fz));
  m.add(box(0.12, 0.03, 0.1, leatherTan, bx + 0.12, 0.155, fz));
  m.add(box(0.14, 0.014, 0.12, darkWood, bx + 0.12, 0.175, fz));

  // 4. Ренессансная двурогая наковальня на окованной дубовой колоде перед левой аркой
  const ax = -0.2;
  const az = 0.16;
  m.add(cyl(0.072, 0.08, 0.125, 10, oakWood, ax, 0.102, az));
  for (const hy of Array.of(0.068, 0.138)) {
    m.add(cyl(0.076, 0.076, 0.012, 10, iron, ax, hy, az));
  }
  m.add(box(0.1, 0.022, 0.07, iron, ax, 0.175, az));
  m.add(box(0.064, 0.034, 0.046, steel, ax, 0.203, az));
  m.add(box(0.14, 0.032, 0.054, iron, ax, 0.236, az));
  const horn = cone(0.024, 0.068, 10, steel, ax + 0.095, 0.236, az);
  horn.rotation.z = -Math.PI / 2;
  m.add(horn);
  // Раскалённая стальная полоса и кузнечный ручник на наковальне
  m.add(box(0.08, 0.011, 0.02, fireOrange, ax - 0.01, 0.258, az, fireGold));
  m.add(box(0.078, 0.01, 0.01, darkWood, ax - 0.02, 0.259, az + 0.018));
  m.add(box(0.02, 0.018, 0.032, iron, ax + 0.01, 0.263, az + 0.018));

  // Закалочная дубовая кадка с водой и ларь с древесным углём слева спереди
  m.add(
    buildBlueprintGroup(
      Array.of({
        prefab: "barrel",
        props: {
          x: -0.35,
          baseY: 0.04,
          z: 0.16,
          radius: 0.048,
          height: 0.115,
          woodColor: oakWood,
          fillColor: 0x0284c7,
        },
      }),
    ),
  );

  m.add(box(0.16, 0.07, 0.13, oakWood, -0.33, 0.075, 0.32));
  m.add(box(0.135, 0.035, 0.105, coalBlack, -0.33, 0.115, 0.32));

  // 5. Ренессансный слесарный верстак с коваными стуловыми тисками и стойкой инструментов (справа спереди)
  const bxBench = 0.05;
  const bzBench = 0.29;
  m.add(box(0.24, 0.085, 0.14, oakWood, bxBench, 0.082, bzBench));
  m.add(box(0.26, 0.018, 0.16, darkWood, bxBench, 0.132, bzBench));

  // Кованые стуловые тиски на углу верстака (характерный инструмент XVI века)
  const viseX = bxBench - 0.095;
  const viseZ = bzBench + 0.078;
  m.add(box(0.018, 0.15, 0.018, iron, viseX, 0.115, viseZ));
  m.add(box(0.036, 0.042, 0.038, steel, viseX, 0.168, viseZ));
  m.add(box(0.052, 0.01, 0.01, brass, viseX + 0.02, 0.152, viseZ + 0.018));

  // Готовые клещи, циркули и молотки на верстаке
  m.add(box(0.075, 0.01, 0.022, steel, bxBench + 0.02, 0.146, bzBench));
  m.add(box(0.06, 0.014, 0.03, brass, bxBench + 0.085, 0.148, bzBench - 0.02));

  // 6. Живая анимация: точильный круг с ножным педальным приводом (справа спереди)
  const grind = buildGrindstone({
    x: 0.31,
    z: 0.27,
    baseY: 0.04,
    pedestalW: 0.13,
    pedestalH: 0.085,
    pedestalD: 0.09,
    postH: 0.095,
    wheelRadius: 0.072,
    wheelWidth: 0.024,
    axleLen: 0.16,
    axleOffsetX: 0.01,
    crankX: 0.084,
    handleX: 0.107,
    woodColor: oakWood,
    postColor: darkWood,
    stoneColor: travertine,
    handleColor: warmTimber,
  });
  m.add(grind.group);

  // Ножная педаль (подножка) и тяга к кривошипу точила
  const pedal = box(0.11, 0.012, 0.032, warmTimber, 0.33, 0.056, 0.335);
  pedal.rotation.z = -0.14;
  m.add(pedal);
  m.add(box(0.009, 0.14, 0.009, iron, 0.394, 0.135, 0.31));

  // Витринная стойка готовых кованых инструментов гильдии справа
  m.add(box(0.14, 0.018, 0.12, darkWood, 0.33, 0.049, 0.02));
  for (const dz of Array.of(-0.02, 0.06)) {
    m.add(box(0.018, 0.21, 0.018, darkWood, 0.33, 0.155, dz));
  }
  m.add(box(0.016, 0.016, 0.12, darkWood, 0.33, 0.245, 0.02));
  m.add(box(0.008, 0.075, 0.026, steel, 0.33, 0.195, 0.0));
  m.add(box(0.008, 0.068, 0.024, brass, 0.33, 0.198, 0.04));

  return { group: m, rotor: grind.rotor };
}

function buildIndustrialBlacksmith() {
  const m = new THREE.Group();
  const brick = 0x991b1b;
  const darkBrick = 0x7f1d1d;
  const stone = 0x64748b;
  const steel = 0x334155;
  const iron = 0x1e293b;
  const brass = 0xd97706;
  const fireOrange = 0xf97316;
  const fireGold = 0xfef08a;
  m.add(box(0.88, 0.03, 0.88, stone, 0, 0.015, 0));
  m.add(box(0.82, 0.06, 0.78, 0x475569, 0, 0.055, -0.02));
  m.add(box(0.62, 0.44, 0.56, brick, -0.1, 0.3, -0.1));
  for (const dx of Array.of(-0.39, -0.1, 0.19)) {
    m.add(box(0.045, 0.46, 0.59, darkBrick, dx, 0.3, -0.1));
  }
  m.add(pitchedRoof(0.68, 0.24, 0.62, steel, -0.1, 0.52, -0.1));
  m.add(box(0.32, 0.06, 0.16, iron, -0.1, 0.76, -0.1));
  m.add(pitchedRoof(0.36, 0.05, 0.18, 0x94a3b8, -0.1, 0.79, -0.1));
  m.add(box(0.24, 0.25, 0.03, iron, -0.22, 0.21, 0.185));
  m.add(box(0.16, 0.17, 0.025, fireOrange, -0.22, 0.19, 0.195, fireGold));
  for (const dx of Array.of(0.02, 0.14)) {
    m.add(box(0.08, 0.12, 0.025, 0xfef08a, dx, 0.34, 0.185, 0xf59e0b));
  }
  m.add(box(0.18, 0.34, 0.18, darkBrick, 0.31, 0.25, -0.24));
  m.add(cyl(0.045, 0.065, 0.72, 10, brick, 0.31, 0.76, -0.24));
  m.add(cyl(0.07, 0.07, 0.03, 10, iron, 0.31, 1.12, -0.24));
  m.add(box(0.04, 0.34, 0.04, steel, 0.26, 0.25, 0.08));
  m.add(box(0.04, 0.34, 0.04, steel, 0.38, 0.25, 0.08));
  m.add(box(0.18, 0.05, 0.08, iron, 0.32, 0.42, 0.08));
  m.add(box(0.11, 0.08, 0.07, steel, 0.32, 0.12, 0.08));
  m.add(box(0.07, 0.08, 0.06, brass, 0.32, 0.26, 0.08));
  m.add(cyl(0.07, 0.075, 0.12, 10, 0x78350f, -0.12, 0.14, 0.3));
  m.add(box(0.15, 0.05, 0.06, iron, -0.12, 0.22, 0.3));
  m.add(box(0.09, 0.015, 0.03, fireOrange, -0.12, 0.25, 0.3, fireGold));
  const indRotor = new THREE.Group();
  indRotor.position.set(0.16, 0.21, 0.31);
  const fly = cyl(0.085, 0.085, 0.02, 14, iron, 0, 0, 0);
  fly.rotation.z = Math.PI / 2;
  indRotor.add(fly);
  indRotor.add(box(0.024, 0.15, 0.02, brass, 0, 0, 0));
  indRotor.add(box(0.024, 0.02, 0.15, brass, 0, 0, 0));
  m.add(indRotor);
  m.add(box(0.05, 0.14, 0.07, steel, 0.12, 0.15, 0.31));
  return { group: m, rotor: indRotor };
}
function buildModernBlacksmith() {
  const m = new THREE.Group();
  const concrete = 0x64748b;
  const wallLight = 0xf8fafc;
  const accentBlue = 0x0284c7;
  const steel = 0x334155;
  const iron = 0x1e293b;
  const amber = 0xf59e0b;
  m.add(box(0.88, 0.03, 0.88, concrete, 0, 0.015, 0));
  m.add(box(0.82, 0.05, 0.78, 0x94a3b8, 0, 0.05, -0.02));
  m.add(box(0.64, 0.46, 0.58, wallLight, -0.09, 0.3, -0.1));
  m.add(box(0.66, 0.04, 0.6, accentBlue, -0.09, 0.52, -0.1));
  for (const dx of Array.of(-0.39, -0.09, 0.21)) {
    m.add(box(0.03, 0.48, 0.62, steel, dx, 0.3, -0.1));
  }
  m.add(pitchedRoof(0.7, 0.16, 0.64, steel, -0.09, 0.54, -0.1));
  m.add(box(0.28, 0.12, 0.025, 0xbae6fd, -0.2, 0.36, 0.195, 0x38bdf8));
  m.add(box(0.22, 0.26, 0.03, iron, 0.08, 0.2, 0.195));
  m.add(box(0.24, 0.025, 0.035, amber, 0.08, 0.34, 0.195));
  m.add(cyl(0.05, 0.06, 0.52, 12, steel, 0.32, 0.33, -0.22));
  m.add(cyl(0.058, 0.058, 0.025, 12, accentBlue, 0.32, 0.58, -0.22));
  m.add(box(0.18, 0.24, 0.16, accentBlue, 0.32, 0.19, 0.06));
  m.add(box(0.14, 0.11, 0.02, 0x0f172a, 0.32, 0.23, 0.145));
  m.add(box(0.11, 0.06, 0.024, 0x38bdf8, 0.32, 0.24, 0.15, 0x0284c7));
  m.add(box(0.11, 0.04, 0.11, iron, -0.14, 0.09, 0.31));
  const arm1 = box(0.035, 0.15, 0.035, amber, -0.14, 0.17, 0.31);
  arm1.rotation.z = -0.35;
  m.add(arm1);
  const arm2 = box(0.028, 0.13, 0.028, wallLight, -0.09, 0.26, 0.31);
  arm2.rotation.z = 0.65;
  m.add(arm2);
  m.add(box(0.13, 0.07, 0.11, steel, 0.03, 0.11, 0.31));
  m.add(box(0.07, 0.015, 0.05, 0x38bdf8, 0.03, 0.15, 0.31, 0x0284c7));
  return m;
}
export function buildBlacksmith(g) {
  const med = buildMedievalBlacksmith();
  const ren = buildRenaissanceBlacksmith();
  const ind = buildIndustrialBlacksmith();
  const mod = buildModernBlacksmith();
  ren.group.visible = false;
  ind.group.visible = false;
  mod.visible = false;
  const rotor = new THREE.Group();
  rotor.position.set(0, 0, 0);
  rotor.userData.subRotors = Array.of(med.rotor, ren.rotor, ind.rotor);
  g.add(rotor);
  g.userData.rotor = rotor;
  g.userData.rotorAxis = "x";
  g.add(med.group, ren.group, ind.group, mod);
  g.userData.eraModels = {
    medieval: med.group,
    renaissance: ren.group,
    industrial: ind.group,
    modern: mod,
  };
  g.userData.eraChimneys = {
    medieval: Array.of({ x: -0.245, y: 0.85, z: -0.15, color: "dark" }),
    renaissance: Array.of({ x: -0.21, y: 0.83, z: -0.21, color: "dark" }),
    industrial: Array.of({ x: 0.31, y: 1.16, z: -0.24, color: "dark" }),
    modern: Array.of({ x: 0.32, y: 0.62, z: -0.22, color: "light" }),
  };
  g.userData.eraSparks = {
    medieval: Array.of({
      x: 0.03,
      y: 0.28,
      z: 0.22,
      spread: 0.03,
      height: 0.18,
    }),
    renaissance: Array.of({
      x: -0.21,
      y: 0.27,
      z: 0.16,
      spread: 0.03,
      height: 0.18,
    }),
    industrial: Array.of({
      x: -0.22,
      y: 0.22,
      z: 0.21,
      spread: 0.04,
      height: 0.25,
    }),
    modern: Array.of(),
  };
  g.userData.chimneys = g.userData.eraChimneys.medieval;
  g.userData.sparks = g.userData.eraSparks.medieval;
  return 1.18;
}
