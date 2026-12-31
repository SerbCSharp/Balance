import * as THREE from "three";
import { box, cyl } from "../../meshPrimitives.js";
import { buildBlueprintGroup } from "../../builders/blueprintBuilder.js";

export function buildMedievalPier() {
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

    // Сигнальный портовый фонарь на краю пирса (префаб streetLantern)
    {
      prefab: "streetLantern",
      props: {
        x: -0.15,
        z: 2.18,
        baseY: 0.08,
        postH: 0.36,
        armX: 0.03,
        lanternX: 0.06,
        postColor: darkWood,
        emissiveColor: 0x8a5219,
      },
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
