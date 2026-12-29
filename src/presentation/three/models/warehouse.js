import * as THREE from "three";
import {
  box,
  cyl,
  cone,
  pitchedRoof,
  windowBox,
  pedimentWindow,
} from "../meshPrimitives.js";
import { buildBlueprintGroup } from "../builders/blueprintBuilder.js";
import {
  buildCornerQuoins,
  buildArcadeLoggia,
  buildCoppiRoof,
  buildSteppedGable,
  buildRenaissanceDoor,
} from "../prefabs/era2Prefabs.js";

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

function buildMedievalWarehouse() {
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

function buildRenaissanceWarehouse() {
  // Архитектура II эпохи (Ренессанс — Монументальный трёхъярусный купеческий пакгауз Fondaco выше бюргерского дома)
  const m = new THREE.Group();
  const darkStone = 0x475569;
  const lightStone = 0x94a3b8;
  const travertine = 0xcbd5e1;
  const marbleWhite = 0xf8fafc;
  const limePlaster = 0xfef3c7;
  const warmStucco = 0xfde68a;
  const terracotta = 0xb91c1c;
  const coppiDark = 0x991b1b;
  const darkWood = 0x451a03;
  const oakWood = 0x78350f;
  const warmTimber = 0x92400e;
  const linenSack = 0xf8fafc;
  const crimsonCloth = 0xb91c1c;
  const cobaltCloth = 0x1d4ed8;
  const iron = 0x1e293b;
  const brass = 0xd97706;

  // Глухой складской ставень/люк с каменным наличником и коваными петлями
  const addWarehouseHatch = (x, y, z, w, h, rotY = 0) => {
    const hatch = new THREE.Group();
    hatch.position.set(x, y, z);
    hatch.rotation.y = rotY;
    hatch.add(box(w + 0.024, h + 0.024, 0.018, travertine, 0, 0, 0));
    hatch.add(box(w, h, 0.022, darkWood, 0, 0, 0.002));
    hatch.add(box(w - 0.014, h - 0.014, 0.024, oakWood, 0, 0, 0.004));
    hatch.add(box(0.006, h - 0.014, 0.026, darkWood, 0, 0, 0.005));
    for (const hy of Array.of(-h * 0.26, h * 0.26)) {
      hatch.add(box(w - 0.018, 0.009, 0.028, iron, 0, hy, 0.006));
    }
    m.add(hatch);
  };

  // 1. Булыжная торговая площадка с поребриком
  m.add(box(0.92, 0.03, 0.92, darkStone, 0, 0.015, 0));
  m.add(box(0.84, 0.01, 0.84, lightStone, 0, 0.035, 0));

  // 2. Монументальный главный корпус пакгауза (крупнее и выше бюргерского дома)
  const hx = -0.1;
  const hz = -0.09;
  const hw = 0.6;
  const hd = 0.58;
  const frontZ = hz + hd / 2;

  // Каменный цоколь и высокий 1-й этаж приёмки товаров (y = 0.04..0.41)
  m.add(box(hw + 0.04, 0.06, hd + 0.04, darkStone, hx, 0.07, hz));
  m.add(box(hw, 0.31, hd, limePlaster, hx, 0.255, hz));

  m.add(
    buildCornerQuoins({
      x: hx,
      z: hz,
      halfW: hw / 2,
      halfD: hd / 2,
      startY: 0.145,
      rows: 4,
      stepY: 0.068,
      longSize: 0.072,
      shortSize: 0.05,
      outset: 0.006,
      color: travertine,
    }),
  );

  // Широкие складские ворота спереди и окно приказчика со ставнями
  m.add(
    buildRenaissanceDoor({
      x: hx - 0.11,
      y: 0.215,
      z: frontZ,
      w: 0.185,
      h: 0.23,
      frameColor: darkWood,
      leafColor: oakWood,
      ironColor: iron,
      surroundColor: travertine,
      withPediment: true,
      step: { w: 0.24, h: 0.026, d: 0.07, y: 0.1, z: frontZ + 0.028 },
    }),
  );
  addWarehouseHatch(hx + 0.15, 0.235, frontZ + 0.004, 0.078, 0.095, 0);

  // Межэтажный карниз marcapiano и высокий второй складской этаж (y = 0.41..0.72)
  m.add(box(hw + 0.05, 0.03, hd + 0.05, travertine, hx, 0.425, hz));
  m.add(box(hw - 0.02, 0.28, hd - 0.02, warmStucco, hx, 0.58, hz));
  for (const px of Array.of(hx - 0.275, hx + 0.275)) {
    m.add(box(0.03, 0.28, 0.026, travertine, px, 0.58, frontZ - 0.008));
  }

  // Центральный разгрузочный люк 2-го этажа под кран-балкой и боковые ставни
  addWarehouseHatch(hx, 0.58, frontZ - 0.006, 0.125, 0.145, 0);
  for (const wx of Array.of(hx - 0.175, hx + 0.175)) {
    addWarehouseHatch(wx, 0.58, frontZ - 0.006, 0.068, 0.09, 0);
  }
  addWarehouseHatch(hx, 0.58, hz - hd / 2 + 0.006, 0.08, 0.095, Math.PI);

  // Венчающий травертиновый карниз кровли (y = 0.72..0.75)
  m.add(box(hw + 0.05, 0.03, hd + 0.05, travertine, hx, 0.735, hz));

  // 3. Высокая черепичная кровля coppi, стропильные консоли и 3-ярусный ступенчатый щипец с кран-балкой
  m.add(
    buildCoppiRoof({
      w: hw + 0.08,
      h: 0.3,
      d: hd + 0.08,
      x: hx,
      y: 0.75,
      z: hz,
      roofColor: terracotta,
      ridgeColor: coppiDark,
      gableColor: warmStucco,
      withGable: true,
      consolesZ: hd / 2 + 0.015,
      consoleXs: Array.of(hx - 0.22, hx - 0.075, hx + 0.075, hx + 0.22),
    }),
  );

  for (const sideZ of Array.of(1, -1)) {
    const gableZ = hz + sideZ * (hd / 2 + 0.024);
    m.add(
      buildSteppedGable({
        x: hx,
        z: gableZ,
        sideZ,
        wallColor: warmStucco,
        trimColor: travertine,
        finialColor: brass,
        tiers: Array.of(
          { w: 0.38, h: 0.115, y: 0.807 },
          { w: 0.25, h: 0.11, y: 0.92 },
          { w: 0.13, h: 0.09, y: 1.02 },
        ),
        obeliskX: 0.15,
        obeliskY: 0.9,
        winY: 0.895,
        winW: 0.064,
        winH: 0.074,
        withCraneBeam: true,
      }),
    );
    addWarehouseHatch(
      hx,
      0.895,
      gableZ + sideZ * 0.016,
      0.066,
      0.076,
      sideZ === 1 ? 0 : Math.PI,
    );
  }
  // Трос и подвешенный купеческий тюк на кран-балке щипца
  const craneZ = frontZ + 0.068;
  m.add(cyl(0.004, 0.004, 0.28, 6, iron, hx, 0.86, craneZ));
  m.add(box(0.092, 0.082, 0.092, crimsonCloth, hx, 0.695, craneZ));
  m.add(box(0.098, 0.011, 0.098, darkWood, hx, 0.695, craneZ));
  // 4. Правая крытая арочная лоджия-галерея разгрузки с черепичной кровлей и двумя торцевыми устоями
  const lx = 0.29;
  const lz = -0.08;
  const lw = 0.19;
  const ld = 0.52;
  m.add(box(lw + 0.02, 0.055, ld + 0.02, darkStone, lx, 0.068, lz));
  for (const endZ of Array.of(lz - ld / 2 + 0.018, lz + ld / 2 - 0.018)) {
    m.add(box(lw, 0.27, 0.036, limePlaster, lx, 0.23, endZ));
  }
  const loggiaGroup = buildArcadeLoggia({
    colXs: Array.of(
      lz - ld / 2 + 0.025,
      lz - ld / 6,
      lz + ld / 6,
      lz + ld / 2 - 0.025,
    ),
    baseY: 0.095,
    archY: 0.275,
    colHeight: 0.18,
    z: 0,
    wallColor: limePlaster,
    columnColor: marbleWhite,
    trimColor: travertine,
  });
  loggiaGroup.rotation.y = Math.PI / 2;
  loggiaGroup.position.set(lx + lw / 2 - 0.016, 0, 2 * lz);
  m.add(loggiaGroup);
  m.add(box(lw + 0.02, 0.024, ld + 0.02, travertine, lx, 0.375, lz));
  m.add(
    buildCoppiRoof({
      w: lw + 0.04,
      h: 0.125,
      d: ld + 0.04,
      x: lx,
      y: 0.387,
      z: lz,
      roofColor: coppiDark,
      ridgeColor: darkWood,
      gableColor: limePlaster,
      withGable: true,
    }),
  );
  // Товары под сводами лоджии: дубовые бочки
  for (const bz of Array.of(lz - 0.13, lz + 0.02)) {
    m.add(cyl(0.036, 0.032, 0.095, 10, oakWood, lx - 0.01, 0.142, bz));
    m.add(cyl(0.038, 0.038, 0.01, 10, iron, lx - 0.01, 0.12, bz));
    m.add(cyl(0.038, 0.038, 0.01, 10, iron, lx - 0.01, 0.165, bz));
  }
  // 5. Купеческий двор: штабель товаров на поддоне и мешки
  m.add(box(0.28, 0.018, 0.16, darkWood, 0.22, 0.049, 0.31));
  m.add(box(0.11, 0.075, 0.11, warmTimber, 0.16, 0.095, 0.31));
  m.add(box(0.11, 0.075, 0.11, cobaltCloth, 0.28, 0.095, 0.31));
  m.add(box(0.1, 0.065, 0.1, linenSack, 0.22, 0.165, 0.31));
  for (const [sx, sz, h] of Array.of(
    Array.of(-0.33, 0.3, 0.105),
    Array.of(-0.25, 0.33, 0.095),
  )) {
    m.add(cyl(0.036, 0.042, h, 8, linenSack, sx, 0.04 + h * 0.5, sz));
    m.add(cyl(0.039, 0.039, 0.01, 8, oakWood, sx, 0.04 + h * 0.72, sz));
  }
  return { group: m, rotor: null };
}
function buildIndustrialWarehouse() {
  const m = new THREE.Group();
  const brick = 0x991b1b;
  const darkBrick = 0x7f1d1d;
  const stone = 0x64748b;
  const trim = 0xcbd5e1;
  const steel = 0x334155;
  const iron = 0x1e293b;
  const timber = 0x78350f;
  const brass = 0xd97706;
  m.add(box(0.92, 0.03, 0.92, 0x94a3b8, 0, 0.015, 0));
  m.add(box(0.86, 0.12, 0.74, stone, 0, 0.08, -0.04));
  m.add(box(0.88, 0.025, 0.76, trim, 0, 0.145, -0.04));
  m.add(box(0.62, 0.48, 0.6, brick, -0.1, 0.39, -0.06));
  for (const dx of Array.of(-0.4, -0.18, 0.04, 0.2)) {
    m.add(box(0.045, 0.5, 0.64, darkBrick, dx, 0.39, -0.06));
  }
  m.add(box(0.66, 0.03, 0.64, trim, -0.1, 0.64, -0.06));
  for (const dx of Array.of(-0.28, 0.08)) {
    m.add(windowBox(0.12, 0.12, dx, 0.5, 0.245, iron));
  }
  m.add(pitchedRoof(0.68, 0.24, 0.66, steel, -0.1, 0.65, -0.06));
  m.add(box(0.32, 0.07, 0.4, iron, -0.1, 0.88, -0.06));
  m.add(box(0.28, 0.038, 0.42, 0xbae6fd, -0.1, 0.87, -0.06, 0x38bdf8));
  m.add(pitchedRoof(0.36, 0.065, 0.44, steel, -0.1, 0.915, -0.06));
  m.add(box(0.22, 0.56, 0.46, darkBrick, 0.31, 0.43, -0.1));
  m.add(box(0.25, 0.03, 0.49, trim, 0.31, 0.72, -0.1));
  const clock = cyl(0.055, 0.055, 0.02, 14, 0xfef08a, 0.31, 0.58, 0.135);
  clock.rotation.x = Math.PI / 2;
  m.add(clock);
  const towerCap = cone(0.16, 0.2, 4, steel, 0.31, 0.83, -0.1);
  towerCap.rotation.y = Math.PI / 4;
  m.add(towerCap);
  m.add(cyl(0.045, 0.055, 0.08, 12, iron, -0.26, 0.99, -0.18));
  const indRotor = new THREE.Group();
  indRotor.position.set(-0.26, 1.05, -0.18);
  indRotor.add(cyl(0.065, 0.065, 0.055, 12, brass, 0, 0, 0));
  indRotor.add(box(0.15, 0.014, 0.024, trim, 0, 0.01, 0));
  indRotor.add(box(0.024, 0.014, 0.15, trim, 0, 0.01, 0));
  m.add(indRotor);
  m.add(box(0.28, 0.31, 0.024, iron, -0.1, 0.31, 0.245));
  m.add(box(0.24, 0.27, 0.02, steel, -0.1, 0.31, 0.26));
  m.add(box(0.04, 0.05, 0.24, brass, -0.1, 0.55, 0.32));
  m.add(box(0.014, 0.14, 0.014, iron, -0.1, 0.47, 0.42));
  m.add(box(0.12, 0.1, 0.12, timber, -0.1, 0.36, 0.42));
  const canopy = box(0.62, 0.025, 0.18, steel, -0.1, 0.48, 0.32);
  canopy.rotation.x = 0.14;
  m.add(canopy);
  m.add(box(0.13, 0.12, 0.13, timber, -0.32, 0.21, 0.3));
  m.add(box(0.11, 0.1, 0.11, brass, -0.32, 0.32, 0.3));
  m.add(cyl(0.045, 0.045, 0.13, 10, iron, 0.24, 0.22, 0.28));
  m.add(cyl(0.045, 0.045, 0.13, 10, 0x1d4ed8, 0.34, 0.22, 0.28));
  return { group: m, rotor: indRotor };
}
function buildModernWarehouse() {
  const m = new THREE.Group();
  const asphalt = 0x475569;
  const concrete = 0xcbd5e1;
  const wallLight = 0xf8fafc;
  const trimBlue = 0x0284c7;
  const brightCyan = 0x38bdf8;
  const steel = 0x334155;
  const iron = 0x1e293b;
  const amber = 0xf59e0b;
  const solarBlue = 0x1e3a8a;
  m.add(box(0.92, 0.03, 0.92, asphalt, 0, 0.015, 0));
  m.add(box(0.86, 0.1, 0.74, concrete, 0, 0.07, -0.03));
  m.add(box(0.6, 0.46, 0.58, wallLight, -0.11, 0.35, -0.07));
  m.add(box(0.62, 0.045, 0.6, trimBlue, -0.11, 0.56, -0.07));
  for (const dx of Array.of(-0.4, -0.11, 0.18)) {
    m.add(box(0.03, 0.48, 0.62, steel, dx, 0.35, -0.07));
  }
  m.add(pitchedRoof(0.64, 0.15, 0.64, steel, -0.11, 0.58, -0.07));
  const solar = box(0.24, 0.016, 0.44, solarBlue, -0.24, 0.68, -0.07, 0x2563eb);
  solar.rotation.z = 0.42;
  m.add(solar);
  m.add(box(0.24, 0.52, 0.48, wallLight, 0.31, 0.38, -0.1));
  m.add(box(0.26, 0.04, 0.5, trimBlue, 0.31, 0.62, -0.1));
  m.add(box(0.18, 0.12, 0.024, 0xbae6fd, 0.31, 0.48, 0.145, brightCyan));
  m.add(box(0.18, 0.12, 0.024, 0xbae6fd, 0.31, 0.28, 0.145, brightCyan));
  m.add(cyl(0.065, 0.075, 0.04, 14, steel, 0.31, 0.66, -0.1));
  m.add(cyl(0.055, 0.055, 0.044, 14, iron, 0.31, 0.662, -0.1));
  const modRotor = new THREE.Group();
  modRotor.position.set(0.31, 0.69, -0.1);
  modRotor.add(box(0.1, 0.01, 0.018, brightCyan, 0, 0, 0, trimBlue));
  modRotor.add(box(0.018, 0.01, 0.1, brightCyan, 0, 0, 0, trimBlue));
  m.add(modRotor);
  for (const dx of Array.of(-0.25, 0.03)) {
    m.add(box(0.2, 0.28, 0.025, steel, dx, 0.26, 0.225));
    m.add(box(0.22, 0.024, 0.035, amber, dx, 0.41, 0.225));
  }
  m.add(box(0.6, 0.024, 0.16, trimBlue, -0.11, 0.46, 0.3));
  m.add(box(0.16, 0.02, 0.14, 0x78350f, -0.28, 0.13, 0.31));
  m.add(box(0.13, 0.11, 0.11, 0xe2e8f0, -0.28, 0.195, 0.31));
  m.add(box(0.13, 0.09, 0.11, amber, 0.26, 0.185, 0.31));
  return { group: m, rotor: modRotor };
}
function buildFuturisticWarehouse() {
  const m = new THREE.Group();
  const concrete = 0x94a3b8;
  const deckSlab = 0xcbd5e1;
  const wallWhite = 0xf8fafc;
  const steel = 0x334155;
  const darkHull = 0x0f172a;
  const hydroCyan = 0x38bdf8;
  const deepCyan = 0x0284c7;
  const ecoTeal = 0x14b8a6;
  m.add(box(0.92, 0.03, 0.92, concrete, 0, 0.015, 0));
  m.add(box(0.86, 0.016, 0.86, deckSlab, 0, 0.034, 0));
  m.add(box(0.58, 0.48, 0.56, wallWhite, -0.12, 0.28, -0.09));
  m.add(box(0.6, 0.04, 0.58, hydroCyan, -0.12, 0.53, -0.09, deepCyan));
  for (const dx of Array.of(-0.39, -0.12, 0.15)) {
    m.add(box(0.028, 0.5, 0.6, steel, dx, 0.28, -0.09));
  }
  for (const dx of Array.of(-0.26, 0.02)) {
    m.add(box(0.045, 0.32, 0.024, hydroCyan, dx, 0.29, 0.195, deepCyan));
  }
  m.add(box(0.24, 0.58, 0.46, wallWhite, 0.31, 0.33, -0.12));
  m.add(box(0.26, 0.036, 0.48, ecoTeal, 0.31, 0.63, -0.12, 0x0f766e));
  m.add(box(0.18, 0.16, 0.024, 0xbae6fd, 0.31, 0.46, 0.115, hydroCyan));
  m.add(cyl(0.024, 0.032, 0.08, 12, steel, 0.31, 0.69, -0.12));
  const futRotor = new THREE.Group();
  futRotor.position.set(0.31, 0.75, -0.12);
  futRotor.add(cyl(0.026, 0.026, 0.04, 12, hydroCyan, 0, 0, 0, deepCyan));
  futRotor.add(box(0.18, 0.022, 0.018, wallWhite, 0, 0, 0));
  futRotor.add(box(0.19, 0.01, 0.022, hydroCyan, 0, 0.012, 0, deepCyan));
  m.add(futRotor);
  m.add(box(0.32, 0.24, 0.026, darkHull, -0.12, 0.16, 0.195));
  m.add(box(0.38, 0.026, 0.16, hydroCyan, -0.12, 0.3, 0.25, deepCyan));
  m.add(box(0.68, 0.04, 0.22, steel, 0, 0.06, 0.31));
  for (const [cx, col] of Array.of(
    Array.of(-0.22, wallWhite),
    Array.of(0.0, ecoTeal),
    Array.of(0.22, wallWhite),
  )) {
    m.add(box(0.14, 0.09, 0.15, col, cx, 0.125, 0.31));
    m.add(box(0.146, 0.018, 0.156, hydroCyan, cx, 0.14, 0.31, deepCyan));
  }
  return { group: m, rotor: futRotor };
}
export function buildWarehouse(g) {
  const med = buildMedievalWarehouse();
  const ren = buildRenaissanceWarehouse();
  const ind = buildIndustrialWarehouse();
  const mod = buildModernWarehouse();
  const fut = buildFuturisticWarehouse();
  ren.group.visible = false;
  ind.group.visible = false;
  mod.group.visible = false;
  fut.group.visible = false;
  const rotor = new THREE.Group();
  rotor.position.set(0, 0, 0);
  rotor.userData.subRotors = Array.of(ind.rotor, mod.rotor, fut.rotor);
  g.add(rotor);
  g.userData.rotor = rotor;
  g.userData.rotorAxis = "y";
  g.add(med.group, ren.group, ind.group, mod.group, fut.group);
  g.userData.eraModels = {
    medieval: med.group,
    renaissance: ren.group,
    industrial: ind.group,
    modern: mod.group,
    futuristic: fut.group,
  };
  return 1.32;
}
