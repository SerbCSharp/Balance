import * as THREE from "three";
import { box, cyl, cone, pitchedRoof } from "../meshPrimitives.js";
import { buildBlueprintGroup } from "../builders/blueprintBuilder.js";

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
  const emberOrange = 0xd97706;
  const emberGold = 0xf59e0b;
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

  const fx = -0.22;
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
    // Глинобитные огнеупорные стены сзади и слева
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
    // Дубовые угловые и передние опорные стойки (вынесены наружу на 3 мм без Z-fighting)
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

    // 3. Каменный подиум горна с глинобитным устьем, зонтом и дымоходом
    {
      plinth: [0.24, 0.15, 0.24],
      color: stoneTint,
      capColor: stoneDark,
      pos: [fx, 0.115, fz],
      capH: 0.022,
      overhang: 0.012,
    },
    // Глинобитное чело горна (без «горизонтальных камней» над топкой)
    {
      box: [0.024, 0.068, 0.038],
      color: clayPlaster,
      pos: [fx - 0.058, 0.236, forgeFrontZ],
      surface: "plaster",
    },
    {
      box: [0.024, 0.068, 0.038],
      color: clayPlaster,
      pos: [fx + 0.058, 0.236, forgeFrontZ],
      surface: "plaster",
    },
    {
      box: [0.144, 0.024, 0.042],
      color: clayPlasterSide,
      pos: [fx, 0.282, forgeFrontZ],
      surface: "plaster",
    },
    {
      box: [0.092, 0.068, 0.026],
      color: emberOrange,
      emissive: emberGold,
      pos: [fx, 0.236, forgeFrontZ - 0.002],
    },

    // Глинобитный вытяжной зонт над горном и дымоход (префаб buildEra1Chimney)
    {
      box: [0.24, 0.18, 0.22],
      color: clayPlaster,
      pos: [fx, 0.365, fz],
      surface: "plaster",
    },
    {
      prefab: "era1Chimney",
      props: {
        tiers: Array.of({
          size: [0.16, 0.34, 0.16],
          color: clayPlaster,
          pos: [fx, 0.625, fz],
          surface: "plaster",
        }),
        capSize: [0.19, 0.028, 0.19],
        capPos: [fx, 0.805, fz],
        flueSize: [0.11, 0.01, 0.11],
        fluePos: [fx, 0.822, fz],
      },
    },

    // Кожаные клиновидные дутьевые меха справа от горна
    {
      box: [0.13, 0.05, 0.12],
      color: agedWood,
      pos: [fx + 0.19, 0.145, fz],
      surface: "wood",
    },
    {
      box: [0.11, 0.032, 0.1],
      color: leatherTan,
      pos: [fx + 0.19, 0.182, fz],
    },
    {
      box: [0.13, 0.014, 0.12],
      color: darkWood,
      pos: [fx + 0.19, 0.204, fz],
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

    // 5. Дубовая кадка закалки с водой (префаб buildBarrel)
    {
      prefab: "barrel",
      props: {
        x: -0.22,
        baseY: 0.036,
        z: 0.24,
        radius: 0.056,
        height: 0.125,
        woodColor: agedWood,
      },
    },
    {
      cyl: [0.048, 0.048, 0.008, 10],
      color: 0x2b6cb0,
      pos: [-0.22, 0.162, 0.24],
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

    // Тумба и стойки точильного круга (справа спереди)
    {
      box: [0.13, 0.085, 0.09],
      color: agedWood,
      pos: [grindX, 0.078, grindZ],
      surface: "wood",
    },
    {
      box: [0.018, 0.095, 0.024],
      color: darkWood,
      pos: [grindX - 0.052, 0.163, grindZ],
    },
    {
      box: [0.018, 0.095, 0.024],
      color: darkWood,
      pos: [grindX + 0.052, 0.163, grindZ],
    },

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

  // Живая анимация: точильный круг на деревянной станине
  const medRotor = new THREE.Group();
  medRotor.position.set(grindX, 0.198, grindZ);
  const grindDisc = cyl(0.072, 0.072, 0.024, 16, stoneTint, 0, 0, 0);
  grindDisc.rotation.z = Math.PI / 2;
  medRotor.add(grindDisc);
  const grindAxle = cyl(0.011, 0.011, 0.16, 8, iron, 0.01, 0, 0);
  grindAxle.rotation.z = Math.PI / 2;
  medRotor.add(grindAxle);
  medRotor.add(box(0.012, 0.042, 0.012, iron, 0.084, 0.016, 0));
  medRotor.add(box(0.034, 0.013, 0.013, weatheredTimber, 0.107, 0.031, 0));
  m.add(medRotor);

  return { group: m, rotor: medRotor };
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
  const ind = buildIndustrialBlacksmith();
  const mod = buildModernBlacksmith();
  ind.group.visible = false;
  mod.visible = false;
  const rotor = new THREE.Group();
  rotor.position.set(0, 0, 0);
  rotor.userData.subRotors = Array.of(med.rotor, ind.rotor);
  g.add(rotor);
  g.userData.rotor = rotor;
  g.userData.rotorAxis = "x";
  g.add(med.group, ind.group, mod);
  g.userData.eraModels = {
    medieval: med.group,
    industrial: ind.group,
    modern: mod,
  };
  g.userData.eraChimneys = {
    medieval: Array.of({ x: -0.22, y: 0.85, z: -0.15, color: "dark" }),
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
