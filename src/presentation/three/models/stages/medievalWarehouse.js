import { buildBlueprintGroup } from "../../builders/blueprintBuilder.js";

function addBarnVentSlit(parent, w, h, x, y, z, frameColor, rotY = 0) {
  const vent = buildBlueprintGroup(
    Array.of(
      {
        box: [w + 0.016, h + 0.016, 0.014],
        color: frameColor,
        pos: [0, 0, 0.007],
      },
      { box: [w, h, 0.012], color: 0x1e293b, pos: [0, 0, 0.012] },
    ),
  );
  vent.position.set(x, y, z);
  vent.rotation.y = rotY;
  parent.add(vent);
}

export function buildMedievalWarehouse() {
  const darkOak = 0x3d3126;
  const weatheredOak = 0x5c4a38;
  const warmTimber = 0x7a6248;
  const meadowGreen = 0x89ab6c;
  const mudYard = 0x6e5c49;
  const linenSack = 0xe8dec8;

  const bx = -0.11;
  const bz = -0.05;
  const bw = 0.56;
  const bd = 0.64;
  const frontZ = bz + bd / 2;

  const shedX = 0.295;
  const shedW = 0.23;
  const shedD = 0.54;

  const items = Array.of(
    // 1. Лугово-земляной двор амбара (верх y = 0.036)
    {
      box: [0.92, 0.026, 0.92],
      color: meadowGreen,
      pos: [0, 0.013, 0],
      surface: "soil",
    },
    {
      box: [0.84, 0.01, 0.84],
      color: mudYard,
      pos: [0, 0.031, 0],
      surface: "soil",
    },

    // 2. Высокий подклет из дикого камня с накрывочной карнизной плитой и угловыми контрфорсами
    {
      prefab: "stoneFoundation",
      props: {
        w: bw,
        h: 0.176,
        d: bd,
        x: bx,
        y: 0.124,
        z: bz,
        capH: 0.022,
        overhang: 0.012,
        buttressW: 0.048,
        buttressD: 0.054,
      },
    },

    // 3. Основной деревянный амбар из единого светлого тёса с дубовыми стойками и обвязкой
    {
      prefab: "timberFrameBox",
      props: {
        w: bw,
        h: 0.308,
        d: bd,
        x: bx,
        y: 0.366,
        z: bz,
        wallSurface: "wood",
        timberColor: darkOak,
        postSize: 0.034,
        withCenterPosts: true,
      },
    },

    // 4. Высокая крутая камышово-соломенная крыша и чердачный люк
    {
      prefab: "thatchedRoof",
      props: {
        spanX: bw + 0.13,
        height: 0.34,
        lengthZ: bd + 0.11,
        wallW: bw - 0.006,
        wallD: bd - 0.006,
        gableSurface: "wood",
        poleColor: darkOak,
        saddleZList: Array.of(-0.34, -0.11, 0.11, 0.34),
        x: bx,
        y: 0.54,
        z: bz,
      },
    },
    {
      box: [0.13, 0.135, 0.018],
      color: darkOak,
      pos: [bx, 0.675, frontZ + 0.004],
    },
    {
      box: [0.104, 0.11, 0.014],
      pos: [bx, 0.675, frontZ + 0.01],
      surface: "wood",
    },
    {
      box: [0.012, 0.112, 0.012],
      color: darkOak,
      pos: [bx, 0.675, frontZ + 0.016],
    },

    // 5. Массивные двустворчатые амбарные ворота, козырёк и каменный помост-въезд
    {
      prefab: "peasantDoor",
      props: {
        x: bx,
        y: 0.255,
        z: frontZ + 0.004,
        w: 0.25,
        h: 0.27,
        frameColor: darkOak,
        doubleLeaf: true,
      },
    },
    {
      roof: [0.31, 0.075, 0.13],
      pos: [bx, 0.4, frontZ + 0.065],
      surface: "thatch",
    },
    {
      plinth: [0.36, 0.05, 0.14],
      pos: [bx - 0.04, 0.06, frontZ + 0.08],
      capH: 0.012,
      overhang: 0.006,
      rot: [0.22, 0, 0],
    },

    // 6. Пристроенный односкатный навес справа с каменным основанием под плитой
    {
      plinth: [shedW, 0.055, shedD],
      pos: [shedX, 0.068, bz],
      capH: 0.014,
      overhang: 0.008,
    },
    ...Array.of(bz - 0.23, bz, bz + 0.23).map((dz) => ({
      box: [0.026, 0.25, 0.026],
      color: darkOak,
      pos: [shedX + shedW / 2 - 0.022, 0.215, dz],
    })),
    {
      box: [shedW + 0.05, 0.026, shedD + 0.06],
      pos: [shedX + 0.008, 0.37, bz],
      rot: [0, 0, -0.26],
      surface: "thatch",
    },

    {
      prefab: "workBench",
      props: {
        w: 0.15,
        h: 0.08,
        d: 0.2,
        x: shedX,
        y: 0.135,
        z: bz - 0.12,
        topColor: darkOak,
        topH: 0.014,
        overhang: 0.003,
      },
    },
    {
      box: [0.13, 0.09, 0.14],
      color: linenSack,
      pos: [shedX, 0.14, bz + 0.11],
      surface: "fabric",
    },

    // 7. Дубовые бочки, мешок зерна и окованный ларь на дворе
    {
      prefab: "barrel",
      props: {
        x: -0.375,
        baseY: 0.036,
        z: 0.37,
        radius: 0.04,
        height: 0.13,
        woodColor: weatheredOak,
      },
    },
    {
      prefab: "barrel",
      props: {
        x: -0.285,
        baseY: 0.086,
        z: 0.345,
        radius: 0.04,
        height: 0.13,
        woodColor: warmTimber,
      },
    },
    {
      prefab: "grainSack",
      props: {
        x: 0.16,
        baseY: 0.036,
        z: 0.37,
        height: 0.115,
        tieColor: weatheredOak,
      },
    },

    { box: [0.13, 0.105, 0.13], pos: [0.3, 0.088, 0.36], surface: "wood" },
    { box: [0.138, 0.016, 0.138], color: darkOak, pos: [0.3, 0.136, 0.36] },
    { box: [0.138, 0.016, 0.138], color: darkOak, pos: [0.3, 0.044, 0.36] },
  );

  const m = buildBlueprintGroup(items);

  for (const vx of Array.of(bx - 0.2, bx + 0.2)) {
    addBarnVentSlit(m, 0.022, 0.095, vx, 0.34, frontZ, darkOak, 0);
  }
  for (const vz of Array.of(bz - 0.16, bz + 0.16)) {
    addBarnVentSlit(
      m,
      0.024,
      0.11,
      bx - bw / 2,
      0.38,
      vz,
      darkOak,
      -Math.PI / 2,
    );
  }

  return { group: m, rotor: null };
}
