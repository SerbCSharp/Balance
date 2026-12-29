import * as THREE from "three";
import {
  box,
  cyl,
  cone,
  pitchedRoof,
  romanArch,
  solidArchGlow,
  renaissanceColumn,
  tiledRoof,
  waterWheel,
} from "../meshPrimitives.js";

/** Перевязанный угловой руст по 4 углам ренессансного корпуса */
export function buildCornerQuoins({
  x = 0,
  z = 0,
  halfW,
  halfD,
  startY = 0.13,
  rows = 3,
  stepY = 0.064,
  longSize = 0.066,
  shortSize = 0.046,
  thicknessRatio = 0.72,
  outset = 0.004,
  color = 0xcbd5e1,
} = {}) {
  const g = new THREE.Group();
  const h = stepY * thicknessRatio;

  for (const dirX of Array.of(-1, 1)) {
    for (const dirZ of Array.of(-1, 1)) {
      const cornerX = x + dirX * (halfW + outset);
      const cornerZ = z + dirZ * (halfD + outset);

      for (let row = 0; row < rows; row++) {
        const ry = startY + row * stepY;
        const isLongX = row % 2 === 0;
        const qw = isLongX ? longSize : shortSize;
        const qd = isLongX ? shortSize : longSize;
        const cx = cornerX - dirX * (qw / 2);
        const cz = cornerZ - dirZ * (qd / 2);
        g.add(box(qw, h, qd, color, cx, ry, cz));
      }
    }
  }
  return g;
}

/** Ренессансная черепичная кровля coppi со светлым тимпаном и деревянными стропильными консолями */
export function buildCoppiRoof({
  w,
  h,
  d,
  x = 0,
  y = 0,
  z = 0,
  roofColor = 0xb91c1c,
  ridgeColor = 0x991b1b,
  gableColor = 0xfef3c7,
  gableSurface = null,
  consoleColor = 0x451a03,
  withGable = true,
  rotated = false,
  consolesZ = null,
  bothSidesConsoles = false,
  consoleY = -0.024,
  consoleSize = [0.018, 0.024, 0.05],
  consoleXs = Array.of(),
} = {}) {
  const g = new THREE.Group();
  g.position.set(x, y, z);

  const roofPart = new THREE.Group();
  if (rotated) {
    roofPart.rotation.y = Math.PI / 2;
  }

  if (withGable) {
    roofPart.add(
      pitchedRoof(
        w - 0.045,
        h * 0.88,
        d - 0.045,
        gableColor,
        0,
        0,
        0,
        gableSurface,
      ),
    );
  }
  roofPart.add(tiledRoof(w, h, d, roofColor, ridgeColor, 0, 0, 0));
  g.add(roofPart);

  if (consolesZ !== null && consoleXs.length > 0) {
    const zSides = bothSidesConsoles
      ? Array.of(consolesZ, -consolesZ)
      : Array.of(consolesZ);
    for (const cz of zSides) {
      for (const cx of consoleXs) {
        g.add(
          box(
            consoleSize[0],
            consoleSize[1],
            consoleSize[2],
            consoleColor,
            cx - x,
            consoleY,
            cz,
          ),
        );
      }
    }
  }

  return g;
}

/** Ренессансная арочная лоджия (колонны и полуциркульные арки до карниза) */
export function buildArcadeLoggia({
  colXs,
  baseY = 0.09,
  archY = 0.238,
  z = 0,
  colRadius = 0.015,
  colHeight = 0.148,
  archThick = 0.017,
  archDepth = 0.032,
  wallColor = 0xfef3c7,
  columnColor = 0xf8fafc,
  trimColor = 0xcbd5e1,
} = {}) {
  const g = new THREE.Group();

  for (let i = 1; i < colXs.length - 1; i++) {
    g.add(
      renaissanceColumn(
        colRadius,
        colHeight,
        columnColor,
        colXs[i],
        baseY,
        z,
        trimColor,
      ),
    );
  }

  for (let i = 0; i < colXs.length - 1; i++) {
    const span = colXs[i + 1] - colXs[i];
    const innerR = span * 0.5 - archThick;
    const midX = (colXs[i] + colXs[i + 1]) / 2;
    g.add(
      romanArch(
        innerR,
        archThick,
        archDepth,
        wallColor,
        midX,
        archY,
        z,
        columnColor,
      ),
    );
  }

  return g;
}

/** Арочный каменный входной портал ренессансного здания с дубовой дверью и порогом */
export function buildArchedPortal({
  x = 0,
  z = 0,
  baseY = 0.04,
  innerR = 0.038,
  pillarW = 0.022,
  doorH = 0.145,
  depth = 0.028,
  stoneColor = 0x94a3b8,
  keystoneColor = 0x475569,
  doorColor = 0x78350f,
  ironColor = null,
  withStep = true,
  stepW = null,
  stepH = 0.02,
  stepD = 0.055,
  stepZOffset = 0.02,
} = {}) {
  const g = new THREE.Group();
  const doorW = innerR * 2;
  const centerY = baseY + doorH / 2;

  if (withStep) {
    g.add(
      box(
        stepW ?? doorW + pillarW * 2 + 0.01,
        stepH,
        stepD,
        stoneColor,
        x,
        baseY + stepH / 2 - 0.005,
        z + stepZOffset,
      ),
    );
  }

  for (const px of Array.of(
    x - innerR - pillarW / 2,
    x + innerR + pillarW / 2,
  )) {
    g.add(box(pillarW, doorH, depth, stoneColor, px, centerY, z + 0.008));
  }

  g.add(
    romanArch(
      innerR,
      pillarW,
      depth,
      stoneColor,
      x,
      baseY + doorH,
      z + 0.008,
      keystoneColor,
    ),
  );
  g.add(box(doorW, doorH, depth * 0.85, doorColor, x, centerY, z + 0.006));

  if (ironColor) {
    for (const hy of Array.of(baseY + doorH * 0.3, baseY + doorH * 0.76)) {
      g.add(
        box(doorW * 0.86, 0.012, depth * 0.96, ironColor, x, hy, z + 0.009),
      );
    }
  }

  return g;
}

/** Прямоугольная ренессансная дверь с наличником, вертикальными досками, петлями и сандриком */
export function buildRenaissanceDoor({
  x = 0,
  y = 0.18,
  z = 0,
  w = 0.114,
  h = 0.17,
  frameColor = 0x3b2414,
  leafColor = 0x78350f,
  ironColor = 0x1e293b,
  surroundColor = null,
  withPediment = false,
  step = null,
} = {}) {
  const g = new THREE.Group();

  if (step) {
    g.add(
      box(
        step.w ?? w + 0.03,
        step.h ?? 0.02,
        step.d ?? 0.05,
        step.color ?? surroundColor ?? 0xcbd5e1,
        step.x ?? x,
        step.y ?? y - h / 2 - 0.008,
        step.z ?? z + 0.02,
      ),
    );
  }

  if (surroundColor) {
    g.add(
      box(w + 0.024, h + 0.018, 0.02, surroundColor, x, y + 0.003, z + 0.006),
    );
    if (withPediment) {
      g.add(
        box(
          w + 0.04,
          0.016,
          0.032,
          surroundColor,
          x,
          y + h / 2 + 0.018,
          z + 0.01,
        ),
      );
    }
  }

  g.add(box(w, h + 0.01, 0.02, frameColor, x, y, z + 0.009));

  const leafW = w - 0.022;
  g.add(box(leafW, h - 0.004, 0.014, leafColor, x, y, z + 0.015));

  for (const ox of Array.of(-leafW * 0.18, leafW * 0.18)) {
    g.add(box(0.005, h - 0.008, 0.016, frameColor, x + ox, y, z + 0.017));
  }
  for (const hy of Array.of(y - h * 0.25, y + h * 0.25)) {
    g.add(box(leafW - 0.01, 0.01, 0.014, ironColor, x, hy, z + 0.02));
  }

  return g;
}

/** Ренессансное окно с переплётом, подоконником и ставнями */
export function buildShutteredWindow({
  x = 0,
  y = 0.2,
  z = 0,
  w = 0.068,
  h = 0.076,
  frameColor = 0x3b2414,
  shutterColor = 0x4d6b3c,
  sillColor = 0x6b4226,
  rotY = 0,
  withShutters = true,
} = {}) {
  const win = new THREE.Group();
  win.position.set(x, y, z);
  win.rotation.y = rotY;

  win.add(box(w + 0.016, h + 0.016, 0.014, frameColor, 0, 0, 0.005));
  win.add(box(w, h, 0.01, 0xfef08a, 0, 0, 0.009, 0xd97706));
  win.add(box(0.006, h, 0.013, frameColor, 0, 0, 0.011));
  win.add(box(w, 0.006, 0.013, frameColor, 0, 0.005, 0.011));
  win.add(box(w + 0.026, 0.01, 0.022, sillColor, 0, -h / 2 - 0.008, 0.009));

  if (withShutters) {
    for (const side of Array.of(-1, 1)) {
      const shutter = new THREE.Group();
      shutter.position.set(side * (w / 2 + 0.009), 0, 0.011);
      shutter.rotation.y = side * -0.24;
      shutter.add(
        box(0.028, h, 0.008, shutterColor, side * 0.014, 0, 0, 0, "wood"),
      );
      shutter.add(box(0.022, 0.005, 0.01, 0x1e293b, side * 0.013, h * 0.28, 0));
      shutter.add(
        box(0.022, 0.005, 0.01, 0x1e293b, side * 0.013, -h * 0.28, 0),
      );
      win.add(shutter);
    }
  }
  return win;
}

/** Ступенчатый ренессансный щипец с обелисками-пинаклями, окном и навершием */
export function buildSteppedGable({
  x = 0,
  z = 0,
  sideZ = 1,
  wallColor = 0xfde68a,
  trimColor = 0xcbd5e1,
  finialColor = 0xd97706,
  tiers = Array.of(
    { w: 0.38, h: 0.114, y: 0.794 },
    { w: 0.25, h: 0.11, y: 0.906 },
    { w: 0.13, h: 0.09, y: 1.006 },
  ),
  depth = 0.036,
  obeliskX = 0.148,
  obeliskY = 0.888,
  winY = 0.885,
  winW = 0.064,
  winH = 0.072,
  sillColor = null,
  withCraneBeam = false,
  craneBeamY = null,
} = {}) {
  const g = new THREE.Group();

  for (const t of tiers) {
    g.add(box(t.w, t.h, depth, wallColor, x, t.y, z));
    g.add(
      box(
        t.w + 0.03,
        0.018,
        depth + 0.008,
        trimColor,
        x,
        t.y + t.h / 2 + 0.006,
        z,
      ),
    );
  }

  const topTier = tiers[tiers.length - 1];
  if (topTier) {
    g.add(
      cone(
        0.024,
        0.058,
        8,
        finialColor,
        x,
        topTier.y + topTier.h / 2 + 0.042,
        z,
      ),
    );
  }

  if (obeliskX > 0) {
    for (const px of Array.of(x - obeliskX, x + obeliskX)) {
      g.add(cone(0.015, 0.04, 6, trimColor, px, obeliskY, z + sideZ * 0.01));
    }
  }

  const winZ = z + sideZ * (depth * 0.42);
  g.add(box(winW + 0.022, winH + 0.022, 0.018, trimColor, x, winY, winZ));
  g.add(
    box(winW, winH, 0.022, 0xfef08a, x, winY, winZ + sideZ * 0.002, 0xf59e0b),
  );
  if (sillColor) {
    g.add(
      box(
        winW + 0.032,
        0.012,
        0.026,
        sillColor,
        x,
        winY - winH / 2 - 0.015,
        winZ + sideZ * 0.003,
      ),
    );
  }

  if (withCraneBeam && sideZ === 1 && topTier) {
    g.add(
      box(
        0.022,
        0.022,
        0.08,
        0x451a03,
        x,
        craneBeamY ?? topTier.y - 0.01,
        z + 0.036,
      ),
    );
  }

  return g;
}

/** Цеховая вывеска гильдии на кованом кронштейне */
export function buildGuildSign({
  x = -0.4,
  y = 0.47,
  z = 0,
  dir = -1,
  bracketLen = 0.1,
  ironColor = 0x1e293b,
  emblemColor = 0xd97706,
  shape = "disc",
} = {}) {
  const g = new THREE.Group();
  g.add(box(bracketLen, 0.015, 0.015, ironColor, x, y, z));

  const signX = x + dir * (bracketLen * 0.3);
  if (shape === "book") {
    g.add(box(0.055, 0.068, 0.016, emblemColor, signX, y - 0.05, z));
    g.add(box(0.042, 0.054, 0.024, 0xffffff, signX, y - 0.05, z));
  } else {
    const disc = cyl(
      0.036,
      0.036,
      0.015,
      12,
      emblemColor,
      signX,
      y - 0.055,
      z + 0.01,
    );
    disc.rotation.z = Math.PI / 2;
    g.add(disc);
  }
  return g;
}
/** Жалюзийное окно сушильного яруса / бельведера II эпохи */
export function buildTimberLouvreWindow({
  x = 0,
  y = 0.37,
  z = 0,
  w = 0.082,
  h = 0.084,
  slatCount = 3,
  frameColor = 0x451a03,
  slatColor = 0x92400e,
} = {}) {
  const g = new THREE.Group();
  g.add(box(w, h, 0.018, frameColor, x, y, z));
  const half = Math.floor(slatCount / 2);
  const step = (h * 0.65) / Math.max(1, slatCount - 1);
  for (let i = -half; i <= half; i++) {
    const slat = box(
      w * 0.8,
      0.011,
      0.022,
      slatColor,
      x,
      y + i * step,
      z + 0.003,
    );
    slat.rotation.x = 0.35;
    g.add(slat);
  }
  return g;
}
/** Слуховое окно-люкарна на черепичной кровле II эпохи */
export function buildDormerWindow({
  x = 0,
  y = 0.635,
  z = 0,
  w = 0.11,
  h = 0.095,
  d = 0.1,
  wallColor = 0xfef3c7,
  roofColor = 0x9a3412,
  trimColor = 0xcbd5e1,
} = {}) {
  const g = new THREE.Group();
  g.add(box(w, h, d, wallColor, x, y, z));
  g.add(pitchedRoof(w + 0.03, h * 0.58, d + 0.02, roofColor, x, y + h / 2, z));
  const frontZ = z + d / 2;
  const winY = y + h * 0.14;
  g.add(box(w * 0.56, h * 0.56, 0.018, trimColor, x, winY, frontZ + 0.001));
  g.add(
    box(w * 0.38, h * 0.38, 0.022, 0xfef08a, x, winY, frontZ + 0.003, 0xf59e0b),
  );
  return g;
}
/** Верхнебойное водяное колесо с каменным отводным каналом и деревянным акведуком */
export function buildMillWaterSystem({
  wheelX = -0.32,
  wheelZ = -0.14,
  wheelRadius = 0.145,
  wheelWidth = 0.088,
  wheelY = 0.19,
  axleLen = 0.28,
  axleCenterX = -0.23,
  flumeY = 0.36,
  stoneColor = 0x64748b,
  oakColor = 0x78350f,
  darkWood = 0x451a03,
  timberColor = 0x92400e,
} = {}) {
  const g = new THREE.Group();
  const waterBlue = 0x0284c7;
  const waterFoam = 0x7dd3fc;
  g.add(box(0.18, 0.024, 0.86, stoneColor, wheelX, 0.032, 0));
  g.add(box(0.12, 0.028, 0.84, waterBlue, wheelX, 0.034, 0));
  for (const bz of Array.of(-0.38, -0.26)) {
    g.add(
      box(
        0.11,
        flumeY - 0.04,
        0.07,
        stoneColor,
        wheelX,
        (flumeY + 0.02) / 2,
        bz,
      ),
    );
  }
  g.add(box(0.11, 0.032, 0.24, oakColor, wheelX, flumeY, -0.28));
  g.add(box(0.072, 0.016, 0.24, waterBlue, wheelX, flumeY + 0.016, -0.28));
  g.add(box(0.064, 0.105, 0.022, waterFoam, wheelX, flumeY - 0.038, -0.165));
  g.add(box(0.11, 0.014, 0.24, waterFoam, wheelX, 0.05, wheelZ));
  g.add(box(0.055, 0.165, 0.095, stoneColor, wheelX - 0.085, 0.112, wheelZ));
  const mainAxle = cyl(
    0.022,
    0.022,
    axleLen,
    10,
    darkWood,
    axleCenterX,
    wheelY,
    wheelZ,
  );
  mainAxle.rotation.z = Math.PI / 2;
  g.add(mainAxle);
  const rotor = waterWheel(
    wheelRadius,
    wheelWidth,
    oakColor,
    darkWood,
    timberColor,
    wheelX,
    wheelY,
    wheelZ,
  );
  g.add(rotor);
  return { group: g, rotor };
}
/** Кирпичная дымовая труба II эпохи с травертиновым карнизом и устьем дымохода */
export function buildEra2Chimney({
  x = 0,
  y = 0.56,
  z = 0,
  w = 0.12,
  h = 0.52,
  brickColor = 0x7f1d1d,
  trimColor = 0xcbd5e1,
  surface = null,
} = {}) {
  const g = new THREE.Group();
  const topY = y + h / 2;
  g.add(box(w, h, w, brickColor, x, y, z, 0, surface));
  g.add(box(w + 0.03, 0.024, w + 0.03, trimColor, x, topY + 0.01, z));
  g.add(box(w * 0.68, 0.01, w * 0.68, 0x0f172a, x, topY + 0.024, z));
  return g;
}
/** Сводчатая ренессансная топка/горн с полуциркульной аркой и бесшовным пламенем */
export function buildArchedFirebox({
  x = 0,
  z = 0,
  baseY = 0.08,
  legH = 0.08,
  innerR = 0.042,
  archThick = 0.018,
  depth = 0.032,
  wallColor = 0x991b1b,
  keystoneColor = 0xcbd5e1,
  pillarColor = null,
  fireColor = 0xf97316,
  fireEmissive = 0xfef08a,
  emissiveIntensity = 0.4,
} = {}) {
  const g = new THREE.Group();
  if (pillarColor && legH > 0) {
    const pillarY = baseY + legH / 2;
    const offset = innerR + archThick / 2;
    g.add(
      box(archThick, legH, depth, pillarColor, x - offset, pillarY, z + 0.002),
    );
    g.add(
      box(archThick, legH, depth, pillarColor, x + offset, pillarY, z + 0.002),
    );
  }
  g.add(
    romanArch(
      innerR,
      archThick,
      depth,
      wallColor,
      x,
      baseY + legH,
      z + 0.002,
      keystoneColor,
    ),
  );
  g.add(
    solidArchGlow(
      innerR - 0.001,
      legH,
      depth * 0.8,
      fireColor,
      fireEmissive,
      x,
      baseY,
      z,
      emissiveIntensity,
    ),
  );
  return g;
}
