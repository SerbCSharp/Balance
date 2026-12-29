import * as THREE from "three";
import {
  box,
  cyl,
  cone,
  pitchedRoof,
  stonePlinth,
  fenceBox,
} from "../meshPrimitives.js";
import { buildBlueprintGroup } from "../builders/blueprintBuilder.js";
import { buildEra1Chimney } from "../prefabs/era1Prefabs.js";
import {
  buildCoppiRoof,
  buildRenaissanceDoor,
  buildShutteredWindow,
} from "../prefabs/era2Prefabs.js";

const MEDIEVAL_VARIANTS = Array.of(
  {
    wallTint: 0xd4c7b0,
    thatchTint: 0xa69470,
    ridgeColor: 0x5c4a38,
    timberColor: 0x4f3f30,
    style: "cob",
    mirrorX: false,
    yardProp: "well",
  },
  {
    wallTint: 0x8c735b,
    thatchTint: 0x8f8063,
    ridgeColor: 0x45372a,
    timberColor: 0x5c4938,
    style: "log",
    mirrorX: true,
    yardProp: "woodpile",
  },
  {
    wallTint: 0xc2b297,
    thatchTint: 0xb39e74,
    ridgeColor: 0x544434,
    timberColor: 0x4a3b2c,
    style: "stone_base",
    mirrorX: false,
    yardProp: "haystack",
  },
);

const RENAISSANCE_VARIANTS = Array.of(
  {
    wallTint: 0xf4eee1,
    roofTint: 0xc85232,
    ridgeColor: 0x8a331c,
    timberColor: 0x5c3a21,
    shutterColor: 0x4d6b3c,
    mirrorX: false,
    yardProp: "well",
  },
  {
    wallTint: 0xefe3c8,
    roofTint: 0xb8482a,
    ridgeColor: 0x7c2d12,
    timberColor: 0x4a2e19,
    shutterColor: 0x8c4d1f,
    mirrorX: true,
    yardProp: "woodpile",
  },
  {
    wallTint: 0xf8f5ee,
    roofTint: 0x9e4229,
    ridgeColor: 0x6b2816,
    timberColor: 0x52341e,
    shutterColor: 0x3b5978,
    mirrorX: false,
    yardProp: "haystack",
  },
);

function buildMedievalPeasantHouse(seed = 0) {
  const variant = MEDIEVAL_VARIANTS[seed % MEDIEVAL_VARIANTS.length];
  const dir = variant.mirrorX ? -1 : 1;

  const darkWood = 0x3d3126;
  const agedWood = 0x5c4a38;
  const weatheredTimber = 0x735e48;
  const grassGreen = 0x89ab6c;
  const mudPathTint = 0x6e5c49;
  const soilTint = 0x59422c;

  const hx = -0.07 * dir;
  const hz = -0.11;
  const hw = 0.5;
  const hd = 0.4;
  const frontZ = hz + hd / 2;
  const doorX = hx - 0.11 * dir;

  const plinthH = variant.style === "stone_base" ? 0.075 : 0.052;
  const wallBaseY = 0.022 + plinthH;
  const wallH = 0.215;
  const wallCenterY = wallBaseY + wallH / 2;
  const isLogHouse = variant.style === "log";
  const roofBaseY = wallBaseY + wallH;

  const wallFrontSurfaceZ = isLogHouse ? frontZ + 0.025 : frontZ;
  const doorH = 0.165;
  const doorY = wallBaseY + doorH / 2;
  const winX = hx + 0.115 * dir;
  const outerWallSurfaceX = hx - (hw / 2 + (isLogHouse ? 0.025 : 0)) * dir;

  const shedW = 0.18;
  const shedD = 0.31;
  const shedX = hx + (hw / 2 + shedW / 2) * dir;
  const shedPostX = shedX + (shedW / 2 - 0.016) * dir;

  const shedLogs = Array.of();
  for (let row = 0; row < 3; row++) {
    for (let col = 0; col < 2; col++) {
      shedLogs.push(
        Array.of(
          shedX - 0.02 * dir + col * 0.042 * dir,
          0.042 + row * 0.034,
          hz,
        ),
      );
    }
  }

  const barrelX = hx + (hw / 2 + 0.038) * dir;
  const barrelZ = frontZ - 0.015;
  const gardenX = 0.15 * dir;

  const yardPropItem =
    variant.yardProp === "well"
      ? {
          prefab: "stoneWell",
          props: {
            x: -0.27 * dir,
            z: 0.26,
            size: 0.115,
            height: 0.072,
            baseY: 0.022,
            roofW: 0.145,
            roofH: 0.06,
            roofD: 0.125,
            postH: 0.11,
          },
        }
      : variant.yardProp === "haystack"
        ? {
            prefab: "haystack",
            props: {
              x: -0.28 * dir,
              z: 0.26,
              baseY: 0.022,
              radius: 0.078,
              bodyH: 0.105,
              coneH: 0.082,
              bodyColor: variant.thatchTint,
              coneColor: 0x998763,
            },
          }
        : {
            box: [0.13, 0.062, 0.095],
            pos: [-0.28 * dir, 0.053, 0.27],
            surface: "wood",
          };

  const fencePosts = Array.of(
    Array.of(-0.39, 0.14),
    Array.of(-0.39, 0.39),
    Array.of(-0.22, 0.39),
    Array.of(-0.04, 0.39),
    Array.of(0.16, 0.39),
    Array.of(0.39, 0.39),
    Array.of(0.39, 0.16),
  );
  const fenceSegments = Array.of(
    Array.of(0.2, 0, -0.3, 0.39),
    Array.of(0.45, 0, 0.17, 0.39),
    Array.of(0, 0.27, -0.39, 0.265),
    Array.of(0, 0.25, 0.39, 0.275),
  );

  const items = Array.of(
    {
      box: [0.88, 0.022, 0.88],
      color: grassGreen,
      pos: [0, 0.011, 0],
      surface: "soil",
    },
    {
      box: [hw + 0.09, 0.006, hd + 0.09],
      color: mudPathTint,
      pos: [hx, 0.024, hz],
      surface: "soil",
    },
    {
      box: [0.13, 0.006, 0.31],
      color: mudPathTint,
      pos: [doorX, 0.025, frontZ + 0.16],
      surface: "soil",
    },

    {
      prefab: "stoneFoundation",
      props: {
        w: hw,
        h: plinthH,
        d: hd,
        x: hx,
        y: 0.022 + plinthH / 2,
        z: hz,
        capH: 0.012,
        overhang: 0.008,
        buttressW: 0.036,
        buttressD: 0.036,
        buttressOffsetY: 0,
      },
    },

    isLogHouse
      ? {
          prefab: "logWalls",
          props: {
            w: hw - 0.008,
            h: wallH,
            d: hd - 0.008,
            x: hx,
            y: wallCenterY,
            z: hz,
            rows: 4,
            logRadius: 0.024,
            overhang: 0.064,
            coreColor: 0x3b3026,
            darkLogColor: agedWood,
            lightLogColor: weatheredTimber,
          },
        }
      : {
          box: [hw, wallH, hd],
          color: variant.wallTint,
          pos: [hx, wallCenterY, hz],
          surface: "plaster",
        },
    ...(!isLogHouse
      ? Array.of({
          box: [hw + 0.022, 0.02, hd + 0.022],
          color: variant.timberColor,
          pos: [hx, wallBaseY + wallH - 0.006, hz],
        })
      : Array.of()),

    {
      prefab: "thatchedRoof",
      props: {
        spanX: hw + 0.13,
        height: 0.34,
        lengthZ: hd + 0.11,
        wallW: hw - 0.006,
        wallD: hd - 0.006,
        gableSurface: isLogHouse ? "wood" : "plaster",
        ridgeColor: variant.ridgeColor,
        x: hx,
        y: roofBaseY,
        z: hz,
      },
    },
    {
      box: [0.056, 0.046, 0.016],
      color: darkWood,
      pos: [hx, roofBaseY + 0.16, frontZ + 0.004],
    },
    {
      box: [0.038, 0.03, 0.014],
      color: 0x171717,
      pos: [hx, roofBaseY + 0.16, frontZ + 0.008],
    },

    {
      prefab: "peasantDoor",
      props: {
        x: doorX,
        y: doorY,
        z: wallFrontSurfaceZ - 0.008,
        w: 0.114,
        h: doorH + 0.014,
        step: {
          w: 0.145,
          h: 0.026,
          d: 0.075,
          x: doorX,
          y: 0.035,
          z: wallFrontSurfaceZ + 0.038,
        },
      },
    },

    {
      prefab: "peasantWindow",
      props: {
        x: winX,
        y: wallBaseY + 0.12,
        z: wallFrontSurfaceZ,
        w: 0.056,
        h: 0.062,
      },
    },
    {
      prefab: "peasantWindow",
      props: {
        x: outerWallSurfaceX,
        y: wallBaseY + 0.12,
        z: hz,
        w: 0.056,
        h: 0.062,
        rotY: dir === 1 ? -Math.PI / 2 : Math.PI / 2,
      },
    },

    {
      prefab: "leanToShed",
      props: {
        posts: Array.of(
          Array.of(shedPostX, 0.112, hz - shedD / 2 + 0.018, 0.18),
          Array.of(shedPostX, 0.112, hz + shedD / 2 - 0.018, 0.18),
        ),
        roofSize: [shedW + 0.04, 0.028, shedD + 0.04],
        roofPos: [shedX + 0.012 * dir, 0.212, hz],
        roofRot: [0, 0, -0.26 * dir],
        roofSurface: "thatch",
      },
    },
    {
      prefab: "logPile",
      props: {
        logs: shedLogs,
        length: 0.23,
        radius: 0.017,
        barkColor: weatheredTimber,
        cutColor: 0xd6c7a9,
        segments: 7,
      },
    },

    {
      prefab: "barrel",
      props: {
        x: barrelX,
        baseY: 0.022,
        z: barrelZ,
        radius: 0.033,
        height: 0.078,
        hoopColor: darkWood,
        fillColor: 0x1d4ed8,
      },
    },

    {
      box: [0.32, 0.022, 0.22],
      color: soilTint,
      pos: [gardenX, 0.033, 0.25],
      surface: "soil",
    },
    { box: [0.28, 0.014, 0.032], color: 0x4d6b32, pos: [gardenX, 0.05, 0.185] },
    { box: [0.28, 0.014, 0.032], color: 0x4d6b32, pos: [gardenX, 0.05, 0.25] },
    { box: [0.28, 0.014, 0.032], color: 0x4d6b32, pos: [gardenX, 0.05, 0.315] },
    {
      cyl: [0.017, 0.02, 0.021, 8],
      color: 0x6b8e4e,
      pos: [gardenX - 0.08, 0.062, 0.185],
    },
    {
      cyl: [0.016, 0.019, 0.02, 8],
      color: 0x5a7a3e,
      pos: [gardenX + 0.02, 0.062, 0.185],
    },
    {
      cyl: [0.014, 0.016, 0.017, 8],
      color: 0xe7e2d5,
      pos: [gardenX - 0.06, 0.062, 0.25],
    },
    {
      cyl: [0.013, 0.015, 0.016, 8],
      color: 0xdcd5c4,
      pos: [gardenX + 0.06, 0.062, 0.25],
    },
    {
      cyl: [0.017, 0.02, 0.021, 8],
      color: 0x6b8e4e,
      pos: [gardenX - 0.02, 0.062, 0.315],
    },

    yardPropItem,
    ...(variant.yardProp === "woodpile"
      ? Array.of({
          cyl: [0.032, 0.038, 0.062, 8],
          color: agedWood,
          pos: [-0.28 * dir + 0.09 * dir, 0.053, 0.27],
        })
      : Array.of()),

    {
      prefab: "wattleFence",
      props: { posts: fencePosts, segments: fenceSegments },
    },
  );

  return buildBlueprintGroup(items);
}

function buildRenaissancePeasantHouse(seed = 0) {
  const variant = RENAISSANCE_VARIANTS[seed % RENAISSANCE_VARIANTS.length];
  const dir = variant.mirrorX ? -1 : 1;
  const root = new THREE.Group();
  const darkWood = 0x3b2414;
  const oakWood = 0x6b4226;
  const plankTint = 0xb08458;
  const stoneTint = 0xc4bfb6;
  const darkStone = 0x78736a;
  const brickTint = 0x993322;
  const grassGreen = 0x89ab6c;
  const soilTint = 0x59422c;
  const iron = 0x1e293b;
  root.add(box(0.88, 0.022, 0.88, grassGreen, 0, 0.011, 0, 0, "soil"));
  const hx = -0.07 * dir;
  const hz = -0.11;
  const hw = 0.52;
  const hd = 0.42;
  const frontZ = hz + hd / 2;
  const doorX = hx - 0.115 * dir;
  root.add(
    box(hw + 0.08, 0.008, hd + 0.08, 0xa8a29e, hx, 0.025, hz, 0, "stone"),
  );
  root.add(
    box(0.14, 0.008, 0.28, 0xb8b2a6, doorX, 0.026, frontZ + 0.14, 0, "stone"),
  );
  const plinthH = 0.074;
  root.add(
    stonePlinth(
      hw + 0.024,
      plinthH,
      hd + 0.024,
      stoneTint,
      darkStone,
      hx,
      0.022 + plinthH / 2,
      hz,
      0.014,
      0.008,
    ),
  );
  for (const dx of Array.of(-hw / 2 - 0.005, hw / 2 + 0.005)) {
    for (const dz of Array.of(-hd / 2 - 0.005, hd / 2 + 0.005)) {
      root.add(
        box(
          0.038,
          plinthH + 0.004,
          0.038,
          darkStone,
          hx + dx,
          0.022 + plinthH / 2,
          hz + dz,
        ),
      );
    }
  }
  const wallBaseY = 0.022 + plinthH;
  const wallH = 0.245;
  const wallCenterY = wallBaseY + wallH / 2;
  root.add(
    box(
      hw,
      wallH,
      hd,
      variant.wallTint,
      hx,
      wallCenterY,
      hz,
      0,
      "plaster_era2",
    ),
  );
  for (const dx of Array.of(-hw / 2 + 0.004, 0, hw / 2 - 0.004)) {
    for (const dz of Array.of(-hd / 2 + 0.004, hd / 2 - 0.004)) {
      root.add(
        box(
          0.024,
          wallH + 0.004,
          0.024,
          variant.timberColor,
          hx + dx,
          wallCenterY,
          hz + dz,
        ),
      );
    }
  }
  root.add(
    box(
      hw + 0.02,
      0.018,
      hd + 0.02,
      variant.timberColor,
      hx,
      wallBaseY + 0.009,
      hz,
    ),
  );
  root.add(
    box(
      hw + 0.024,
      0.022,
      hd + 0.024,
      variant.timberColor,
      hx,
      wallBaseY + wallH - 0.006,
      hz,
    ),
  );
  // Черепичная кровля coppi с тимпаном и чердачным окошком на фронтоне
  const roofBaseY = wallBaseY + wallH;
  root.add(
    buildCoppiRoof({
      w: hw + 0.11,
      h: 0.3,
      d: hd + 0.1,
      x: hx,
      y: roofBaseY,
      z: hz,
      roofColor: variant.roofTint,
      ridgeColor: variant.ridgeColor,
      gableColor: variant.wallTint,
      gableSurface: "plaster_era2",
      withGable: true,
    }),
  );
  const atticZ = hz + (hd + 0.1) / 2 - 0.004;
  root.add(box(0.054, 0.048, 0.014, darkWood, hx, roofBaseY + 0.115, atticZ));
  root.add(
    box(
      0.036,
      0.032,
      0.014,
      0xfef08a,
      hx,
      roofBaseY + 0.115,
      atticZ + 0.003,
      0xd97706,
    ),
  );
  // Кирпичный дымоход без каменного пояса и с широким низким устьем
  const chimX = hx + 0.14 * dir;
  const chimZ = hz - 0.05;
  root.add(
    buildEra1Chimney({
      tiers: Array.of({
        size: [0.092, 0.21, 0.092],
        color: brickTint,
        pos: [chimX, roofBaseY + 0.245, chimZ],
        surface: "plaster",
      }),
      capSize: [0.104, 0.014, 0.104],
      capPos: [chimX, roofBaseY + 0.354, chimZ],
      flueSize: [0.072, 0.006, 0.072],
      fluePos: [chimX, roofBaseY + 0.362, chimZ],
    }),
  );
  // Дверь главного дома со ступенями и козырьком (префаб buildRenaissanceDoor)
  const doorH = 0.185;
  const doorY = wallBaseY + doorH / 2;
  root.add(
    buildRenaissanceDoor({
      x: doorX,
      y: doorY,
      z: frontZ,
      w: 0.114,
      h: doorH,
      frameColor: darkWood,
      leafColor: plankTint,
      ironColor: iron,
    }),
  );
  root.add(
    stonePlinth(
      0.16,
      0.042,
      0.085,
      stoneTint,
      darkStone,
      doorX,
      0.043,
      frontZ + 0.046,
      0.01,
      0.006,
    ),
  );
  root.add(
    stonePlinth(
      0.16,
      0.022,
      0.045,
      0xd6d3cb,
      darkStone,
      doorX,
      0.033,
      frontZ + 0.102,
      0.008,
      0.005,
    ),
  );
  const doorCanopy = box(
    0.155,
    0.016,
    0.09,
    variant.roofTint,
    doorX,
    wallBaseY + doorH + 0.022,
    frontZ + 0.044,
    0,
    "terracotta_tile",
  );
  doorCanopy.rotation.x = 0.28;
  root.add(doorCanopy);
  // Окна со ставнями (префаб buildShutteredWindow)
  const winX = hx + 0.12 * dir;
  root.add(
    buildShutteredWindow({
      x: winX,
      y: wallBaseY + 0.135,
      z: frontZ,
      frameColor: darkWood,
      shutterColor: variant.shutterColor,
      sillColor: oakWood,
    }),
  );
  const outerWallX = hx - (hw / 2) * dir;
  root.add(
    buildShutteredWindow({
      x: outerWallX,
      y: wallBaseY + 0.135,
      z: hz,
      frameColor: darkWood,
      shutterColor: variant.shutterColor,
      sillColor: oakWood,
      rotY: dir === 1 ? -Math.PI / 2 : Math.PI / 2,
    }),
  );
  // Пристроенный сарай справа с дверью (префаб buildRenaissanceDoor)
  const shedW = 0.18;
  const shedD = 0.32;
  const shedX = hx + (hw / 2 + shedW / 2) * dir;
  root.add(
    box(
      shedW,
      0.19,
      shedD,
      variant.wallTint,
      shedX,
      0.117,
      hz,
      0,
      "plaster_era2",
    ),
  );
  root.add(
    buildRenaissanceDoor({
      x: shedX,
      y: 0.095,
      z: hz + shedD / 2 - 0.004,
      w: 0.082,
      h: 0.135,
      frameColor: darkWood,
      leafColor: oakWood,
      ironColor: iron,
    }),
  );
  const shedRoof = box(
    shedW + 0.038,
    0.022,
    shedD + 0.04,
    variant.roofTint,
    shedX + 0.01 * dir,
    0.225,
    hz,
    0,
    "terracotta_tile",
  );
  shedRoof.rotation.z = -0.25 * dir;
  root.add(shedRoof);
  const barrelX = hx + (hw / 2 + 0.038) * dir;
  const barrelZ = frontZ - 0.015;
  root.add(cyl(0.034, 0.031, 0.082, 10, oakWood, barrelX, 0.063, barrelZ));
  for (const hy of Array.of(0.044, 0.082)) {
    root.add(cyl(0.036, 0.036, 0.008, 10, iron, barrelX, hy, barrelZ));
  }
  const gardenX = 0.15 * dir;
  root.add(box(0.32, 0.022, 0.22, soilTint, gardenX, 0.033, 0.25, 0, "soil"));
  for (const gz of Array.of(0.185, 0.25, 0.315)) {
    root.add(box(0.28, 0.014, 0.032, 0x4d7c0f, gardenX, 0.05, gz));
  }
  for (const [ox, oz, col, r] of Array.of(
    Array.of(-0.08, 0.185, 0x84cc16, 0.021),
    Array.of(0.02, 0.185, 0x65a30d, 0.02),
    Array.of(-0.06, 0.25, 0xf97316, 0.023),
    Array.of(0.06, 0.25, 0xea580c, 0.02),
    Array.of(-0.02, 0.315, 0xe7e2d5, 0.016),
  )) {
    root.add(cyl(r * 0.85, r, r * 1.05, 8, col, gardenX + ox, 0.062, oz));
  }
  if (variant.yardProp === "well") {
    const wx = -0.29 * dir;
    const wz = 0.245;
    root.add(
      stonePlinth(
        0.108,
        0.075,
        0.108,
        stoneTint,
        darkStone,
        wx,
        0.059,
        wz,
        0.012,
        0.007,
      ),
    );
    root.add(cyl(0.038, 0.038, 0.008, 10, 0x0284c7, wx, 0.098, wz));
    root.add(
      pitchedRoof(
        0.135,
        0.058,
        0.12,
        variant.roofTint,
        wx,
        0.164,
        wz,
        "terracotta_tile",
      ),
    );
    for (const sx of Array.of(-0.042, 0.042)) {
      root.add(box(0.014, 0.108, 0.014, darkWood, wx + sx, 0.12, wz));
    }
    const roller = cyl(0.01, 0.01, 0.088, 8, oakWood, wx, 0.138, wz);
    roller.rotation.z = Math.PI / 2;
    root.add(roller);
  } else if (variant.yardProp === "haystack") {
    const sx = -0.29 * dir;
    const sz = 0.25;
    root.add(cyl(0.082, 0.082, 0.014, 10, darkWood, sx, 0.029, sz));
    root.add(cyl(0.07, 0.08, 0.105, 12, 0xc2a668, sx, 0.086, sz));
    root.add(cone(0.072, 0.082, 12, 0xa68c53, sx, 0.178, sz));
    root.add(cyl(0.008, 0.01, 0.24, 6, darkWood, sx, 0.145, sz));
  } else {
    const px = -0.29 * dir;
    const pz = 0.26;
    root.add(box(0.13, 0.07, 0.095, oakWood, px, 0.057, pz, 0, "wood"));
    root.add(
      cyl(0.032, 0.038, 0.065, 8, plankTint, px + 0.085 * dir, 0.054, pz),
    );
  }
  // Ренессансная ограда: каменный цоколь + дубовые столбики с дощатыми перекладинами
  const fencePosts = Array.of(
    Array.of(-0.39, 0.14),
    Array.of(-0.39, 0.39),
    Array.of(-0.22, 0.39),
    Array.of(-0.04, 0.39),
    Array.of(0.16, 0.39),
    Array.of(0.39, 0.39),
    Array.of(0.39, 0.16),
  );
  const fenceRails = Array.of(
    Array.of(0.17, 0, -0.305, 0.39),
    Array.of(0.43, 0, 0.175, 0.39),
    Array.of(0, 0.25, -0.39, 0.265),
    Array.of(0, 0.23, 0.39, 0.275),
  );
  for (const [w, d, fx, fz] of fenceRails) {
    const isX = w > 0;
    root.add(
      box(
        isX ? w + 0.02 : 0.028,
        0.024,
        isX ? 0.028 : d + 0.02,
        stoneTint,
        fx,
        0.034,
        fz,
        0,
        "stone",
      ),
    );
  }
  root.add(
    fenceBox(
      fencePosts,
      fenceRails,
      darkWood,
      plankTint,
      0.022,
      0.105,
      0.078,
      Array.of(0.064, 0.102),
      0.012,
    ),
  );
  return {
    group: root,
    chimneys: Array.of({
      x: chimX,
      y: roofBaseY + 0.38,
      z: chimZ,
      color: "light",
      scale: 0.5,
    }),
  };
}
export function buildPeasantHouse(g, seed = 0) {
  const medieval = buildMedievalPeasantHouse(seed);
  const ren = buildRenaissancePeasantHouse(seed);
  ren.group.visible = false;
  g.add(medieval, ren.group);
  g.userData.eraModels = {
    medieval,
    industrial: ren.group,
  };
  g.userData.eraChimneys = {
    medieval: Array.of(),
    industrial: ren.chimneys,
  };
  g.userData.chimneys = g.userData.eraChimneys.medieval;
  return 0.84;
}
