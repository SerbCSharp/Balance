import * as THREE from "three";
import { box, cyl } from "../meshPrimitives.js";
import {
  buildStoneFoundation,
  buildTimberFrameBox,
  buildTimberRoof,
  buildEra1Chimney,
  buildPeasantDoor,
  buildPeasantWindow,
  buildBarrel,
  buildWorkBench,
} from "../prefabs/era1Prefabs.js";

function addStretchingFrame(
  parent,
  x,
  z,
  rotY,
  skinColor,
  darkWood,
  agedWood,
  ropeColor,
) {
  const frame = new THREE.Group();
  frame.position.set(x, 0, z);
  frame.rotation.y = rotY;

  frame.add(box(0.22, 0.024, 0.09, darkWood, 0, 0.042, 0, 0, "wood"));
  frame.add(box(0.022, 0.27, 0.022, agedWood, -0.09, 0.175, 0));
  frame.add(box(0.022, 0.27, 0.022, agedWood, 0.09, 0.175, 0));
  frame.add(box(0.22, 0.02, 0.024, agedWood, 0, 0.3, 0));
  frame.add(box(0.22, 0.02, 0.024, agedWood, 0, 0.068, 0));

  frame.add(box(0.125, 0.16, 0.01, skinColor, 0, 0.184, 0, 0, "fabric"));
  for (const [cx, cy, rot] of Array.of(
    Array.of(-0.072, 0.276, -0.78),
    Array.of(0.072, 0.276, 0.78),
    Array.of(-0.072, 0.092, 0.78),
    Array.of(0.072, 0.092, -0.78),
  )) {
    const tie = box(0.028, 0.009, 0.011, ropeColor, cx, cy, 0);
    tie.rotation.z = rot;
    frame.add(tie);
  }

  parent.add(frame);
}

export function buildParchmentMaker(g) {
  const darkWood = 0x3d3126;
  const agedWood = 0x5c4a38;
  const weatheredTimber = 0x7a6248;
  const parchmentCream = 0xefe6d5;
  const parchmentGold = 0xe3d3b4;
  const rawHide = 0x8c5e35;
  const stoneTint = 0xb8b2a6;
  const yardEarth = 0x6e5c49;
  const yardGravel = 0x8c8478;
  const iron = 0x262626;

  // 1. Мощёно-гравийный ремесленный дворик с каменной отмосткой (верх на y = 0.036)
  g.add(box(0.9, 0.03, 0.9, yardEarth, 0, 0.015, 0, 0, "soil"));
  g.add(box(0.84, 0.01, 0.84, yardGravel, 0, 0.035, 0, 0, "soil"));

  // 2. Одноэтажная мастерская пергаментщика на каменном цоколе с контрфорсами (префабы)
  const hx = -0.15;
  const hz = -0.15;
  const hw = 0.48;
  const hd = 0.42;
  const frontZ = hz + hd / 2;

  g.add(
    buildStoneFoundation({
      w: hw,
      h: 0.115,
      d: hd,
      x: hx,
      y: 0.097,
      z: hz,
      capH: 0.018,
      overhang: 0.01,
    }),
  );

  // Известково-глинобитные стены с дубовыми угловыми стойками и обвязкой
  g.add(
    buildTimberFrameBox({
      w: hw,
      h: 0.255,
      d: hd,
      x: hx,
      y: 0.282,
      z: hz,
      wallSurface: "plaster",
      timberColor: darkWood,
      postSize: 0.03,
    }),
  );

  // Крутая тёсовая крыша с зашитым фронтоном, охлупнем и слуховым окошком
  g.add(
    buildTimberRoof({
      spanX: hw + 0.1,
      height: 0.28,
      lengthZ: hd + 0.08,
      gableSurface: "plaster",
      gableInsetX: 0.05,
      gableInsetZ: 0.05,
      ridgeRadius: 0.015,
      x: hx,
      y: 0.43,
      z: hz,
    }),
  );

  g.add(box(0.072, 0.072, 0.016, darkWood, hx, 0.53, frontZ + 0.004));
  g.add(
    box(
      0.05,
      0.05,
      0.014,
      weatheredTimber,
      hx,
      0.53,
      frontZ + 0.009,
      0,
      "wood",
    ),
  );

  // Каменный дымоход очага с накрывочной плитой
  const chimX = hx - 0.14;
  const chimZ = hz - 0.11;
  g.add(
    buildEra1Chimney({
      tiers: Array.of({
        size: [0.095, 0.24, 0.095],
        color: stoneTint,
        pos: [chimX, 0.59, chimZ],
        surface: "stone",
      }),
      capSize: [0.12, 0.024, 0.12],
      capPos: [chimX, 0.72, chimZ],
      flueSize: [0.062, 0.01, 0.062],
      fluePos: [chimX, 0.734, chimZ],
    }),
  );

  // Дверь мастерской с каменным порогом и окно I эпохи
  g.add(
    buildPeasantDoor({
      x: -0.25,
      y: 0.255,
      z: frontZ - 0.004,
      w: 0.115,
      h: 0.21,
      step: {
        w: 0.15,
        h: 0.032,
        d: 0.08,
        x: -0.25,
        y: 0.05,
        z: 0.1,
      },
    }),
  );

  g.add(
    buildPeasantWindow({
      x: -0.03,
      y: 0.285,
      z: frontZ,
      w: 0.068,
      h: 0.066,
    }),
  );

  // 3. Дубовый чан золения шкур (префаб buildBarrel) и колода-кобылка для мездрения
  g.add(
    buildBarrel({
      x: 0.26,
      baseY: 0.035,
      z: -0.25,
      radius: 0.082,
      height: 0.14,
      woodColor: agedWood,
    }),
  );
  g.add(cyl(0.07, 0.07, 0.008, 10, parchmentCream, 0.26, 0.178, -0.25));

  g.add(box(0.024, 0.14, 0.024, darkWood, 0.26, 0.105, 0.01));
  const beamLog = cyl(0.03, 0.034, 0.2, 10, agedWood, 0.26, 0.115, -0.05);
  beamLog.rotation.x = 0.85;
  g.add(beamLog);
  const drapedHide = box(
    0.08,
    0.012,
    0.12,
    rawHide,
    0.26,
    0.136,
    -0.04,
    0,
    "fabric",
  );
  drapedHide.rotation.x = 0.85;
  g.add(drapedHide);

  // 4. Рамы-пяльцы с растянутым пергаментом
  addStretchingFrame(
    g,
    -0.28,
    0.29,
    0.22,
    parchmentCream,
    darkWood,
    agedWood,
    weatheredTimber,
  );
  addStretchingFrame(
    g,
    0.31,
    0.15,
    -1.25,
    parchmentGold,
    darkWood,
    agedWood,
    weatheredTimber,
  );

  // 5. Живая анимация: меловой жёрнов-тёрка на переднем правом плане
  const millX = 0.27;
  const millZ = 0.32;
  g.add(cyl(0.072, 0.08, 0.085, 12, agedWood, millX, 0.075, millZ));
  g.add(cyl(0.075, 0.075, 0.022, 12, stoneTint, millX, 0.128, millZ));

  const rotor = new THREE.Group();
  rotor.position.set(millX, 0.154, millZ);
  rotor.add(cyl(0.07, 0.07, 0.024, 12, parchmentCream, 0, 0, 0));
  rotor.add(cyl(0.015, 0.015, 0.03, 8, iron, 0, 0.005, 0));
  rotor.add(cyl(0.01, 0.012, 0.09, 6, weatheredTimber, 0.046, 0.048, 0));
  g.add(rotor);
  g.userData.rotor = rotor;
  g.userData.rotorAxis = "y";

  // 6. Стол приёмки шкур и готовые свитки пергамента (префаб buildWorkBench)
  g.add(
    buildWorkBench({
      w: 0.24,
      h: 0.075,
      d: 0.15,
      x: 0.01,
      y: 0.072,
      z: 0.3,
      topColor: darkWood,
      topH: 0.018,
      overhang: 0.01,
    }),
  );

  g.add(box(0.095, 0.04, 0.11, rawHide, -0.055, 0.145, 0.3, 0, "fabric"));
  for (const [sx, sy] of Array.of(
    Array.of(0.04, 0.142),
    Array.of(0.08, 0.142),
    Array.of(0.06, 0.172),
  )) {
    const scroll = cyl(0.017, 0.017, 0.12, 8, parchmentCream, sx, sy, 0.3);
    scroll.rotation.z = Math.PI / 2;
    g.add(scroll);
  }

  g.userData.chimneys = Array.of({
    x: chimX,
    y: 0.76,
    z: chimZ,
    color: "light",
  });

  return 0.8;
}
