import * as THREE from "three";
import { fenceBox } from "../meshPrimitives.js";
import { buildBlueprintGroup } from "../builders/blueprintBuilder.js";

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

  const darkWood = 0x3b2414;
  const oakWood = 0x6b4226;
  const plankTint = 0xb08458;
  const stoneTint = 0xc4bfb6;
  const darkStone = 0x78736a;
  const brickTint = 0x993322;
  const travertine = 0xcbd5e1;
  const grassGreen = 0x89ab6c;
  const soilTint = 0x59422c;
  const iron = 0x1e293b;
  const hx = -0.07 * dir;
  const hz = -0.11;
  const hw = 0.52;
  const hd = 0.42;
  const frontZ = hz + hd / 2;
  const doorX = hx - 0.115 * dir;
  const plinthH = 0.074;
  const wallBaseY = 0.022 + plinthH;
  const wallH = 0.245;
  const wallCenterY = wallBaseY + wallH / 2;
  const roofBaseY = wallBaseY + wallH;
  const atticZ = hz + (hd + 0.1) / 2 - 0.004;
  const chimX = hx + 0.14 * dir;
  const chimZ = hz - 0.05;
  const doorH = 0.185;
  const doorY = wallBaseY + doorH / 2;
  const winX = hx + 0.12 * dir;
  const outerWallX = hx - (hw / 2) * dir;
  const shedW = 0.18;
  const shedD = 0.32;
  const shedX = hx + (hw / 2 + shedW / 2) * dir;
  const barrelX = hx + (hw / 2 + 0.038) * dir;
  const barrelZ = frontZ - 0.015;
  const gardenX = 0.15 * dir;
  const yardPropItems =
    variant.yardProp === "well"
      ? Array.of({
          prefab: "stoneWell",
          props: {
            x: -0.29 * dir,
            z: 0.245,
            size: 0.108,
            height: 0.075,
            baseY: 0.022,
            roofW: 0.135,
            roofH: 0.058,
            roofD: 0.12,
            roofColor: variant.roofTint,
            roofSurface: "terracotta_tile",
            postH: 0.108,
            withRoller: true,
          },
        })
      : variant.yardProp === "haystack"
        ? Array.of({
            prefab: "haystack",
            props: {
              x: -0.29 * dir,
              z: 0.25,
              baseY: 0.022,
              radius: 0.078,
              bodyH: 0.105,
              coneH: 0.082,
              bodyColor: 0xc2a668,
              coneColor: 0xa68c53,
            },
          })
        : Array.of(
            {
              box: [0.13, 0.07, 0.095],
              color: oakWood,
              pos: [-0.29 * dir, 0.057, 0.26],
              surface: "wood",
            },
            {
              cyl: [0.032, 0.038, 0.065, 8],
              color: plankTint,
              pos: [-0.29 * dir + 0.085 * dir, 0.054, 0.26],
            },
          );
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
  const framePosts = Array.of(-hw / 2 + 0.004, 0, hw / 2 - 0.004).flatMap(
    (dx) =>
      Array.of(-hd / 2 + 0.004, hd / 2 - 0.004).map((dz) => ({
        box: [0.024, wallH + 0.004, 0.024],
        color: variant.timberColor,
        pos: [hx + dx, wallCenterY, hz + dz],
      })),
  );
  const items = Array.of(
    // 1. Луговой двор и каменная отмостка с дорожкой
    {
      box: [0.88, 0.022, 0.88],
      color: grassGreen,
      pos: [0, 0.011, 0],
      surface: "soil",
    },
    {
      box: [hw + 0.08, 0.008, hd + 0.08],
      color: 0xa8a29e,
      pos: [hx, 0.025, hz],
      surface: "stone",
    },
    {
      box: [0.14, 0.008, 0.28],
      color: 0xb8b2a6,
      pos: [doorX, 0.026, frontZ + 0.14],
      surface: "stone",
    },
    // 2. Каменный цоколь с плитой и перевязанным угловым рустом
    {
      plinth: [hw + 0.024, plinthH, hd + 0.024],
      color: stoneTint,
      capColor: darkStone,
      pos: [hx, 0.022 + plinthH / 2, hz],
      capH: 0.014,
      overhang: 0.008,
    },
    {
      prefab: "cornerQuoins",
      props: {
        x: hx,
        z: hz,
        halfW: hw / 2 + 0.016,
        halfD: hd / 2 + 0.016,
        startY: 0.036,
        rows: 2,
        stepY: 0.03,
        longSize: 0.044,
        shortSize: 0.032,
        outset: 0,
        color: darkStone,
      },
    },
    // 3. Оштукатуренные стены с фахверковой обвязкой
    {
      box: [hw, wallH, hd],
      color: variant.wallTint,
      pos: [hx, wallCenterY, hz],
      surface: "plaster_era2",
    },
    ...framePosts,
    {
      box: [hw + 0.02, 0.018, hd + 0.02],
      color: variant.timberColor,
      pos: [hx, wallBaseY + 0.009, hz],
    },
    {
      box: [hw + 0.024, 0.022, hd + 0.024],
      color: variant.timberColor,
      pos: [hx, wallBaseY + wallH - 0.006, hz],
    },
    // 4. Черепичная кровля coppi с тимпаном, чердачным окошком и кирпичной трубой
    {
      prefab: "coppiRoof",
      props: {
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
      },
    },
    {
      box: [0.054, 0.048, 0.014],
      color: darkWood,
      pos: [hx, roofBaseY + 0.115, atticZ],
    },
    {
      box: [0.036, 0.032, 0.014],
      color: 0xfef08a,
      emissive: 0xd97706,
      pos: [hx, roofBaseY + 0.115, atticZ + 0.003],
    },
    {
      prefab: "era2Chimney",
      props: {
        x: chimX,
        y: roofBaseY + 0.245,
        z: chimZ,
        w: 0.092,
        h: 0.21,
        brickColor: brickTint,
        trimColor: travertine,
        surface: "plaster",
      },
    },
    // 5. Дверь главного дома со ступенями и черепичным козырьком
    {
      prefab: "renaissanceDoor",
      props: {
        x: doorX,
        y: doorY,
        z: frontZ,
        w: 0.114,
        h: doorH,
        frameColor: darkWood,
        leafColor: plankTint,
        ironColor: iron,
      },
    },
    {
      plinth: [0.16, 0.042, 0.085],
      color: stoneTint,
      capColor: darkStone,
      pos: [doorX, 0.043, frontZ + 0.046],
      capH: 0.01,
      overhang: 0.006,
    },
    {
      plinth: [0.16, 0.022, 0.045],
      color: 0xd6d3cb,
      capColor: darkStone,
      pos: [doorX, 0.033, frontZ + 0.102],
      capH: 0.008,
      overhang: 0.005,
    },
    {
      box: [0.155, 0.016, 0.09],
      color: variant.roofTint,
      pos: [doorX, wallBaseY + doorH + 0.022, frontZ + 0.044],
      rot: [0.28, 0, 0],
      surface: "terracotta_tile",
    },
    // 6. Окна со ставнями
    {
      prefab: "shutteredWindow",
      props: {
        x: winX,
        y: wallBaseY + 0.135,
        z: frontZ,
        frameColor: darkWood,
        shutterColor: variant.shutterColor,
        sillColor: oakWood,
      },
    },
    {
      prefab: "shutteredWindow",
      props: {
        x: outerWallX,
        y: wallBaseY + 0.135,
        z: hz,
        frameColor: darkWood,
        shutterColor: variant.shutterColor,
        sillColor: oakWood,
        rotY: dir === 1 ? -Math.PI / 2 : Math.PI / 2,
      },
    },
    // 7. Пристроенный сарай справа с дверью и черепичной кровлей
    {
      box: [shedW, 0.19, shedD],
      color: variant.wallTint,
      pos: [shedX, 0.117, hz],
      surface: "plaster_era2",
    },
    {
      prefab: "renaissanceDoor",
      props: {
        x: shedX,
        y: 0.095,
        z: hz + shedD / 2 - 0.004,
        w: 0.082,
        h: 0.135,
        frameColor: darkWood,
        leafColor: oakWood,
        ironColor: iron,
      },
    },
    {
      box: [shedW + 0.038, 0.022, shedD + 0.04],
      color: variant.roofTint,
      pos: [shedX + 0.01 * dir, 0.225, hz],
      rot: [0, 0, -0.25 * dir],
      surface: "terracotta_tile",
    },
    // 8. Бочка у стены, огород с грядками и двор
    {
      prefab: "barrel",
      props: {
        x: barrelX,
        baseY: 0.022,
        z: barrelZ,
        radius: 0.034,
        height: 0.082,
        woodColor: oakWood,
        hoopColor: iron,
      },
    },
    {
      box: [0.32, 0.022, 0.22],
      color: soilTint,
      pos: [gardenX, 0.033, 0.25],
      surface: "soil",
    },
    ...Array.of(0.185, 0.25, 0.315).map((gz) => ({
      box: [0.28, 0.014, 0.032],
      color: 0x4d7c0f,
      pos: [gardenX, 0.05, gz],
    })),
    ...Array.of(
      Array.of(-0.08, 0.185, 0x84cc16, 0.021),
      Array.of(0.02, 0.185, 0x65a30d, 0.02),
      Array.of(-0.06, 0.25, 0xf97316, 0.023),
      Array.of(0.06, 0.25, 0xea580c, 0.02),
      Array.of(-0.02, 0.315, 0xe7e2d5, 0.016),
    ).map(([ox, oz, col, r]) => ({
      cyl: [r * 0.85, r, r * 1.05, 8],
      color: col,
      pos: [gardenX + ox, 0.062, oz],
    })),
    ...yardPropItems,
    // 9. Ренессансная ограда: каменный цоколь + дубовые столбики с перекладинами
    ...fenceRails.map(([w, d, fx, fz]) => {
      const isX = w > 0;
      return {
        box: [isX ? w + 0.02 : 0.028, 0.024, isX ? 0.028 : d + 0.02],
        color: stoneTint,
        pos: [fx, 0.034, fz],
        surface: "stone",
      };
    }),
  );
  const root = buildBlueprintGroup(items);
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
