import * as THREE from "three";
import { box, cyl, cone, pitchedRoof, stonePlinth } from "../meshPrimitives.js";

/** Тёсовая двускатная крыша I эпохи с зашитым фронтоном, охлупнем и причелинами */
export function buildTimberRoof({
  spanX,
  height,
  lengthZ,
  gableSurface = "wood",
  gableInsetX = 0.04,
  gableInsetZ = 0.04,
  ridgeColor = 0x3d3126,
  ridgeRadius = 0.015,
  bargeThickness = 0.016,
  bargeDepth = 0.014,
  x = 0,
  y = 0,
  z = 0,
} = {}) {
  const roof = new THREE.Group();
  roof.position.set(x, y, z);

  const innerW = spanX - gableInsetX;
  const innerD = lengthZ - gableInsetZ;
  const gableH = height * (innerW / spanX);
  roof.add(
    pitchedRoof(innerW, gableH, innerD, 0xffffff, 0, 0, 0, gableSurface),
  );
  roof.add(pitchedRoof(spanX, height, lengthZ, 0xffffff, 0, 0.005, 0, "wood"));

  const ridgeLog = cyl(
    ridgeRadius,
    ridgeRadius,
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
  const endOffset = lengthZ / 2 - 0.008;
  for (const endZ of Array.of(-endOffset, endOffset)) {
    for (const side of Array.of(-1, 1)) {
      const barge = box(
        slopeLen,
        bargeThickness,
        bargeDepth,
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

/** Соломенно-камышовая крыша I эпохи с охлупнем, причелинами и коньковыми рогатинами */
export function buildThatchedRoof({
  spanX,
  height,
  lengthZ,
  wallW,
  wallD,
  gableSurface = "wood",
  ridgeColor = 0x544434,
  poleColor = 0x3d3126,
  saddleZList = Array.of(-0.32, 0, 0.32),
  x = 0,
  y = 0,
  z = 0,
} = {}) {
  const roof = new THREE.Group();
  roof.position.set(x, y, z);

  const gableH = height * (wallW / spanX);
  roof.add(pitchedRoof(wallW, gableH, wallD, 0xffffff, 0, 0, 0, gableSurface));
  roof.add(
    pitchedRoof(spanX, height, lengthZ, 0xffffff, 0, 0.006, 0, "thatch"),
  );

  const slopeAngle = Math.atan2(height, spanX / 2);
  const slopeLen = Math.hypot(spanX / 2, height);
  for (const endZ of Array.of(-lengthZ / 2 + 0.008, lengthZ / 2 - 0.008)) {
    for (const side of Array.of(-1, 1)) {
      const barge = box(
        slopeLen,
        0.016,
        0.014,
        poleColor,
        side * (spanX / 4),
        height / 2 + 0.003,
        endZ,
      );
      barge.rotation.z = -side * slopeAngle;
      roof.add(barge);
    }
  }

  const ridgeCap = cyl(
    0.019,
    0.021,
    lengthZ + 0.018,
    8,
    ridgeColor,
    0,
    height + 0.006,
    0,
  );
  ridgeCap.rotation.x = Math.PI / 2;
  roof.add(ridgeCap);

  for (const relZ of saddleZList) {
    const dz = lengthZ * relZ;
    for (const side of Array.of(-1, 1)) {
      const saddle = cyl(
        0.005,
        0.006,
        0.085,
        5,
        poleColor,
        side * 0.024,
        height + 0.002,
        dz,
      );
      saddle.rotation.z = side * 0.72;
      roof.add(saddle);
    }
  }

  return roof;
}

/** Каменный фундамент с карнизной плитой и угловыми контрфорсами без Z-fighting */
export function buildStoneFoundation({
  w,
  h,
  d,
  x = 0,
  y = 0,
  z = 0,
  capH = 0.018,
  overhang = 0.01,
  buttressW = 0.044,
  buttressD = 0.05,
  buttressColor = 0x78736a,
  withButtresses = true,
} = {}) {
  const g = new THREE.Group();
  g.add(
    stonePlinth(
      w + 0.02,
      h,
      d + 0.02,
      0xb8b2a6,
      0x78736a,
      x,
      y,
      z,
      capH,
      overhang,
    ),
  );

  if (withButtresses) {
    const gap = 0.002;
    const bh = Math.max(0.016, h - capH - gap);
    const by = y - capH * 0.5 - gap * 0.5;
    for (const dx of Array.of(x - w / 2, x + w / 2)) {
      for (const dz of Array.of(z - d / 2, z + d / 2)) {
        g.add(
          box(buttressW, bh, buttressD, buttressColor, dx, by, dz, 0, "stone"),
        );
      }
    }
  }
  return g;
}

/** Коробка стен с дубовыми угловыми стойками и верхней обвязкой */
export function buildTimberFrameBox({
  w,
  h,
  d,
  x = 0,
  y = 0,
  z = 0,
  wallSurface = "plaster",
  wallColor = 0xffffff,
  timberColor = 0x3d3126,
  postSize = 0.03,
  withCenterPosts = false,
} = {}) {
  const g = new THREE.Group();
  g.add(box(w, h, d, wallColor, x, y, z, 0, wallSurface));

  const xs = withCenterPosts
    ? Array.of(x - w / 2 + 0.008, x, x + w / 2 - 0.008)
    : Array.of(x - w / 2 + 0.008, x + w / 2 - 0.008);
  const zs = Array.of(z - d / 2 + 0.008, z + d / 2 - 0.008);

  for (const px of xs) {
    for (const pz of zs) {
      g.add(box(postSize, h + 0.002, postSize, timberColor, px, y + 0.001, pz));
    }
  }

  g.add(box(w + 0.024, 0.022, d + 0.024, timberColor, x, y + h / 2 + 0.008, z));
  return g;
}

/** Деревянная дверь в дубовой раме с вертикальными досками, коваными петлями и каменным порогом */
export function buildPeasantDoor({
  x = 0,
  y = 0.255,
  z = 0.14,
  w = 0.115,
  h = 0.21,
  frameColor = 0x3d3126,
  plankColor = 0x735e48,
  ironColor = 0x262626,
  doubleLeaf = false,
  step = null,
} = {}) {
  const g = new THREE.Group();
  g.add(box(w, h, 0.018, frameColor, x, y, z + 0.02));

  const leafW = w - 0.02;
  const leafH = h - 0.015;
  g.add(box(leafW, leafH, 0.014, plankColor, x, y, z + 0.026));

  const seamOffsets = doubleLeaf
    ? Array.of(-leafW * 0.25, 0, leafW * 0.25)
    : Array.of(-leafW * 0.18, leafW * 0.18);
  for (const ox of seamOffsets) {
    const seamW = doubleLeaf && ox === 0 ? 0.012 : 0.005;
    g.add(box(seamW, leafH - 0.004, 0.016, frameColor, x + ox, y, z + 0.028));
  }

  const hingeW = w - 0.029;
  for (const hy of Array.of(y - h * 0.26, y + h * 0.26)) {
    g.add(box(hingeW, 0.011, 0.014, ironColor, x, hy, z + 0.031));
  }

  if (step) {
    g.add(
      stonePlinth(
        step.w ?? w + 0.035,
        step.h ?? 0.034,
        step.d ?? 0.08,
        0xb8b2a6,
        0x78736a,
        step.x ?? x,
        step.y ?? 0.052,
        step.z ?? z + 0.045,
        0.01,
        0.005,
      ),
    );
  }
  return g;
}

/** Единое окно I эпохи с дубовой обвязкой, выступающим подоконником и вертикальными переплётами */
export function buildPeasantWindow({
  x = 0,
  y = 0.285,
  z = 0.14,
  w = 0.062,
  h = 0.068,
  frameColor = 0x3d3126,
  sillColor = 0x5c4a38,
  rotY = 0,
} = {}) {
  const win = new THREE.Group();
  win.position.set(x, y, z);
  win.rotation.y = rotY;

  const frameT = 0.011;
  const depth = 0.014;

  win.add(box(w, h, 0.006, 0xe8b86b, 0, 0, 0.004, 0x8a5219));

  for (const bx of Array.of(-w * 0.18, w * 0.18)) {
    win.add(box(0.005, h, 0.008, frameColor, bx, 0, 0.008));
  }

  win.add(
    box(
      frameT,
      h + frameT * 2,
      depth,
      frameColor,
      -w / 2 - frameT / 2,
      0,
      depth / 2,
    ),
  );
  win.add(
    box(
      frameT,
      h + frameT * 2,
      depth,
      frameColor,
      w / 2 + frameT / 2,
      0,
      depth / 2,
    ),
  );
  win.add(box(w, frameT, depth, frameColor, 0, h / 2 + frameT / 2, depth / 2));
  win.add(
    box(
      w + frameT * 2 + 0.012,
      frameT,
      depth + 0.006,
      sillColor,
      0,
      -h / 2 - frameT / 2,
      depth / 2 + 0.003,
    ),
  );

  return win;
}

/** Деревянный верстак / прилавок с толстой крышкой */
export function buildWorkBench({
  w,
  h,
  d,
  x = 0,
  y = 0,
  z = 0,
  topColor = 0x3d3126,
  topH = 0.016,
  overhang = 0.01,
} = {}) {
  const g = new THREE.Group();
  g.add(box(w, h, d, 0xffffff, x, y, z, 0, "wood"));
  g.add(
    box(
      w + overhang * 2,
      topH,
      d + overhang * 2,
      topColor,
      x,
      y + h / 2 + topH / 2 - 0.001,
      z,
    ),
  );
  return g;
}

/** Односкатный навес на столбах */
export function buildLeanToShed({
  posts,
  postSize = 0.024,
  postColor = 0x3d3126,
  roofSize,
  roofPos,
  roofRot = Array.of(0.22, 0, 0),
  roofSurface = "wood",
} = {}) {
  const g = new THREE.Group();
  for (const [px, py, pz, ph] of posts) {
    g.add(box(postSize, ph, postSize, postColor, px, py, pz));
  }
  const roof = box(
    roofSize[0],
    roofSize[1],
    roofSize[2],
    0xffffff,
    roofPos[0],
    roofPos[1],
    roofPos[2],
    0,
    roofSurface,
  );
  roof.rotation.set(roofRot[0] || 0, roofRot[1] || 0, roofRot[2] || 0);
  g.add(roof);
  return g;
}

/** Дымоход I эпохи без каменного пояса и с аккуратным устьем */
export function buildEra1Chimney({
  tiers,
  capSize,
  capPos,
  flueSize,
  fluePos,
  surface = "plaster",
} = {}) {
  const g = new THREE.Group();
  const topTier = tiers[tiers.length - 1];
  const topColor = topTier?.color ?? 0xffffff;
  const topSurface = topTier?.surface ?? surface;

  for (const t of tiers) {
    g.add(
      box(
        t.size[0],
        t.size[1],
        t.size[2],
        t.color ?? 0xffffff,
        t.pos[0],
        t.pos[1],
        t.pos[2],
        0,
        t.surface ?? surface,
      ),
    );
  }

  let topSurfaceY = topTier ? topTier.pos[1] + topTier.size[1] / 2 : fluePos[1];

  if (capSize && capPos) {
    const rimH = Math.min(capSize[1], 0.016);
    const rimY = capPos[1] - 0.004;
    g.add(
      box(
        capSize[0] * 0.92,
        rimH,
        capSize[2] * 0.92,
        topColor,
        capPos[0],
        rimY,
        capPos[2],
        0,
        topSurface,
      ),
    );
    topSurfaceY = rimY + rimH / 2;
  }

  const maxFlueW = topTier ? topTier.size[0] * 0.84 : flueSize[0] * 1.1;
  const maxFlueD = topTier ? topTier.size[2] * 0.84 : flueSize[2] * 1.1;
  const wideW = Math.min(maxFlueW, flueSize[0] * 1.1);
  const wideD = Math.min(maxFlueD, flueSize[2] * 1.1);
  const holeH = 0.004;

  g.add(
    box(
      wideW,
      holeH,
      wideD,
      0x0f172a,
      fluePos[0],
      topSurfaceY + holeH / 2,
      fluePos[2],
    ),
  );
  return g;
}

/** Бревенчатый сруб с перерубами по углам */
export function buildLogWalls({
  w,
  h,
  d,
  x = 0,
  y = 0,
  z = 0,
  rows = 5,
  logRadius = 0.03,
  overhang = 0.08,
  coreColor = 0x3d3126,
  darkLogColor = 0x5c4a38,
  lightLogColor = 0x7a6248,
} = {}) {
  const g = new THREE.Group();
  g.add(box(w, h, d, coreColor, x, y, z));
  const baseY = y - h / 2;
  const stepY = h / rows;
  for (let i = 0; i < rows; i++) {
    const ly = baseY + stepY * (i + 0.5);
    const col = i % 2 === 0 ? darkLogColor : lightLogColor;
    for (const dz of Array.of(-d / 2 - 0.005, d / 2 + 0.005)) {
      const logX = cyl(
        logRadius,
        logRadius,
        w + overhang,
        8,
        col,
        x,
        ly,
        z + dz,
      );
      logX.rotation.z = Math.PI / 2;
      g.add(logX);
    }
    for (const dx of Array.of(-w / 2 - 0.005, w / 2 + 0.005)) {
      const logZ = cyl(
        logRadius,
        logRadius,
        d + overhang,
        8,
        col,
        x + dx,
        ly,
        z,
      );
      logZ.rotation.x = Math.PI / 2;
      g.add(logZ);
    }
  }
  return g;
}
/** Каменный колодец с плитой оголовка, стойками и двускатной крышей */
export function buildStoneWell({
  x = 0,
  z = 0,
  size = 0.125,
  height = 0.082,
  baseY = 0.03,
  roofW = 0.15,
  roofH = 0.065,
  roofD = 0.17,
  roofColor = 0xffffff,
  roofSurface = "wood",
  postH = 0.165,
  withRoller = true,
} = {}) {
  const g = new THREE.Group();
  const darkWood = 0x3d3126;
  g.add(
    stonePlinth(
      size,
      height,
      size,
      0xb8b2a6,
      0x78736a,
      x,
      baseY + height / 2,
      z,
      0.012,
      0.008,
    ),
  );
  const topY = baseY + height;
  g.add(cyl(size * 0.37, size * 0.37, 0.008, 10, 0x2b6cb0, x, topY + 0.002, z));
  for (const dz of Array.of(-size / 2, size / 2)) {
    g.add(box(0.016, postH, 0.016, darkWood, x, topY + postH * 0.4, z + dz));
  }
  g.add(
    pitchedRoof(
      roofW,
      roofH,
      roofD,
      roofColor,
      x,
      topY + postH * 0.88,
      z,
      roofSurface,
    ),
  );
  if (withRoller) {
    const roller = cyl(
      0.01,
      0.01,
      size * 0.85,
      8,
      0x7a6248,
      x,
      topY + postH * 0.48,
      z,
    );
    roller.rotation.x = Math.PI / 2;
    g.add(roller);
  }
  return g;
}
/** Стог сена на деревянном настиле с центральным шестом */
export function buildHaystack({
  x = 0,
  z = 0,
  baseY = 0.03,
  radius = 0.12,
  bodyH = 0.15,
  coneH = 0.12,
  bodyColor = 0xd9b666,
  coneColor = 0xc9a354,
} = {}) {
  const g = new THREE.Group();
  const darkWood = 0x3d3126;
  g.add(
    cyl(radius + 0.02, radius + 0.02, 0.016, 12, darkWood, x, baseY + 0.008, z),
  );
  g.add(
    cyl(
      radius * 0.95,
      radius * 1.12,
      bodyH,
      12,
      bodyColor,
      x,
      baseY + 0.012 + bodyH / 2,
      z,
    ),
  );
  g.add(
    cone(
      radius,
      coneH,
      12,
      coneColor,
      x,
      baseY + 0.012 + bodyH + coneH / 2 - 0.004,
      z,
    ),
  );
  g.add(
    cyl(
      0.009,
      0.011,
      bodyH + coneH + 0.05,
      8,
      darkWood,
      x,
      baseY + (bodyH + coneH + 0.05) / 2,
      z,
    ),
  );
  return g;
}
/** Плетёная изгородь из ивовых прутьев без угловых пересечений */
export function buildWattleFence({
  posts,
  segments,
  stakeColor = 0x3d3126,
  postHeight = 0.115,
  postY = 0.078,
  railHeight = 0.072,
  railY = 0.068,
  topY = 0.106,
} = {}) {
  const g = new THREE.Group();
  for (const [px, pz] of posts) {
    g.add(cyl(0.012, 0.015, postHeight, 8, stakeColor, px, postY, pz));
  }
  for (const [w, d, x, z] of segments) {
    const alongX = Boolean(w && w > 0);
    const segW = alongX ? Math.max(0.02, w - 0.014) : 0.013;
    const segD = alongX ? 0.013 : Math.max(0.02, d - 0.014);
    const capW = alongX ? Math.max(0.02, w - 0.012) : 0.016;
    const capD = alongX ? 0.016 : Math.max(0.02, d - 0.012);
    const capY = alongX ? topY : topY - 0.002;
    g.add(box(segW, railHeight, segD, 0xffffff, x, railY, z, 0, "wood"));
    g.add(box(capW, 0.012, capD, stakeColor, x, capY, z));
  }
  return g;
}
/** Холщовый мешок с перевязкой */
export function buildGrainSack({
  x = 0,
  baseY = 0.035,
  z = 0,
  radiusTop = 0.042,
  radiusBot = 0.05,
  height = 0.11,
  clothColor = 0xe8dec8,
  tieColor = 0x5c4a38,
} = {}) {
  const g = new THREE.Group();
  g.add(
    cyl(
      radiusTop,
      radiusBot,
      height,
      8,
      clothColor,
      x,
      baseY + height * 0.5,
      z,
    ),
  );
  g.add(
    cyl(
      radiusTop + 0.003,
      radiusTop + 0.003,
      0.011,
      8,
      tieColor,
      x,
      baseY + height * 0.72,
      z,
    ),
  );
  return g;
}
/** Деревянная бочка / кадка с обручами и опциональным содержимым (вода, раствор) */
export function buildBarrel({
  x = 0,
  baseY = 0.035,
  z = 0,
  radius = 0.038,
  height = 0.105,
  woodColor = 0x5c4a38,
  hoopColor = 0x262626,
  fillColor = null,
} = {}) {
  const g = new THREE.Group();
  g.add(
    cyl(
      radius,
      radius * 0.95,
      height,
      10,
      woodColor,
      x,
      baseY + height * 0.5,
      z,
    ),
  );
  g.add(
    cyl(
      radius + 0.003,
      radius + 0.003,
      0.011,
      10,
      hoopColor,
      x,
      baseY + height * 0.28,
      z,
    ),
  );
  g.add(
    cyl(
      radius + 0.003,
      radius + 0.003,
      0.011,
      10,
      hoopColor,
      x,
      baseY + height * 0.72,
      z,
    ),
  );
  if (fillColor !== null) {
    g.add(
      cyl(
        radius * 0.85,
        radius * 0.85,
        0.007,
        10,
        fillColor,
        x,
        baseY + height + 0.001,
        z,
      ),
    );
  }
  return g;
}
/** Штабель или поленница брёвен со светлыми торцами */
export function buildLogPile({
  logs,
  length = 0.16,
  radius = 0.028,
  barkColor = 0x7a6248,
  cutColor = 0xe8dec8,
  axis = "z",
  segments = 8,
} = {}) {
  const g = new THREE.Group();
  for (const [x, y, z] of logs) {
    const log = cyl(radius, radius, length, segments, barkColor, x, y, z);
    if (axis === "z") log.rotation.x = Math.PI / 2;
    else if (axis === "x") log.rotation.z = Math.PI / 2;
    g.add(log);
    const cut = cyl(
      radius * 0.78,
      radius * 0.78,
      length + 0.005,
      segments,
      cutColor,
      x,
      y,
      z,
    );
    if (axis === "z") cut.rotation.x = Math.PI / 2;
    else if (axis === "x") cut.rotation.z = Math.PI / 2;
    g.add(cut);
  }
  return g;
}
/** Вращающийся точильный круг на деревянной станине с чистым зазором над тумбой */
export function buildGrindstone({
  x = 0.16,
  z = 0.28,
  baseY = 0.025,
  pedestalW = 0.12,
  pedestalH = 0.085,
  pedestalD = 0.085,
  postH = 0.095,
  wheelRadius = 0.068,
  wheelWidth = 0.024,
  axleLen = 0.135,
  axleOffsetX = 0,
  crankX = 0.072,
  handleX = 0.095,
  woodColor = 0x5c4a38,
  postColor = 0x3d3126,
  stoneColor = 0xb8b2a6,
  handleColor = 0x7a6248,
} = {}) {
  const group = new THREE.Group();
  const pedY = baseY + pedestalH / 2;
  group.add(
    box(pedestalW, pedestalH, pedestalD, woodColor, x, pedY, z, 0, "wood"),
  );
  const postOffset = pedestalW * 0.4;
  const postY = baseY + pedestalH + postH / 2 - 0.005;
  for (const sx of Array.of(x - postOffset, x + postOffset)) {
    group.add(box(0.018, postH, 0.024, postColor, sx, postY, z));
  }
  const rotor = new THREE.Group();
  rotor.position.set(x, baseY + pedestalH + postH - 0.015, z);
  const disc = cyl(
    wheelRadius,
    wheelRadius,
    wheelWidth,
    16,
    stoneColor,
    0,
    0,
    0,
  );
  disc.rotation.z = Math.PI / 2;
  rotor.add(disc);
  const axle = cyl(0.011, 0.011, axleLen, 8, 0x262626, axleOffsetX, 0, 0);
  axle.rotation.z = Math.PI / 2;
  rotor.add(axle);
  rotor.add(box(0.012, 0.042, 0.012, 0x262626, crankX, 0.016, 0));
  rotor.add(box(0.034, 0.013, 0.013, handleColor, handleX, 0.031, 0));
  group.add(rotor);
  return { group, rotor };
}
/** Уличный фонарь I эпохи на дубовом столбе с кованым кронштейном */
export function buildStreetLantern({
  x = 0,
  z = 0,
  baseY = 0.03,
  postH = 0.36,
  armX = -0.03,
  lanternX = -0.06,
  postColor = 0x3d3126,
  emissiveColor = 0x8a5219,
} = {}) {
  const g = new THREE.Group();
  const topY = baseY + postH;
  g.add(box(0.028, postH, 0.028, postColor, x, baseY + postH / 2, z));
  g.add(box(0.08, 0.016, 0.016, 0x262626, x + armX, topY - 0.01, z));
  g.add(
    box(
      0.046,
      0.056,
      0.046,
      0xe8b86b,
      x + lanternX,
      topY - 0.048,
      z,
      emissiveColor,
    ),
  );
  return g;
}
/** Открытый четырёхстоечный навес I эпохи с тёсовой двускатной крышей */
export function buildTimberCanopy({
  x = 0,
  z = 0,
  baseY = 0.03,
  postSpanX = 0.22,
  postSpanZ = 0.24,
  postH = 0.28,
  postSize = 0.026,
  postColor = 0x3d3126,
  roofSpanX = 0.28,
  roofHeight = 0.11,
  roofLengthZ = 0.3,
} = {}) {
  const g = new THREE.Group();
  const halfX = postSpanX / 2;
  const halfZ = postSpanZ / 2;
  const postY = baseY + postH / 2;
  for (const dx of Array.of(x - halfX, x + halfX)) {
    for (const dz of Array.of(z - halfZ, z + halfZ)) {
      g.add(box(postSize, postH, postSize, postColor, dx, postY, dz));
    }
  }
  g.add(
    buildTimberRoof({
      spanX: roofSpanX,
      height: roofHeight,
      lengthZ: roofLengthZ,
      ridgeRadius: 0.014,
      bargeThickness: 0.015,
      bargeDepth: 0.013,
      x,
      y: baseY + postH,
      z,
    }),
  );
  return g;
}
/** Глинобитное/каменное чело топки или горна I эпохи с тлеющим углём */
export function buildClayFirebox({
  x = 0,
  y = 0.14,
  z = 0,
  openingW = 0.084,
  openingH = 0.076,
  pillarW = 0.026,
  depth = 0.042,
  wallColor = 0xc2b297,
  lintelColor = null,
  surface = null,
  fireColor = 0xd97706,
  fireEmissive = 0xf59e0b,
} = {}) {
  const g = new THREE.Group();
  const offset = openingW / 2 + pillarW / 2;
  const lintelW = openingW + pillarW * 2 + 0.006;
  for (const px of Array.of(x - offset, x + offset)) {
    g.add(box(pillarW, openingH, depth, wallColor, px, y, z, 0, surface));
  }
  g.add(
    box(
      lintelW,
      pillarW,
      depth + 0.006,
      lintelColor ?? wallColor,
      x,
      y + openingH / 2 + pillarW / 2 - 0.001,
      z,
      0,
      surface,
    ),
  );
  g.add(
    box(
      openingW,
      openingH,
      depth * 0.65,
      fireColor,
      x,
      y,
      z - 0.003,
      fireEmissive,
    ),
  );
  return g;
}
