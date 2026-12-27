import * as THREE from "three";
import { box, cyl, cone, pitchedRoof } from "../meshPrimitives.js";

const MEDIEVAL_VARIANTS = Array.of(
  {
    wallTint: 0xd4c7b0, // Глинобитная мазанка (сплошная обмазка по плетню)
    thatchTint: 0xa69470, // Серо-соломенный выгоревший тростник
    ridgeColor: 0x5c4a38,
    timberColor: 0x4f3f30,
    style: "cob",
    mirrorX: false,
    yardProp: "well",
  },
  {
    wallTint: 0x8c735b, // Старый посеревший сруб
    thatchTint: 0x8f8063, // Старая замшелая солома
    ridgeColor: 0x45372a,
    timberColor: 0x5c4938,
    style: "log",
    mirrorX: true,
    yardProp: "woodpile",
  },
  {
    wallTint: 0xc2b297, // Серо-охристая глина
    thatchTint: 0xb39e74, // Ржаная солома
    ridgeColor: 0x544434,
    timberColor: 0x4a3b2c,
    style: "stone_base",
    mirrorX: false,
    yardProp: "haystack",
  },
);

const RENAISSANCE_VARIANTS = Array.of(
  {
    wallTint: 0xf4eee1, // Белёная известковая штукатурка XVI века
    roofTint: 0xc85232, // Терракотовая черепица coppi
    ridgeColor: 0x8a331c,
    timberColor: 0x5c3a21, // Пропитанный дуб фахверка
    shutterColor: 0x4d6b3c, // Крашеные ставни (зелёная охра)
    mirrorX: false,
    yardProp: "well",
  },
  {
    wallTint: 0xefe3c8, // Тёплая охристая штукатурка
    roofTint: 0xb8482a, // Обожжённая черепица
    ridgeColor: 0x7c2d12,
    timberColor: 0x4a2e19,
    shutterColor: 0x8c4d1f, // Дубовые ставни
    mirrorX: true,
    yardProp: "woodpile",
  },
  {
    wallTint: 0xf8f5ee, // Белый известковый фасад
    roofTint: 0x9e4229, // Тёмная терракота
    ridgeColor: 0x6b2816,
    timberColor: 0x52341e,
    shutterColor: 0x3b5978, // Сине-серая краска (вайда)
    mirrorX: false,
    yardProp: "haystack",
  },
);

/* ============================================================================
 * ЭПОХА I (XI–XIII вв.): ПРИЗЕМИСТАЯ СРЕДНЕВЕКОВАЯ ИЗБА «ПО-ЧЁРНОМУ»
 * ============================================================================ */

function addMedievalPeasantWindow(
  parent,
  x,
  y,
  z,
  { frameColor, sillColor, rotY = 0 },
) {
  const win = new THREE.Group();
  win.position.set(x, y, z);
  win.rotation.y = rotY;

  const w = 0.056;
  const h = 0.062;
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

  parent.add(win);
}

function buildMedievalThatchedRoof(
  w,
  h,
  d,
  wallW,
  wallD,
  thatchTint,
  gableTint,
  gableSurface,
  ridgeColor,
  poleColor,
  x,
  y,
  z,
) {
  const roof = new THREE.Group();
  roof.position.set(x, y, z);

  const gableH = h * (wallW / w);
  roof.add(pitchedRoof(wallW, gableH, wallD, gableTint, 0, 0, 0, gableSurface));

  roof.add(pitchedRoof(w, h, d, thatchTint, 0, 0.006, 0, "thatch"));

  const slopeAngle = Math.atan2(h, w / 2);
  const slopeLen = Math.hypot(w / 2, h);
  for (const endZ of Array.of(-d / 2 + 0.008, d / 2 - 0.008)) {
    for (const side of Array.of(-1, 1)) {
      const barge = box(
        slopeLen,
        0.016,
        0.014,
        poleColor,
        side * (w / 4),
        h / 2 + 0.003,
        endZ,
      );
      barge.rotation.z = -side * slopeAngle;
      roof.add(barge);
    }
  }

  const ridgeCap = cyl(0.019, 0.022, d + 0.018, 8, ridgeColor, 0, h + 0.006, 0);
  ridgeCap.rotation.x = Math.PI / 2;
  roof.add(ridgeCap);

  for (const dz of Array.of(-d * 0.32, 0, d * 0.32)) {
    for (const side of Array.of(-1, 1)) {
      const saddle = cyl(
        0.005,
        0.006,
        0.085,
        5,
        poleColor,
        side * 0.024,
        h + 0.002,
        dz,
      );
      saddle.rotation.z = side * 0.72;
      roof.add(saddle);
    }
  }

  return roof;
}

function buildWovenWattleFence(posts, segments, stakeColor, wattleTint) {
  const g = new THREE.Group();

  for (const [px, pz] of posts) {
    g.add(cyl(0.011, 0.014, 0.115, 6, stakeColor, px, 0.078, pz));
  }

  for (const [w, d, x, z] of segments) {
    g.add(
      box(w || 0.014, 0.072, d || 0.014, wattleTint, x, 0.068, z, 0, "wood"),
    );
    g.add(box(w || 0.018, 0.012, d || 0.018, stakeColor, x, 0.106, z));
  }

  return g;
}

function buildMedievalPeasantHouse(seed = 0) {
  const variant = MEDIEVAL_VARIANTS[seed % MEDIEVAL_VARIANTS.length];
  const dir = variant.mirrorX ? -1 : 1;

  const root = new THREE.Group();
  const darkWood = 0x3d3126;
  const agedWood = 0x5c4a38;
  const weatheredTimber = 0x735e48;
  const boardTint = 0x9c8770;
  const stoneTint = 0xb8b2a6;
  const darkStone = 0x78736a;
  const grassGreen = 0x89ab6c;
  const mudPathTint = 0x6e5c49;
  const soilTint = 0x59422c;
  const iron = 0x262626;

  root.add(box(0.88, 0.022, 0.88, grassGreen, 0, 0.011, 0, 0, "soil"));

  const hx = -0.07 * dir;
  const hz = -0.11;
  const hw = 0.5;
  const hd = 0.4;
  const frontZ = hz + hd / 2;
  const doorX = hx - 0.11 * dir;

  root.add(
    box(hw + 0.09, 0.006, hd + 0.09, mudPathTint, hx, 0.024, hz, 0, "soil"),
  );
  root.add(
    box(0.13, 0.006, 0.31, mudPathTint, doorX, 0.025, frontZ + 0.16, 0, "soil"),
  );

  const plinthH = variant.style === "stone_base" ? 0.075 : 0.052;
  root.add(
    box(
      hw + 0.022,
      plinthH,
      hd + 0.022,
      stoneTint,
      hx,
      0.022 + plinthH / 2,
      hz,
      0,
      "stone",
    ),
  );
  for (const dx of Array.of(-hw / 2 - 0.005, hw / 2 + 0.005)) {
    for (const dz of Array.of(-hd / 2 - 0.005, hd / 2 + 0.005)) {
      root.add(
        box(
          0.036,
          plinthH + 0.004,
          0.036,
          darkStone,
          hx + dx,
          0.022 + plinthH / 2,
          hz + dz,
        ),
      );
    }
  }

  const wallBaseY = 0.022 + plinthH;
  const wallH = 0.215;
  const wallCenterY = wallBaseY + wallH / 2;
  const isLogHouse = variant.style === "log";

  if (isLogHouse) {
    root.add(box(hw - 0.008, wallH, hd - 0.008, 0x3b3026, hx, wallCenterY, hz));

    const logRows = 4;
    const stepY = wallH / logRows;
    for (let i = 0; i < logRows; i++) {
      const ly = wallBaseY + stepY * (i + 0.5);
      const col = i % 2 === 0 ? agedWood : weatheredTimber;

      for (const dz of Array.of(-hd / 2, hd / 2)) {
        const logX = cyl(0.024, 0.024, hw + 0.056, 10, col, hx, ly, hz + dz);
        logX.rotation.z = Math.PI / 2;
        root.add(logX);
      }
      for (const dx of Array.of(-hw / 2, hw / 2)) {
        const logZ = cyl(0.024, 0.024, hd + 0.056, 10, col, hx + dx, ly, hz);
        logZ.rotation.x = Math.PI / 2;
        root.add(logZ);
      }
    }
  } else {
    root.add(
      box(hw, wallH, hd, variant.wallTint, hx, wallCenterY, hz, 0, "plaster"),
    );
    root.add(
      box(
        hw + 0.022,
        0.02,
        hd + 0.022,
        variant.timberColor,
        hx,
        wallBaseY + wallH - 0.006,
        hz,
      ),
    );
  }

  const roofBaseY = wallBaseY + wallH;

  const gableTint = isLogHouse ? boardTint : variant.wallTint;
  const gableSurface = isLogHouse ? "wood" : "plaster";

  root.add(
    buildMedievalThatchedRoof(
      hw + 0.13,
      0.34,
      hd + 0.11,
      hw - 0.006,
      hd - 0.006,
      variant.thatchTint,
      gableTint,
      gableSurface,
      variant.ridgeColor,
      darkWood,
      hx,
      roofBaseY,
      hz,
    ),
  );

  const ventX = hx;
  const ventY = roofBaseY + 0.16;
  const ventZ = frontZ + 0.004;
  root.add(box(0.056, 0.046, 0.016, darkWood, ventX, ventY, ventZ));
  root.add(box(0.038, 0.03, 0.014, 0x171717, ventX, ventY, ventZ + 0.004));

  const wallFrontSurfaceZ = isLogHouse ? frontZ + 0.025 : frontZ;
  const doorH = 0.165;
  const doorY = wallBaseY + doorH / 2;

  root.add(
    box(
      0.114,
      doorH + 0.014,
      0.028,
      darkWood,
      doorX,
      doorY,
      wallFrontSurfaceZ + 0.008,
    ),
  );
  root.add(
    box(
      0.088,
      doorH - 0.004,
      0.014,
      boardTint,
      doorX,
      doorY,
      wallFrontSurfaceZ + 0.018,
      0,
      "wood",
    ),
  );
  for (const hy of Array.of(doorY - 0.04, doorY + 0.04)) {
    root.add(
      box(
        0.072,
        0.009,
        0.01,
        iron,
        doorX - 0.004 * dir,
        hy,
        wallFrontSurfaceZ + 0.023,
      ),
    );
  }
  root.add(
    box(
      0.145,
      0.026,
      0.075,
      stoneTint,
      doorX,
      0.035,
      wallFrontSurfaceZ + 0.038,
      0,
      "stone",
    ),
  );

  const winX = hx + 0.115 * dir;
  addMedievalPeasantWindow(root, winX, wallBaseY + 0.12, wallFrontSurfaceZ, {
    frameColor: darkWood,
    sillColor: agedWood,
    rotY: 0,
  });

  const outerWallSurfaceX = hx - (hw / 2 + (isLogHouse ? 0.025 : 0)) * dir;
  addMedievalPeasantWindow(root, outerWallSurfaceX, wallBaseY + 0.12, hz, {
    frameColor: darkWood,
    sillColor: agedWood,
    rotY: dir === 1 ? -Math.PI / 2 : Math.PI / 2,
  });

  const shedW = 0.18;
  const shedD = 0.31;
  const shedX = hx + (hw / 2 + shedW / 2) * dir;

  for (const dz of Array.of(-shedD / 2 + 0.018, shedD / 2 - 0.018)) {
    root.add(
      box(
        0.024,
        0.18,
        0.024,
        darkWood,
        shedX + (shedW / 2 - 0.016) * dir,
        0.112,
        hz + dz,
      ),
    );
  }
  const shedRoof = box(
    shedW + 0.04,
    0.028,
    shedD + 0.04,
    variant.thatchTint,
    shedX + 0.012 * dir,
    0.212,
    hz,
    0,
    "thatch",
  );
  shedRoof.rotation.z = -0.26 * dir;
  root.add(shedRoof);
  for (let row = 0; row < 3; row++) {
    for (let col = 0; col < 2; col++) {
      const lx = shedX - 0.02 * dir + col * 0.042 * dir;
      const ly = 0.042 + row * 0.034;
      const log = cyl(0.017, 0.017, 0.23, 7, weatheredTimber, lx, ly, hz);
      log.rotation.x = Math.PI / 2;
      root.add(log);
      const cut = cyl(0.012, 0.012, 0.236, 7, 0xd6c7a9, lx, ly, hz);
      cut.rotation.x = Math.PI / 2;
      root.add(cut);
    }
  }
  const barrelX = hx + (hw / 2 + 0.038) * dir;
  const barrelZ = frontZ - 0.015;
  root.add(cyl(0.033, 0.03, 0.078, 10, agedWood, barrelX, 0.061, barrelZ));
  for (const hy of Array.of(0.042, 0.08)) {
    root.add(cyl(0.035, 0.035, 0.008, 10, darkWood, barrelX, hy, barrelZ));
  }
  root.add(cyl(0.027, 0.027, 0.006, 10, 0x1d4ed8, barrelX, 0.098, barrelZ));
  const gardenX = 0.15 * dir;
  root.add(box(0.32, 0.022, 0.22, soilTint, gardenX, 0.033, 0.25, 0, "soil"));
  for (const gz of Array.of(0.185, 0.25, 0.315)) {
    root.add(box(0.28, 0.014, 0.032, 0x4d6b32, gardenX, 0.05, gz));
  }
  for (const [ox, oz, col, r] of Array.of(
    Array.of(-0.08, 0.185, 0x6b8e4e, 0.02),
    Array.of(0.02, 0.185, 0x5a7a3e, 0.019),
    Array.of(-0.06, 0.25, 0xe7e2d5, 0.016),
    Array.of(0.06, 0.25, 0xdcd5c4, 0.015),
    Array.of(-0.02, 0.315, 0x6b8e4e, 0.02),
  )) {
    root.add(cyl(r * 0.85, r, r * 1.05, 8, col, gardenX + ox, 0.062, oz));
  }
  if (variant.yardProp === "well") {
    const wx = -0.27 * dir;
    const wz = 0.26;
    root.add(box(0.115, 0.072, 0.115, stoneTint, wx, 0.058, wz, 0, "stone"));
    root.add(cyl(0.042, 0.042, 0.008, 10, 0x1e40af, wx, 0.096, wz));
    root.add(pitchedRoof(0.145, 0.06, 0.125, boardTint, wx, 0.166, wz, "wood"));
    for (const sx of Array.of(-0.046, 0.046)) {
      root.add(box(0.014, 0.11, 0.014, darkWood, wx + sx, 0.12, wz));
    }
    const roller = cyl(0.01, 0.01, 0.095, 8, weatheredTimber, wx, 0.138, wz);
    roller.rotation.z = Math.PI / 2;
    root.add(roller);
  } else if (variant.yardProp === "haystack") {
    const sx = -0.28 * dir;
    const sz = 0.26;
    root.add(cyl(0.086, 0.086, 0.014, 10, darkWood, sx, 0.029, sz));
    root.add(cyl(0.074, 0.084, 0.105, 12, variant.thatchTint, sx, 0.086, sz));
    root.add(cone(0.076, 0.082, 12, 0x998763, sx, 0.178, sz));
    root.add(cyl(0.008, 0.01, 0.24, 6, darkWood, sx, 0.145, sz));
  } else {
    const px = -0.28 * dir;
    const pz = 0.27;
    root.add(
      box(0.13, 0.062, 0.095, weatheredTimber, px, 0.053, pz, 0, "wood"),
    );
    root.add(cyl(0.032, 0.038, 0.062, 8, agedWood, px + 0.09 * dir, 0.053, pz));
  }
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
  root.add(
    buildWovenWattleFence(fencePosts, fenceSegments, darkWood, boardTint),
  );
  return root;
}
/* ============================================================================
• ЭПОХА II (РЕНЕССАНС, XV–XVI вв.): «ВЕЛИКАЯ ПЕРЕСТРОЙКА» КРЕСТЬЯНСКОЙ УСАДЬБЫ
• ============================================================================ */
function addRenaissancePeasantWindow(
  parent,
  x,
  y,
  z,
  { frameColor, shutterColor, sillColor, rotY = 0, w = 0.068, h = 0.076 },
) {
  const win = new THREE.Group();
  win.position.set(x, y, z);
  win.rotation.y = rotY;
  win.add(box(w + 0.016, h + 0.016, 0.014, frameColor, 0, 0, 0.005));
  win.add(box(w, h, 0.01, 0xfef08a, 0, 0, 0.009, 0xd97706));
  win.add(box(0.006, h, 0.013, frameColor, 0, 0, 0.011));
  win.add(box(w, 0.006, 0.013, frameColor, 0, 0.005, 0.011));
  win.add(box(w + 0.026, 0.01, 0.022, sillColor, 0, -h / 2 - 0.008, 0.009));
  for (const side of Array.of(-1, 1)) {
    const shutter = new THREE.Group();
    shutter.position.set(side * (w / 2 + 0.009), 0, 0.011);
    shutter.rotation.y = side * -0.24;
    shutter.add(
      box(0.028, h, 0.008, shutterColor, side * 0.014, 0, 0, 0, "wood"),
    );
    shutter.add(box(0.022, 0.005, 0.01, 0x1e293b, side * 0.013, h * 0.28, 0));
    shutter.add(box(0.022, 0.005, 0.01, 0x1e293b, side * 0.013, -h * 0.28, 0));
    win.add(shutter);
  }
  parent.add(win);
}
function buildRenaissanceTiledRoof(
  w,
  h,
  d,
  wallW,
  wallD,
  roofTint,
  gableTint,
  ridgeColor,
  timberColor,
  x,
  y,
  z,
) {
  const roof = new THREE.Group();
  roof.position.set(x, y, z);
  const gableH = h * (wallW / w);
  roof.add(pitchedRoof(wallW, gableH, wallD, gableTint, 0, 0, 0, "plaster"));
  roof.add(pitchedRoof(w, h, d, roofTint, 0, 0.005, 0, "terracotta_tile"));
  const ridgeCap = cyl(0.016, 0.018, d + 0.012, 8, ridgeColor, 0, h + 0.005, 0);
  ridgeCap.rotation.x = Math.PI / 2;
  roof.add(ridgeCap);
  const slopeAngle = Math.atan2(h, w / 2);
  const slopeLen = Math.hypot(w / 2, h);
  for (const endZ of Array.of(-d / 2 + 0.007, d / 2 - 0.007)) {
    for (const side of Array.of(-1, 1)) {
      const barge = box(
        slopeLen,
        0.015,
        0.013,
        timberColor,
        side * (w / 4),
        h / 2 + 0.003,
        endZ,
      );
      barge.rotation.z = -side * slopeAngle;
      roof.add(barge);
    }
  }
  return roof;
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
  // 1. Благоустроенный участок двора с мощёной каменной дорожкой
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
    box(0.14, 0.008, 0.3, 0xb8b2a6, doorX, 0.026, frontZ + 0.15, 0, "stone"),
  );
  // 2. Высокий цоколь из тёсаного камня
  const plinthH = 0.074;
  root.add(
    box(
      hw + 0.024,
      plinthH,
      hd + 0.024,
      stoneTint,
      hx,
      0.022 + plinthH / 2,
      hz,
      0,
      "stone",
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
  // 3. Белёный фахверковый дом XVI века с вертикальными дубовыми стойками (без наклонных палок на фасаде)
  root.add(
    box(hw, wallH, hd, variant.wallTint, hx, wallCenterY, hz, 0, "plaster"),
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
  const roofBaseY = wallBaseY + wallH;
  // 4. Черепичная кровля coppi с жилым чердачным этажом
  root.add(
    buildRenaissanceTiledRoof(
      hw + 0.11,
      0.3,
      hd + 0.1,
      hw - 0.006,
      hd - 0.006,
      variant.roofTint,
      variant.wallTint,
      variant.ridgeColor,
      variant.timberColor,
      hx,
      roofBaseY,
      hz,
    ),
  );
  addRenaissancePeasantWindow(root, hx, roofBaseY + 0.125, frontZ, {
    frameColor: darkWood,
    shutterColor: variant.shutterColor,
    sillColor: oakWood,
    w: 0.054,
    h: 0.06,
  });
  // 5. Массивная кирпично-каменная дымовая труба
  const chimX = hx + 0.14 * dir;
  const chimZ = hz - 0.05;
  root.add(box(0.088, 0.2, 0.088, brickTint, chimX, roofBaseY + 0.24, chimZ));
  root.add(
    box(
      0.11,
      0.02,
      0.11,
      stoneTint,
      chimX,
      roofBaseY + 0.345,
      chimZ,
      0,
      "stone",
    ),
  );
  root.add(box(0.056, 0.01, 0.056, 0x0f172a, chimX, roofBaseY + 0.358, chimZ));
  // 6. Филёнчатая дубовая дверь, каменное крыльцо и черепичный козырёк
  const doorH = 0.185;
  const doorY = wallBaseY + doorH / 2;
  root.add(
    box(0.114, doorH + 0.012, 0.02, darkWood, doorX, doorY, frontZ + 0.008),
  );
  root.add(
    box(
      0.092,
      doorH,
      0.014,
      plankTint,
      doorX,
      doorY,
      frontZ + 0.015,
      0,
      "wood",
    ),
  );
  for (const hy of Array.of(doorY - 0.045, doorY + 0.045)) {
    root.add(
      box(0.076, 0.01, 0.012, iron, doorX - 0.004 * dir, hy, frontZ + 0.02),
    );
  }
  root.add(
    box(
      0.16,
      0.042,
      0.085,
      stoneTint,
      doorX,
      0.043,
      frontZ + 0.046,
      0,
      "stone",
    ),
  );
  root.add(
    box(0.16, 0.022, 0.045, 0xd6d3cb, doorX, 0.033, frontZ + 0.102, 0, "stone"),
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
  // 7. Окна со ставнями на переднем и боковом фасадах
  const winX = hx + 0.12 * dir;
  addRenaissancePeasantWindow(root, winX, wallBaseY + 0.135, frontZ, {
    frameColor: darkWood,
    shutterColor: variant.shutterColor,
    sillColor: oakWood,
  });
  const outerWallX = hx - (hw / 2) * dir;
  addRenaissancePeasantWindow(root, outerWallX, wallBaseY + 0.135, hz, {
    frameColor: darkWood,
    shutterColor: variant.shutterColor,
    sillColor: oakWood,
    rotY: dir === 1 ? -Math.PI / 2 : Math.PI / 2,
  });
  // 8. Отдельный каменный сарай-кладовая под черепичной крышей
  const shedW = 0.18;
  const shedD = 0.32;
  const shedX = hx + (hw / 2 + shedW / 2) * dir;
  root.add(
    box(shedW, 0.19, shedD, variant.wallTint, shedX, 0.117, hz, 0, "plaster"),
  );
  root.add(
    box(0.068, 0.135, 0.016, oakWood, shedX, 0.095, hz + shedD / 2 + 0.004),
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
  // 9. Огород XVI века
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
  // 10. Хозяйственные постройки двора
  if (variant.yardProp === "well") {
    const wx = -0.27 * dir;
    const wz = 0.26;
    root.add(box(0.115, 0.075, 0.115, stoneTint, wx, 0.059, wz, 0, "stone"));
    root.add(cyl(0.042, 0.042, 0.008, 10, 0x0284c7, wx, 0.098, wz));
    root.add(
      pitchedRoof(
        0.15,
        0.062,
        0.13,
        variant.roofTint,
        wx,
        0.168,
        wz,
        "terracotta_tile",
      ),
    );
    for (const sx of Array.of(-0.046, 0.046)) {
      root.add(box(0.014, 0.112, 0.014, darkWood, wx + sx, 0.122, wz));
    }
    const roller = cyl(0.01, 0.01, 0.095, 8, oakWood, wx, 0.14, wz);
    roller.rotation.z = Math.PI / 2;
    root.add(roller);
  } else if (variant.yardProp === "haystack") {
    const sx = -0.28 * dir;
    const sz = 0.26;
    root.add(cyl(0.086, 0.086, 0.014, 10, darkWood, sx, 0.029, sz));
    root.add(cyl(0.074, 0.084, 0.105, 12, 0xc2a668, sx, 0.086, sz));
    root.add(cone(0.076, 0.082, 12, 0xa68c53, sx, 0.178, sz));
    root.add(cyl(0.008, 0.01, 0.24, 6, darkWood, sx, 0.145, sz));
  } else {
    const px = -0.28 * dir;
    const pz = 0.27;
    root.add(box(0.14, 0.07, 0.1, oakWood, px, 0.057, pz, 0, "wood"));
    root.add(
      cyl(0.032, 0.038, 0.065, 8, plankTint, px + 0.09 * dir, 0.054, pz),
    );
  }
  // 11. Ограда усадьбы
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
  root.add(
    buildWovenWattleFence(fencePosts, fenceSegments, darkWood, plankTint),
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
