import * as THREE from "three";
import { box } from "../meshPrimitives.js";
import { buildBlueprintGroup } from "../builders/blueprintBuilder.js";

export function buildBloomery(g) {
  const darkWood = 0x3d3126;
  const agedWood = 0x5c4a38;
  const weatheredTimber = 0x7a6248;
  const clayBody = 0xc29863;
  const bakedClay = 0x9c5234;
  const stoneTint = 0xb8b2a6;
  const stoneDark = 0x78736a;
  const yardGround = 0x7a6a58;
  const slagArea = 0x685b4c;
  const leatherDark = 0x3d3126;
  const leatherTan = 0x7a5638;
  const emberOrange = 0xd97706;
  const emberGold = 0xf59e0b;
  const fireOrange = 0xf97316;
  const fireGold = 0xfef08a;
  const iron = 0x262626;
  const oreRust = 0x9c5234;
  const oreRich = 0xb35939;
  const coalAnthracite = 0x524e48;

  const fx = -0.08;
  const fz = -0.15;
  const mouthZ = fz + 0.184;

  const bx = -0.34;
  const bz = fz;

  const cx = -0.05;
  const cz = 0.28;

  const sx = 0.29;
  const sz = -0.11;

  const items = Array.of(
    // 1. Светлая земляно-шлаковая площадка плавильного двора (верх на y = 0.036)
    {
      box: [0.88, 0.03, 0.88],
      color: yardGround,
      pos: [0, 0.015, 0],
      surface: "soil",
    },
    {
      box: [0.82, 0.008, 0.82],
      color: slagArea,
      pos: [0, 0.034, 0],
      surface: "soil",
    },

    // 2. Каменное основание и глинобитная шахтная сыродутная печь (домница)
    {
      plinth: [0.4, 0.068, 0.4],
      color: stoneTint,
      capColor: stoneDark,
      pos: [fx, 0.07, fz],
      capH: 0.016,
      overhang: 0.012,
    },
    {
      cyl: [0.168, 0.182, 0.14, 14],
      color: stoneTint,
      pos: [fx, 0.174, fz],
    },
    {
      cyl: [0.138, 0.162, 0.18, 14],
      color: clayBody,
      pos: [fx, 0.334, fz],
    },
    {
      cyl: [0.165, 0.165, 0.014, 14],
      color: iron,
      pos: [fx, 0.252, fz],
    },
    {
      cyl: [0.115, 0.134, 0.17, 14],
      color: bakedClay,
      pos: [fx, 0.509, fz],
    },
    {
      cyl: [0.138, 0.138, 0.014, 14],
      color: iron,
      pos: [fx, 0.428, fz],
    },

    // Верхний колошник загрузки руды и угля с накрывочным кольцом и устьем
    {
      cyl: [0.128, 0.118, 0.048, 14],
      color: clayBody,
      pos: [fx, 0.618, fz],
    },
    {
      cyl: [0.136, 0.136, 0.016, 14],
      color: stoneDark,
      pos: [fx, 0.646, fz],
    },
    {
      cyl: [0.086, 0.086, 0.01, 14],
      color: 0x0f172a,
      pos: [fx, 0.656, fz],
    },

    // Прямоугольное чело топки I эпохи в тон нижнего каменного кольца горна (stoneTint)
    {
      box: [0.026, 0.076, 0.044],
      color: stoneTint,
      pos: [fx - 0.054, 0.142, mouthZ],
    },
    {
      box: [0.026, 0.076, 0.044],
      color: stoneTint,
      pos: [fx + 0.054, 0.142, mouthZ],
    },
    {
      box: [0.138, 0.026, 0.048],
      color: stoneTint,
      pos: [fx, 0.193, mouthZ],
    },
    {
      box: [0.082, 0.076, 0.028],
      color: emberOrange,
      emissive: emberGold,
      pos: [fx, 0.142, mouthZ - 0.002],
    },

    // Каменный жёлоб и застывшая лепёшка шлака перед грудью печи
    {
      box: [0.11, 0.016, 0.11],
      color: stoneDark,
      pos: [fx, 0.044, mouthZ + 0.075],
      surface: "stone",
    },
    {
      cyl: [0.044, 0.054, 0.02, 10],
      color: 0x524e48,
      pos: [fx, 0.056, mouthZ + 0.085],
    },

    // 3. Неподвижная станина дутьевых мехов, фурма и кожаная гармошка
    {
      box: [0.17, 0.055, 0.14],
      color: agedWood,
      pos: [bx, 0.062, bz],
      surface: "wood",
    },
    {
      cyl: [0.014, 0.02, 0.14, 8],
      color: bakedClay,
      pos: [fx - 0.175, 0.128, bz],
      rot: [0, 0, Math.PI / 2],
    },
    {
      box: [0.16, 0.016, 0.13],
      color: darkWood,
      pos: [bx, 0.098, bz],
    },
    {
      box: [0.14, 0.042, 0.115],
      color: leatherTan,
      pos: [bx, 0.123, bz],
    },

    // 4. Колода для обжима раскалённой крицы, молот и кадка с водой (префаб buildBarrel)
    {
      cyl: [0.078, 0.088, 0.13, 10],
      color: agedWood,
      pos: [cx, 0.1, cz],
    },
    {
      cyl: [0.082, 0.082, 0.012, 10],
      color: darkWood,
      pos: [cx, 0.155, cz],
    },
    {
      box: [0.075, 0.042, 0.068],
      color: fireOrange,
      emissive: fireGold,
      pos: [cx - 0.01, 0.186, cz],
    },
    {
      box: [0.05, 0.025, 0.048],
      color: fireGold,
      emissive: fireOrange,
      pos: [cx - 0.01, 0.21, cz],
    },
    {
      box: [0.085, 0.011, 0.011],
      color: darkWood,
      pos: [cx + 0.03, 0.172, cz + 0.045],
    },
    {
      box: [0.024, 0.022, 0.036],
      color: iron,
      pos: [cx + 0.062, 0.176, cz + 0.045],
    },
    {
      prefab: "barrel",
      props: {
        x: 0.13,
        baseY: 0.036,
        z: 0.29,
        radius: 0.046,
        height: 0.105,
        woodColor: agedWood,
      },
    },
    {
      cyl: [0.039, 0.039, 0.008, 10],
      color: 0x2b6cb0,
      pos: [0.13, 0.142, 0.29],
    },

    // 5. Компактный навес с тёсовой крышей (префаб buildTimberRoof) и закромами руды и древесного угля
    ...Array.of(sx - 0.1, sx + 0.1).flatMap((dx) =>
      Array.of(sz - 0.21, sz + 0.21).map((dz) => ({
        box: [0.024, 0.28, 0.024],
        color: darkWood,
        pos: [dx, 0.175, dz],
      })),
    ),
    {
      prefab: "timberRoof",
      props: {
        spanX: 0.26,
        height: 0.095,
        lengthZ: 0.48,
        ridgeRadius: 0.014,
        bargeThickness: 0.015,
        bargeDepth: 0.013,
        x: sx,
        y: 0.315,
        z: sz,
      },
    },
    {
      box: [0.17, 0.065, 0.18],
      color: agedWood,
      pos: [sx, 0.068, sz - 0.11],
      surface: "wood",
    },
    {
      box: [0.13, 0.048, 0.14],
      color: oreRust,
      pos: [sx, 0.112, sz - 0.11],
      surface: "soil",
    },
    {
      box: [0.085, 0.035, 0.09],
      color: oreRich,
      pos: [sx, 0.145, sz - 0.11],
      surface: "soil",
    },
    {
      box: [0.17, 0.065, 0.18],
      color: darkWood,
      pos: [sx, 0.068, sz + 0.11],
      surface: "wood",
    },
    {
      box: [0.13, 0.048, 0.14],
      color: coalAnthracite,
      pos: [sx, 0.112, sz + 0.11],
      surface: "soil",
    },
    {
      box: [0.085, 0.032, 0.09],
      color: 0x635e57,
      pos: [sx, 0.142, sz + 0.11],
      surface: "soil",
    },

    // Куча обожжённой руды и мешок древесного угля слева спереди
    {
      box: [0.18, 0.045, 0.16],
      color: oreRust,
      pos: [-0.28, 0.058, 0.24],
      surface: "soil",
    },
    {
      box: [0.11, 0.035, 0.1],
      color: oreRich,
      pos: [-0.28, 0.092, 0.24],
      surface: "soil",
    },
    {
      prefab: "grainSack",
      props: {
        x: -0.22,
        baseY: 0.036,
        z: 0.36,
        radiusTop: 0.036,
        radiusBot: 0.044,
        height: 0.092,
      },
    },
  );

  buildBlueprintGroup(items, g);

  // Живая анимация: верхняя крышка дутьевых мехов с рычагом
  const rotor = new THREE.Group();
  rotor.position.set(bx, 0.166, bz);
  rotor.add(box(0.16, 0.016, 0.13, leatherDark, 0, 0, 0));
  rotor.add(box(0.08, 0.012, 0.014, weatheredTimber, -0.095, 0.006, 0));
  g.add(rotor);
  g.userData.rotor = rotor;
  g.userData.rotorAxis = "y";
  g.userData.rotorMode = "reciprocating";
  g.userData.rotorAmp = 0.01;

  g.userData.chimneys = Array.of({ x: fx, y: 0.68, z: fz, color: "dark" });
  g.userData.sparks = Array.of({
    x: cx - 0.01,
    y: 0.22,
    z: cz,
    spread: 0.03,
    height: 0.18,
  });

  return 0.78;
}
