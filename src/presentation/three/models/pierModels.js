import * as THREE from "three";
import { box, cyl, pitchedRoof } from "../meshPrimitives.js";
import { buildBlueprintGroup } from "../builders/blueprintBuilder.js";

export function buildMedievalPierModel() {
  const darkWood = 0x3d3126;
  const oakWood = 0x5c4a38;
  const warmTimber = 0x7a6248;
  const deckWood = 0x9c8770;
  const stoneGray = 0x78736a;
  const lightStone = 0xb8b2a6;
  const lightWall = 0xd4c7b0;
  const iron = 0x262626;
  const brass = 0xc98a2c;

  const wx = -0.18;
  const wz = -0.24;
  const cx = 0.25;
  const cz = -0.16;

  const pileZs = Array.of(0.08, 0.61, 1.14, 1.67, 2.2);
  const pileItems = pileZs.flatMap((dz) =>
    Array.of(
      {
        cyl: [0.03, 0.036, 0.38, 8],
        color: darkWood,
        pos: [-0.15, -0.11, dz],
      },
      {
        cyl: [0.03, 0.036, 0.38, 8],
        color: darkWood,
        pos: [0.15, -0.11, dz],
      },
      {
        box: [0.38, 0.026, 0.032],
        color: oakWood,
        pos: [0, 0.036, dz],
      },
    ),
  );

  const items = Array.of(
    // 1. Береговая каменная набережная с поребриком (верх на y = 0.045)
    {
      box: [0.88, 0.045, 0.48],
      color: stoneGray,
      pos: [0, 0.0225, -0.22],
      surface: "soil",
    },
    {
      box: [0.9, 0.018, 0.04],
      color: lightStone,
      pos: [0, 0.052, 0.01],
      surface: "soil",
    },

    // 2. Береговой фахверково-глинобитный пакгауз (префабы stoneFoundation, timberFrameBox, timberRoof)
    {
      prefab: "stoneFoundation",
      props: {
        w: 0.46,
        h: 0.05,
        d: 0.38,
        x: wx,
        y: 0.068,
        z: wz,
        capH: 0.014,
        overhang: 0.008,
        buttressW: 0.04,
        buttressD: 0.04,
      },
    },
    {
      prefab: "timberFrameBox",
      props: {
        w: 0.44,
        h: 0.3,
        d: 0.36,
        x: wx,
        y: 0.24,
        z: wz,
        wallSurface: "plaster",
        wallColor: lightWall,
        timberColor: darkWood,
        postSize: 0.03,
        withCenterPosts: true,
      },
    },
    {
      box: [0.465, 0.024, 0.385],
      color: darkWood,
      pos: [wx, 0.24, wz],
    },
    {
      prefab: "timberRoof",
      props: {
        spanX: 0.52,
        height: 0.24,
        lengthZ: 0.42,
        gableSurface: "plaster",
        gableInsetX: 0.06,
        gableInsetZ: 0.06,
        ridgeRadius: 0.015,
        x: wx,
        y: 0.398,
        z: wz,
      },
    },

    // Чердачный люк с кран-балкой на фронтоне пакгауза
    {
      box: [0.11, 0.11, 0.024],
      color: darkWood,
      pos: [wx, 0.48, wz + 0.205],
    },
    {
      box: [0.086, 0.086, 0.028],
      color: oakWood,
      pos: [wx, 0.48, wz + 0.208],
      surface: "wood",
    },
    {
      box: [0.028, 0.028, 0.14],
      color: darkWood,
      pos: [wx, 0.58, wz + 0.25],
    },

    // Окованная дверь на берегу и окно со ставнями на левом торце
    {
      prefab: "peasantDoor",
      props: {
        x: wx,
        y: 0.195,
        z: -0.445,
        w: 0.12,
        h: 0.21,
        frameColor: darkWood,
        plankColor: oakWood,
      },
    },
    {
      prefab: "peasantWindow",
      props: {
        x: wx - 0.222,
        y: 0.285,
        z: wz,
        w: 0.068,
        h: 0.068,
        rotY: -Math.PI / 2,
      },
    },

    // 3. Свайный деревянный пирс с дощатым настилом (до z = 2.28)
    ...pileItems,
    ...Array.of(1.3, 1.74, 2.16).map((dz) => ({
      cyl: [0.026, 0.03, 0.34, 8],
      color: warmTimber,
      pos: [0.215, -0.02, dz],
    })),
    {
      box: [0.4, 0.04, 2.28],
      color: deckWood,
      pos: [0, 0.065, 1.09],
      surface: "wood",
    },
    {
      box: [0.028, 0.03, 2.28],
      color: darkWood,
      pos: [-0.19, 0.095, 1.09],
    },
    {
      box: [0.028, 0.03, 2.28],
      color: darkWood,
      pos: [0.19, 0.095, 1.09],
    },
    ...Array.of(1.36, 1.76, 2.14).flatMap((dz) =>
      Array.of(
        {
          cyl: [0.026, 0.03, 0.09, 8],
          color: darkWood,
          pos: [-0.16, 0.13, dz],
        },
        {
          cyl: [0.026, 0.03, 0.09, 8],
          color: darkWood,
          pos: [0.16, 0.13, dz],
        },
      ),
    ),

    // Сигнальный портовый фонарь на краю пирса
    {
      box: [0.03, 0.36, 0.03],
      color: darkWood,
      pos: [-0.15, 0.26, 2.18],
    },
    {
      box: [0.08, 0.018, 0.018],
      color: iron,
      pos: [-0.12, 0.43, 2.18],
    },
    {
      box: [0.048, 0.062, 0.048],
      color: 0xe8b86b,
      emissive: 0x8a5219,
      pos: [-0.09, 0.385, 2.18],
    },

    // 4. Средневековый портовый кран с шатром на берегу
    {
      box: [0.24, 0.075, 0.24],
      color: oakWood,
      pos: [cx, 0.082, cz],
      surface: "wood",
    },
    {
      box: [0.056, 0.42, 0.056],
      color: darkWood,
      pos: [cx, 0.31, cz],
    },
    {
      box: [0.18, 0.22, 0.22],
      color: warmTimber,
      pos: [cx, 0.34, cz],
      surface: "wood",
    },
    {
      prefab: "timberRoof",
      props: {
        spanX: 0.21,
        height: 0.11,
        lengthZ: 0.25,
        ridgeRadius: 0.012,
        bargeThickness: 0.013,
        bargeDepth: 0.012,
        x: cx,
        y: 0.45,
        z: cz,
      },
    },

    // Стрела крана, укосина, тали и подвешенный купеческий тюк
    {
      box: [0.042, 0.042, 0.44],
      color: oakWood,
      pos: [cx, 0.54, cz + 0.18],
      rot: [-0.34, 0, 0],
    },
    {
      box: [0.03, 0.03, 0.24],
      color: warmTimber,
      pos: [cx, 0.43, cz + 0.12],
      rot: [-0.78, 0, 0],
    },
    {
      box: [0.012, 0.25, 0.012],
      color: iron,
      pos: [cx, 0.47, cz + 0.37],
    },
    {
      box: [0.11, 0.1, 0.11],
      color: brass,
      pos: [cx, 0.3, cz + 0.37],
      surface: "fabric",
    },
    {
      box: [0.118, 0.014, 0.118],
      color: darkWood,
      pos: [cx, 0.3, cz + 0.37],
    },

    // 5. Купеческие товары на пирсе: бочки с обручами и мешок зерна (префабы buildBarrel, buildGrainSack)
    {
      prefab: "barrel",
      props: {
        x: -0.1,
        baseY: 0.085,
        z: 0.22,
        radius: 0.042,
        height: 0.11,
        woodColor: oakWood,
      },
    },
    {
      prefab: "barrel",
      props: {
        x: -0.1,
        baseY: 0.085,
        z: 0.34,
        radius: 0.042,
        height: 0.11,
        woodColor: warmTimber,
      },
    },
    {
      prefab: "grainSack",
      props: {
        x: -0.09,
        baseY: 0.085,
        z: 0.52,
        radiusTop: 0.04,
        radiusBot: 0.046,
        height: 0.1,
        tieColor: oakWood,
      },
    },
  );

  const pier = buildBlueprintGroup(items);

  // Живая анимация: ступальное колесо портового крана (rotor)
  const medRotor = new THREE.Group();
  medRotor.position.set(cx + 0.105, 0.33, cz);
  const treadWheel = cyl(0.095, 0.095, 0.038, 14, deckWood, 0, 0, 0);
  treadWheel.rotation.z = Math.PI / 2;
  medRotor.add(treadWheel);
  const treadRim = cyl(0.105, 0.105, 0.018, 14, darkWood, 0, 0, 0);
  treadRim.rotation.z = Math.PI / 2;
  medRotor.add(treadRim);
  medRotor.add(box(0.042, 0.18, 0.016, darkWood, 0, 0, 0));
  medRotor.add(box(0.042, 0.016, 0.18, darkWood, 0, 0, 0));
  pier.add(medRotor);
  pier.userData.rotor = medRotor;

  return pier;
}

export function buildIndustrialPierModel() {
  const pier = new THREE.Group();
  const stoneQuay = 0x475569;
  const stoneTrim = 0x94a3b8;
  const brick = 0x991b1b;
  const darkBrick = 0x7f1d1d;
  const iron = 0x1e293b;
  const steel = 0x334155;
  const brass = 0xd97706;
  const timber = 0x78350f;

  pier.add(box(0.9, 0.07, 0.52, stoneQuay, 0, 0.035, -0.2));
  pier.add(box(0.92, 0.025, 0.54, stoneTrim, 0, 0.075, -0.2));

  pier.add(box(0.54, 0.34, 0.4, brick, -0.15, 0.25, -0.22));
  for (const dx of Array.of(-0.4, -0.15, 0.1)) {
    pier.add(box(0.045, 0.35, 0.43, darkBrick, dx, 0.25, -0.22));
  }
  pier.add(pitchedRoof(0.6, 0.2, 0.46, steel, -0.15, 0.42, -0.22));
  pier.add(box(0.28, 0.06, 0.12, iron, -0.15, 0.62, -0.22));

  pier.add(box(0.18, 0.22, 0.025, iron, -0.15, 0.19, -0.425));
  pier.add(box(0.16, 0.02, 0.03, brass, -0.15, 0.28, -0.425));
  pier.add(box(0.1, 0.11, 0.025, 0xfef08a, 0.125, 0.27, -0.22, 0xf59e0b));

  for (const dz of Array.of(0.18, 0.68, 1.18, 1.66)) {
    pier.add(box(0.46, 0.38, 0.18, stoneQuay, 0, -0.11, dz));
  }
  pier.add(box(0.5, 0.07, 1.76, stoneQuay, 0, 0.075, 0.84));
  pier.add(box(0.52, 0.022, 1.78, stoneTrim, 0, 0.115, 0.84));

  for (const dz of Array.of(0.35, 0.85, 1.35, 1.65)) {
    pier.add(box(0.035, 0.24, 0.06, timber, 0.265, 0.02, dz));
    pier.add(cyl(0.024, 0.03, 0.08, 8, iron, 0.21, 0.16, dz));
    pier.add(cyl(0.032, 0.032, 0.015, 8, iron, 0.21, 0.2, dz));
  }

  for (const rx of Array.of(-0.14, 0.14)) {
    pier.add(box(0.018, 0.018, 1.64, iron, rx, 0.132, 0.86));
  }

  const craneZ = 0.78;
  for (const lx of Array.of(-0.14, 0.14)) {
    for (const lz of Array.of(craneZ - 0.13, craneZ + 0.13)) {
      pier.add(box(0.032, 0.26, 0.032, steel, lx, 0.26, lz));
    }
  }
  pier.add(box(0.34, 0.035, 0.32, iron, 0, 0.4, craneZ));
  pier.add(box(0.22, 0.16, 0.22, brick, -0.02, 0.495, craneZ - 0.02));
  pier.add(box(0.24, 0.02, 0.24, steel, -0.02, 0.58, craneZ - 0.02));
  pier.add(cyl(0.016, 0.02, 0.18, 8, iron, -0.08, 0.66, craneZ - 0.08));

  const boom = box(0.045, 0.045, 0.56, brass, 0.11, 0.64, craneZ + 0.18);
  boom.rotation.x = -0.52;
  boom.rotation.y = 0.42;
  pier.add(boom);

  pier.add(box(0.012, 0.26, 0.012, iron, 0.23, 0.62, craneZ + 0.38));
  pier.add(box(0.13, 0.11, 0.13, timber, 0.23, 0.45, craneZ + 0.38));

  pier.add(box(0.22, 0.07, 0.18, stoneTrim, 0.27, 0.12, -0.18));
  pier.add(box(0.18, 0.06, 0.14, 0x18181b, 0.27, 0.17, -0.18));

  pier.add(box(0.16, 0.06, 0.24, stoneTrim, -0.14, 0.16, 0.24));
  pier.add(box(0.14, 0.05, 0.2, timber, -0.14, 0.21, 0.24));

  return pier;
}

export function buildModernPierModel() {
  const pier = new THREE.Group();
  const concrete = 0x94a3b8;
  const deckSlab = 0xcbd5e1;
  const wallWhite = 0xf8fafc;
  const blueAccent = 0x0284c7;
  const steel = 0x334155;
  const iron = 0x0f172a;
  const craneYellow = 0xeab308;
  pier.add(box(0.92, 0.08, 0.54, concrete, 0, 0.04, -0.2));
  pier.add(box(0.88, 0.02, 0.5, 0x475569, 0, 0.085, -0.2));
  pier.add(box(0.56, 0.36, 0.4, wallWhite, -0.15, 0.27, -0.22));
  pier.add(box(0.58, 0.045, 0.42, blueAccent, -0.15, 0.44, -0.22));
  pier.add(pitchedRoof(0.6, 0.12, 0.44, steel, -0.15, 0.465, -0.22));
  pier.add(box(0.2, 0.22, 0.025, steel, -0.15, 0.2, -0.425));
  pier.add(box(0.14, 0.1, 0.025, 0xbae6fd, 0.135, 0.32, -0.22, 0x38bdf8));
  for (const dz of Array.of(0.18, 0.68, 1.18, 1.66)) {
    pier.add(box(0.5, 0.38, 0.16, concrete, 0, -0.11, dz));
  }
  pier.add(box(0.54, 0.08, 1.78, concrete, 0, 0.08, 0.84));
  pier.add(box(0.56, 0.022, 1.8, deckSlab, 0, 0.125, 0.84));
  for (const dz of Array.of(0.35, 0.85, 1.35, 1.65)) {
    pier.add(box(0.04, 0.22, 0.07, iron, 0.285, 0.03, dz));
    pier.add(cyl(0.024, 0.028, 0.08, 8, craneYellow, 0.23, 0.17, dz));
  }
  for (const rx of Array.of(-0.16, 0.16)) {
    pier.add(box(0.02, 0.018, 1.66, iron, rx, 0.142, 0.86));
  }
  const craneZ = 0.82;
  for (const lx of Array.of(-0.16, 0.16)) {
    for (const lz of Array.of(craneZ - 0.14, craneZ + 0.14)) {
      pier.add(
        box(0.034, 0.32, 0.034, craneYellow, lx, 0.3, craneZ + (lz - craneZ)),
      );
    }
  }
  pier.add(box(0.38, 0.04, 0.34, steel, 0, 0.47, craneZ));
  pier.add(box(0.24, 0.17, 0.24, wallWhite, -0.02, 0.57, craneZ - 0.02));
  pier.add(box(0.11, 0.11, 0.1, 0xbae6fd, 0.08, 0.58, craneZ + 0.08, 0x38bdf8));
  const boom = box(0.048, 0.048, 0.62, craneYellow, 0.12, 0.76, craneZ + 0.18);
  boom.rotation.x = -0.58;
  boom.rotation.y = 0.4;
  pier.add(boom);
  pier.add(box(0.012, 0.28, 0.012, iron, 0.25, 0.74, craneZ + 0.4));
  pier.add(box(0.14, 0.11, 0.16, blueAccent, 0.25, 0.56, craneZ + 0.4));
  for (const rz of Array.of(-0.28, -0.1)) {
    pier.add(cyl(0.075, 0.075, 0.22, 12, wallWhite, 0.31, 0.2, rz));
    pier.add(cyl(0.078, 0.078, 0.022, 12, blueAccent, 0.31, 0.26, rz));
  }
  pier.add(cyl(0.016, 0.022, 0.68, 8, steel, 0.38, 0.42, 0.04));
  pier.add(box(0.1, 0.03, 0.04, 0xfef08a, 0.35, 0.75, 0.04, 0xf59e0b));
  return pier;
}
export function buildFuturisticPierModel() {
  const pier = new THREE.Group();
  const concrete = 0x94a3b8;
  const wallWhite = 0xf8fafc;
  const steel = 0x334155;
  const darkHull = 0x0f172a;
  const hydroCyan = 0x38bdf8;
  const deepCyan = 0x0284c7;
  pier.add(box(0.92, 0.08, 0.54, concrete, 0, 0.04, -0.2));
  pier.add(box(0.9, 0.02, 0.52, wallWhite, 0, 0.085, -0.2));
  pier.add(box(0.58, 0.38, 0.42, wallWhite, -0.14, 0.28, -0.22));
  pier.add(box(0.6, 0.045, 0.44, hydroCyan, -0.14, 0.455, -0.22, deepCyan));
  pier.add(box(0.22, 0.24, 0.026, darkHull, -0.14, 0.21, -0.435));
  pier.add(box(0.18, 0.11, 0.026, 0xbae6fd, 0.155, 0.34, -0.22, hydroCyan));
  for (const dz of Array.of(0.2, 0.72, 1.24, 1.72)) {
    pier.add(cyl(0.16, 0.2, 0.38, 16, steel, 0, -0.11, dz));
  }
  pier.add(box(0.56, 0.075, 1.84, wallWhite, 0, 0.08, 0.86));
  pier.add(box(0.03, 0.015, 1.8, hydroCyan, 0, 0.122, 0.86, deepCyan));
  for (const sx of Array.of(-0.265, 0.265)) {
    pier.add(box(0.025, 0.02, 1.82, hydroCyan, sx, 0.12, 0.86, deepCyan));
  }
  const gantryZ = 0.92;
  for (const lx of Array.of(-0.23, 0.23)) {
    for (const lz of Array.of(gantryZ - 0.16, gantryZ + 0.16)) {
      pier.add(box(0.038, 0.56, 0.038, steel, lx, 0.39, lz));
    }
  }
  pier.add(box(0.92, 0.055, 0.36, wallWhite, 0.16, 0.68, gantryZ));
  pier.add(box(0.94, 0.024, 0.38, hydroCyan, 0.16, 0.715, gantryZ, deepCyan));
  pier.add(box(0.18, 0.04, 0.24, darkHull, 0.42, 0.63, gantryZ));
  pier.add(box(0.14, 0.1, 0.2, hydroCyan, 0.42, 0.54, gantryZ, deepCyan));
  for (const rz of Array.of(-0.28, -0.08)) {
    pier.add(cyl(0.075, 0.075, 0.28, 16, wallWhite, 0.32, 0.23, rz));
    pier.add(cyl(0.08, 0.08, 0.025, 16, hydroCyan, 0.32, 0.31, rz, deepCyan));
  }
  pier.add(cyl(0.016, 0.024, 0.62, 12, steel, 0.36, 0.4, 0.1));
  pier.add(cyl(0.035, 0.035, 0.05, 12, hydroCyan, 0.36, 0.72, 0.1, deepCyan));
  return pier;
}
