import * as THREE from "three";
import { box, cyl, pitchedRoof, stonePlinth } from "../meshPrimitives.js";

function buildParchmentTimberRoof(
  spanX,
  height,
  lengthZ,
  roofTint,
  gableTint,
  ridgeColor,
  x,
  y,
  z,
) {
  const roof = new THREE.Group();
  roof.position.set(x, y, z);

  const innerW = spanX - 0.05;
  const innerD = lengthZ - 0.05;
  const gableH = height * (innerW / spanX);
  roof.add(pitchedRoof(innerW, gableH, innerD, gableTint, 0, 0, 0, "plaster"));
  roof.add(pitchedRoof(spanX, height, lengthZ, roofTint, 0, 0.005, 0, "wood"));

  const ridgeLog = cyl(
    0.015,
    0.015,
    lengthZ + 0.018,
    8,
    ridgeColor,
    0,
    height + 0.008,
    0,
  );
  ridgeLog.rotation.x = Math.PI / 2;
  roof.add(ridgeLog);

  const slopeAngle = Math.atan2(height, spanX / 2);
  const slopeLen = Math.hypot(spanX / 2, height);
  for (const endZ of Array.of(-lengthZ / 2 + 0.008, lengthZ / 2 - 0.008)) {
    for (const side of Array.of(-1, 1)) {
      const barge = box(
        slopeLen,
        0.016,
        0.014,
        ridgeColor,
        side * (spanX / 4),
        height / 2 + 0.003,
        endZ,
      );
      barge.rotation.z = -side * slopeAngle;
      roof.add(barge);
    }
  }

  return roof;
}

function addParchmentWindow(parent, x, y, z, frameColor, shutterColor) {
  parent.add(box(0.092, 0.09, 0.018, frameColor, x, y, z));
  parent.add(box(0.068, 0.066, 0.014, 0xe8b86b, x, y, z + 0.005, 0x8a5219));
  parent.add(
    box(0.02, 0.08, 0.014, shutterColor, x - 0.054, y, z + 0.004, 0, "wood"),
  );
  parent.add(
    box(0.02, 0.08, 0.014, shutterColor, x + 0.054, y, z + 0.004, 0, "wood"),
  );
}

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
  const boardTint = 0x9c8770;
  const roofTint = 0x8c6d4f;
  const parchmentCream = 0xefe6d5;
  const parchmentGold = 0xe3d3b4;
  const rawHide = 0x8c5e35;
  const stoneTint = 0xb8b2a6;
  const stoneDark = 0x78736a;
  const wallPlaster = 0xdcd3c0;
  const yardEarth = 0x6e5c49;
  const yardGravel = 0x8c8478;
  const iron = 0x262626;

  // 1. Мощёно-гравийный ремесленный дворик с каменной отмосткой (верх на y = 0.036)
  g.add(box(0.9, 0.03, 0.9, yardEarth, 0, 0.015, 0, 0, "soil"));
  g.add(box(0.84, 0.01, 0.84, yardGravel, 0, 0.035, 0, 0, "soil"));

  // 2. Одноэтажная мастерская пергаментщика на каменном цоколе с карнизной плитой
  const hx = -0.15;
  const hz = -0.15;
  const hw = 0.48;
  const hd = 0.42;
  const frontZ = hz + hd / 2;

  g.add(
    stonePlinth(
      hw + 0.02,
      0.115,
      hd + 0.02,
      stoneTint,
      stoneDark,
      hx,
      0.097,
      hz,
      0.018,
      0.01,
    ),
  );
  for (const dx of Array.of(hx - hw / 2, hx + hw / 2)) {
    for (const dz of Array.of(hz - hd / 2, hz + hd / 2)) {
      g.add(box(0.044, 0.1, 0.05, stoneDark, dx, 0.09, dz, 0, "stone"));
    }
  }

  // Известково-глинобитные стены с дубовыми угловыми стойками (y = 0.155..0.41)
  g.add(box(hw, 0.255, hd, wallPlaster, hx, 0.282, hz, 0, "plaster"));
  for (const dx of Array.of(hx - hw / 2 + 0.008, hx + hw / 2 - 0.008)) {
    for (const dz of Array.of(hz - hd / 2 + 0.008, hz + hd / 2 - 0.008)) {
      g.add(box(0.03, 0.256, 0.03, darkWood, dx, 0.283, dz));
    }
  }
  g.add(box(hw + 0.024, 0.022, hd + 0.024, darkWood, hx, 0.418, hz));

  // Крутая тёсовая крыша с зашитым фронтоном, охлупнем и слуховым окошком
  g.add(
    buildParchmentTimberRoof(
      hw + 0.1,
      0.28,
      hd + 0.08,
      roofTint,
      wallPlaster,
      darkWood,
      hx,
      0.43,
      hz,
    ),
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
  g.add(box(0.095, 0.24, 0.095, stoneTint, chimX, 0.59, chimZ, 0, "stone"));
  g.add(
    stonePlinth(
      0.12,
      0.024,
      0.12,
      stoneTint,
      stoneDark,
      chimX,
      0.72,
      chimZ,
      0.01,
      0.005,
    ),
  );
  g.add(box(0.062, 0.01, 0.062, 0x0f172a, chimX, 0.734, chimZ));

  // Дверь мастерской с каменным порогом под плитой и окно со ставнями
  g.add(
    stonePlinth(
      0.15,
      0.032,
      0.08,
      stoneTint,
      stoneDark,
      -0.25,
      0.05,
      0.1,
      0.01,
      0.005,
    ),
  );
  g.add(box(0.115, 0.21, 0.018, darkWood, -0.25, 0.255, frontZ + 0.016));
  g.add(
    box(
      0.095,
      0.195,
      0.014,
      boardTint,
      -0.25,
      0.255,
      frontZ + 0.021,
      0,
      "wood",
    ),
  );
  for (const hy of Array.of(0.2, 0.31)) {
    g.add(box(0.088, 0.013, 0.014, iron, -0.25, hy, frontZ + 0.026));
  }

  addParchmentWindow(g, -0.03, 0.285, frontZ + 0.008, darkWood, weatheredTimber);

  // 3. Дубовый чан золения шкур и колода-кобылка для мездрения
  g.add(cyl(0.082, 0.074, 0.14, 10, agedWood, 0.26, 0.105, -0.25));
  for (const hy of Array.of(0.07, 0.135)) {
    g.add(cyl(0.084, 0.084, 0.012, 10, iron, 0.26, hy, -0.25));
  }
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

  // 6. Стол приёмки шкур и готовые свитки пергамента (по центру спереди)
  g.add(box(0.24, 0.075, 0.15, weatheredTimber, 0.01, 0.072, 0.3, 0, "wood"));
  g.add(box(0.26, 0.018, 0.17, darkWood, 0.01, 0.118, 0.3));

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

  g.userData.chimneys = Array.of({ x: chimX, y: 0.76, z: chimZ, color: "light" });

  return 0.8;
}
