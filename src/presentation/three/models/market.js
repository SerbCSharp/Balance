import * as THREE from "three";
import {
  box,
  cyl,
  cone,
  pitchedRoof,
  stonePlinth,
  romanArch,
  renaissanceColumn,
  pedimentWindow,
} from "../meshPrimitives.js";

function buildMarketTimberRoof(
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

  const wallSpan = spanX - 0.04;
  const wallLen = lengthZ - 0.04;
  const gableH = height * (wallSpan / spanX);
  roof.add(pitchedRoof(wallSpan, gableH, wallLen, gableTint, 0, 0, 0, "wood"));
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
  for (const endZ of Array.of(-lengthZ / 2 + 0.007, lengthZ / 2 - 0.007)) {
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

function addMedievalFabricStall(
  m,
  { x, z, rotY = 0, mainColor, stripeColor, counterWood, darkWood, buildGoods },
) {
  const stall = new THREE.Group();
  stall.position.set(x, 0, z);
  stall.rotation.y = rotY;

  stall.add(box(0.28, 0.088, 0.17, counterWood, 0, 0.086, 0, 0, "wood"));
  stall.add(box(0.3, 0.014, 0.19, darkWood, 0, 0.136, 0));

  for (const ox of Array.of(-0.125, 0.125)) {
    stall.add(box(0.017, 0.26, 0.017, darkWood, ox, 0.172, -0.072));
    stall.add(box(0.017, 0.2, 0.017, darkWood, ox, 0.142, 0.072));
  }
  stall.add(box(0.27, 0.014, 0.014, darkWood, 0, 0.295, -0.072));
  stall.add(box(0.27, 0.014, 0.014, darkWood, 0, 0.235, 0.072));

  const awning = new THREE.Group();
  awning.position.set(0, 0.272, 0);
  awning.rotation.x = 0.34;

  const stripes = Array.of(-0.105, -0.035, 0.035, 0.105);
  stripes.forEach((sx, idx) => {
    const col = idx % 2 === 0 ? mainColor : stripeColor;
    awning.add(box(0.07, 0.012, 0.21, col, sx, 0, 0, 0, "fabric"));
  });
  stall.add(awning);

  stripes.forEach((sx, idx) => {
    const col = idx % 2 === 0 ? mainColor : stripeColor;
    stall.add(box(0.07, 0.026, 0.01, col, sx, 0.224, 0.098, 0, "fabric"));
  });

  if (buildGoods) buildGoods(stall);
  m.add(stall);
}

function buildMedievalMarket() {
  const m = new THREE.Group();
  const darkWood = 0x3d3126;
  const agedWood = 0x5c4a38;
  const weatheredTimber = 0x7a6248;
  const boardTint = 0xa38b70;
  const roofTint = 0x8c6d4f;
  const stoneTint = 0xb8b2a6;
  const darkStone = 0x78736a;
  const linenNatural = 0xe8dec8;
  const madderRed = 0x9e3628;
  const woadBlue = 0x365578;
  const weldGold = 0xc48b2c;
  const iron = 0x262626;
  const brass = 0xc98a2c;

  // Мощёная рыночная площадь с накрывочной плитой сверху
  m.add(
    stonePlinth(0.92, 0.042, 0.92, darkStone, stoneTint, 0, 0.021, 0, 0.012, 0),
  );

  const hx = -0.2;
  const hz = -0.22;
  // Подиум весовой палаты с бутовой кладкой по бокам и карнизной плитой
  m.add(
    stonePlinth(
      0.46,
      0.032,
      0.36,
      darkStone,
      stoneTint,
      hx,
      0.058,
      hz,
      0.01,
      0.008,
    ),
  );
  // Задняя каменная стенка весовой палаты с накрывочной карнизной плитой
  m.add(
    stonePlinth(
      0.44,
      0.144,
      0.034,
      stoneTint,
      darkStone,
      hx,
      0.146,
      hz - 0.155,
      0.014,
      0.008,
    ),
  );

  for (const dx of Array.of(-0.19, 0, 0.19)) {
    for (const dz of Array.of(-0.15, 0.15)) {
      m.add(box(0.028, 0.265, 0.028, darkWood, hx + dx, 0.205, hz + dz));
    }
  }
  m.add(box(0.44, 0.022, 0.34, darkWood, hx, 0.345, hz));
  m.add(
    box(0.28, 0.082, 0.135, agedWood, hx - 0.02, 0.115, hz + 0.03, 0, "wood"),
  );
  m.add(box(0.3, 0.014, 0.155, darkWood, hx - 0.02, 0.162, hz + 0.03));

  m.add(cyl(0.007, 0.012, 0.095, 6, brass, hx + 0.05, 0.212, hz + 0.04));
  m.add(box(0.08, 0.007, 0.007, brass, hx + 0.05, 0.248, hz + 0.04));
  for (const px of Array.of(-0.032, 0.032)) {
    m.add(cyl(0.016, 0.012, 0.006, 8, brass, hx + 0.05 + px, 0.222, hz + 0.04));
  }

  m.add(
    box(0.11, 0.082, 0.082, boardTint, hx - 0.11, 0.115, hz - 0.09, 0, "wood"),
  );
  m.add(box(0.114, 0.01, 0.086, iron, hx - 0.11, 0.135, hz - 0.09));
  m.add(
    box(
      0.08,
      0.088,
      0.075,
      linenNatural,
      hx + 0.12,
      0.118,
      hz - 0.08,
      0,
      "fabric",
    ),
  );
  m.add(cyl(0.034, 0.034, 0.01, 8, agedWood, hx + 0.12, 0.16, hz - 0.08));

  m.add(
    buildMarketTimberRoof(
      0.5,
      0.22,
      0.4,
      roofTint,
      boardTint,
      darkWood,
      hx,
      0.356,
      hz,
    ),
  );

  const tx = 0.24;
  const tz = -0.23;
  m.add(box(0.28, 0.026, 0.28, agedWood, tx, 0.055, tz, 0, "wood"));
  for (let i = 0; i < 6; i++) {
    const a = (i * Math.PI) / 3;
    m.add(
      box(
        0.018,
        0.245,
        0.018,
        darkWood,
        tx + Math.cos(a) * 0.135,
        0.182,
        tz + Math.sin(a) * 0.135,
      ),
    );
  }
  m.add(cone(0.185, 0.2, 12, woadBlue, tx, 0.408, tz));
  m.add(cyl(0.175, 0.175, 0.024, 12, linenNatural, tx, 0.305, tz));
  m.add(cyl(0.008, 0.01, 0.06, 6, darkWood, tx, 0.535, tz));

  m.add(box(0.21, 0.078, 0.13, agedWood, tx, 0.098, tz + 0.025, 0, "wood"));
  for (const [rx, ry, col] of Array.of(
    Array.of(-0.055, 0.156, madderRed),
    Array.of(0.0, 0.156, woadBlue),
    Array.of(0.055, 0.156, weldGold),
    Array.of(-0.028, 0.19, linenNatural),
    Array.of(0.028, 0.19, 0x5c7344),
  )) {
    const roll = cyl(0.019, 0.019, 0.115, 8, col, tx + rx, ry, tz + 0.025);
    roll.rotation.x = Math.PI / 2;
    m.add(roll);
  }

  // Ступенчатый каменный фонтан-столб с накрывочными плитами
  const fx = 0.03;
  const fz = 0.02;
  m.add(
    stonePlinth(
      0.26,
      0.024,
      0.26,
      darkStone,
      stoneTint,
      fx,
      0.054,
      fz,
      0.008,
      0.005,
    ),
  );
  m.add(
    stonePlinth(
      0.19,
      0.024,
      0.19,
      stoneTint,
      darkStone,
      fx,
      0.078,
      fz,
      0.008,
      0.005,
    ),
  );
  m.add(
    stonePlinth(
      0.12,
      0.032,
      0.12,
      darkStone,
      stoneTint,
      fx,
      0.106,
      fz,
      0.008,
      0.004,
    ),
  );
  m.add(cyl(0.022, 0.03, 0.22, 8, stoneTint, fx, 0.232, fz));
  m.add(box(0.076, 0.022, 0.076, darkStone, fx, 0.348, fz));
  m.add(box(0.022, 0.095, 0.022, stoneTint, fx, 0.405, fz));
  m.add(box(0.078, 0.02, 0.022, stoneTint, fx, 0.415, fz));

  addMedievalFabricStall(m, {
    x: -0.24,
    z: 0.23,
    rotY: 0.24,
    mainColor: madderRed,
    stripeColor: linenNatural,
    counterWood: agedWood,
    darkWood,
    buildGoods: (s) => {
      s.add(box(0.09, 0.014, 0.105, boardTint, -0.08, 0.15, 0.01));
      for (const bz of Array.of(-0.02, 0.026)) {
        s.add(cyl(0.026, 0.03, 0.022, 8, 0xb87a2e, -0.08, 0.168, bz));
      }
      s.add(cyl(0.038, 0.028, 0.04, 8, weatheredTimber, 0.01, 0.164, 0.01));
      s.add(cyl(0.03, 0.03, 0.015, 8, 0x6b8e4e, 0.01, 0.186, 0.01));
      s.add(
        box(0.068, 0.056, 0.068, linenNatural, 0.09, 0.172, 0.01, 0, "fabric"),
      );
    },
  });

  addMedievalFabricStall(m, {
    x: 0.27,
    z: 0.07,
    rotY: -0.28,
    mainColor: weldGold,
    stripeColor: linenNatural,
    counterWood: weatheredTimber,
    darkWood,
    buildGoods: (s) => {
      for (const [kx, col] of Array.of(
        Array.of(-0.075, 0x9c5234),
        Array.of(-0.01, 0x7d422a),
      )) {
        s.add(cyl(0.02, 0.03, 0.054, 8, col, kx, 0.171, 0.01));
        s.add(cyl(0.024, 0.015, 0.018, 8, col, kx, 0.205, 0.01));
      }
      s.add(cyl(0.031, 0.031, 0.068, 8, agedWood, 0.075, 0.178, 0.01));
      s.add(cyl(0.034, 0.034, 0.009, 8, darkWood, 0.075, 0.178, 0.01));
    },
  });

  for (const [bx, bz] of Array.of(
    Array.of(-0.04, 0.33),
    Array.of(0.04, 0.35),
  )) {
    m.add(cyl(0.038, 0.038, 0.11, 10, agedWood, bx, 0.097, bz));
    m.add(cyl(0.041, 0.041, 0.01, 10, darkWood, bx, 0.068, bz));
    m.add(cyl(0.041, 0.041, 0.01, 10, darkWood, bx, 0.126, bz));
  }

  const cartX = 0.24;
  const cartZ = 0.31;
  m.add(
    box(0.19, 0.062, 0.135, weatheredTimber, cartX, 0.114, cartZ, 0, "wood"),
  );
  m.add(box(0.2, 0.014, 0.145, darkWood, cartX, 0.15, cartZ));
  m.add(
    box(0.08, 0.048, 0.09, boardTint, cartX - 0.04, 0.176, cartZ, 0, "wood"),
  );
  m.add(
    box(
      0.072,
      0.068,
      0.072,
      linenNatural,
      cartX + 0.045,
      0.184,
      cartZ,
      0,
      "fabric",
    ),
  );

  const axle = cyl(0.01, 0.01, 0.185, 8, iron, cartX, 0.09, cartZ);
  axle.rotation.x = Math.PI / 2;
  m.add(axle);

  for (const oz of Array.of(cartZ - 0.08, cartZ + 0.08)) {
    const wheel = cyl(0.05, 0.05, 0.016, 12, darkWood, cartX, 0.09, oz);
    wheel.rotation.x = Math.PI / 2;
    m.add(wheel);
    const hub = cyl(0.015, 0.015, 0.022, 8, iron, cartX, 0.09, oz);
    hub.rotation.x = Math.PI / 2;
    m.add(hub);
  }
  for (const sz of Array.of(cartZ - 0.04, cartZ + 0.04)) {
    const shaft = box(0.13, 0.014, 0.014, darkWood, cartX - 0.13, 0.074, sz);
    shaft.rotation.z = 0.24;
    m.add(shaft);
  }

  m.add(box(0.028, 0.38, 0.028, darkWood, 0.39, 0.23, 0.39));
  m.add(box(0.08, 0.016, 0.016, iron, 0.36, 0.41, 0.39));
  m.add(box(0.044, 0.054, 0.044, 0xe8b86b, 0.32, 0.37, 0.39, 0x9a5414));

  return m;
}

function buildRenaissanceMarket() {
  const m = new THREE.Group();
  const stoneTint = 0xc8c2b8;
  const darkStone = 0x7a756c;
  const travertine = 0xe2ddd4;
  const marbleWhite = 0xf8fafc;
  const stuccoTint = 0xf4ebd9;
  const roofTint = 0xc85232;
  const ridgeColor = 0x8a331c;
  const darkWood = 0x3b2414;
  const oakWood = 0x6b4226;
  const linenCream = 0xf5efe2;
  const crimsonCloth = 0xb91c1c;
  const cobaltCloth = 0x1d4ed8;
  const goldOchre = 0xd97706;
  const goldHand = 0xfbbf24;
  const brass = 0xd97706;
  const iron = 0x1e293b;

  m.add(box(0.92, 0.03, 0.92, darkStone, 0, 0.015, 0, 0, "stone"));
  m.add(box(0.84, 0.012, 0.84, stoneTint, 0, 0.036, 0, 0, "stone"));
  const lx = -0.04;
  const lz = -0.22;
  const lw = 0.72;
  const ld = 0.32;
  m.add(box(lw + 0.04, 0.046, ld + 0.04, darkStone, lx, 0.065, lz, 0, "stone"));
  m.add(
    box(
      lw - 0.02,
      0.232,
      0.038,
      stuccoTint,
      lx,
      0.204,
      lz - 0.135,
      0,
      "plaster",
    ),
  );
  for (const sx of Array.of(lx - 0.325, lx + 0.325)) {
    m.add(box(0.068, 0.232, ld, stoneTint, sx, 0.204, lz, 0, "stone"));
  }
  const colXs = Array.of(lx - 0.28, lx - 0.093, lx + 0.093, lx + 0.28);
  for (let i = 1; i < colXs.length - 1; i++) {
    m.add(
      renaissanceColumn(
        0.017,
        0.15,
        marbleWhite,
        colXs[i],
        0.088,
        lz + 0.135,
        travertine,
      ),
    );
  }
  for (let i = 0; i < colXs.length - 1; i++) {
    const midX = (colXs[i] + colXs[i + 1]) / 2;
    m.add(
      romanArch(
        0.071,
        0.022,
        0.034,
        stuccoTint,
        midX,
        0.238,
        lz + 0.135,
        marbleWhite,
      ),
    );
  }
  m.add(
    box(0.22, 0.076, 0.11, oakWood, lx - 0.12, 0.126, lz - 0.02, 0, "wood"),
  );
  m.add(cyl(0.007, 0.011, 0.088, 6, brass, lx - 0.12, 0.208, lz - 0.02));
  m.add(box(0.075, 0.007, 0.007, brass, lx - 0.12, 0.242, lz - 0.02));
  m.add(box(0.11, 0.165, 0.022, oakWood, lx + 0.14, 0.17, lz - 0.112));
  m.add(box(lw + 0.05, 0.026, ld + 0.05, travertine, lx, 0.333, lz));
  m.add(box(lw, 0.2, ld, stuccoTint, lx, 0.446, lz, 0, "plaster"));
  for (const px of Array.of(lx - 0.345, lx, lx + 0.345)) {
    m.add(box(0.026, 0.2, 0.024, travertine, px, 0.446, lz + 0.158));
  }
  for (const wx of Array.of(lx - 0.175, lx + 0.175)) {
    m.add(pedimentWindow(0.064, 0.082, wx, 0.446, lz + 0.164));
  }
  m.add(box(lw + 0.05, 0.026, ld + 0.05, travertine, lx, 0.559, lz));
  const roof = new THREE.Group();
  roof.position.set(lx, 0.572, lz);
  const mainRoof = pitchedRoof(
    ld + 0.08,
    0.18,
    lw + 0.08,
    roofTint,
    0,
    0,
    0,
    "terracotta_tile",
  );
  mainRoof.rotation.y = Math.PI / 2;
  roof.add(mainRoof);
  const ridgeCap = cyl(0.016, 0.018, lw + 0.09, 8, ridgeColor, 0, 0.18, 0);
  ridgeCap.rotation.z = Math.PI / 2;
  roof.add(ridgeCap);
  m.add(roof);
  const gableZ = lz + 0.162;
  const gableCenterY = 0.642;
  m.add(
    box(0.18, 0.14, 0.044, stuccoTint, lx, gableCenterY, gableZ, 0, "plaster"),
  );
  m.add(pitchedRoof(0.21, 0.075, 0.052, travertine, lx, 0.712, gableZ));
  const clockRim = cyl(
    0.042,
    0.042,
    0.014,
    16,
    brass,
    lx,
    gableCenterY,
    gableZ + 0.022,
  );
  clockRim.rotation.x = Math.PI / 2;
  m.add(clockRim);
  const clockFace = cyl(
    0.034,
    0.034,
    0.018,
    16,
    0x1e3a8a,
    lx,
    gableCenterY,
    gableZ + 0.024,
  );
  clockFace.rotation.x = Math.PI / 2;
  m.add(clockFace);
  const handPivot = new THREE.Group();
  handPivot.position.set(lx, gableCenterY, gableZ + 0.035);
  handPivot.rotation.z = -0.78;
  handPivot.add(box(0.006, 0.026, 0.005, goldHand, 0, 0.01, 0, 0xb45309));
  const boss = cyl(0.006, 0.006, 0.007, 8, goldHand, 0, 0, 0);
  boss.rotation.x = Math.PI / 2;
  handPivot.add(boss);
  m.add(handPivot);
  const fx = 0.02;
  const fz = 0.08;
  m.add(cyl(0.135, 0.145, 0.024, 8, darkStone, fx, 0.054, fz));
  m.add(cyl(0.11, 0.12, 0.072, 8, stoneTint, fx, 0.102, fz));
  m.add(cyl(0.095, 0.095, 0.01, 8, 0x0ea5e9, fx, 0.138, fz, 0x0284c7));
  m.add(cyl(0.02, 0.028, 0.12, 8, travertine, fx, 0.195, fz));
  m.add(cyl(0.062, 0.032, 0.028, 10, marbleWhite, fx, 0.258, fz));
  m.add(cyl(0.052, 0.052, 0.008, 10, 0x38bdf8, fx, 0.273, fz, 0x0284c7));
  m.add(cone(0.018, 0.05, 8, brass, fx, 0.302, fz));
  addMedievalFabricStall(m, {
    x: -0.25,
    z: 0.24,
    rotY: 0,
    mainColor: crimsonCloth,
    stripeColor: linenCream,
    counterWood: oakWood,
    darkWood,
    buildGoods: (s) => {
      s.add(box(0.095, 0.014, 0.11, 0xb08458, -0.08, 0.15, 0.01));
      for (const bz of Array.of(-0.02, 0.026)) {
        s.add(cyl(0.026, 0.03, 0.022, 8, 0xd97706, -0.08, 0.168, bz));
      }
      for (const [rx, col] of Array.of(
        Array.of(0.02, cobaltCloth),
        Array.of(0.085, goldOchre),
      )) {
        const roll = cyl(0.022, 0.022, 0.11, 10, col, rx, 0.165, 0.01);
        roll.rotation.x = Math.PI / 2;
        s.add(roll);
      }
    },
  });
  addMedievalFabricStall(m, {
    x: 0.25,
    z: 0.24,
    rotY: 0,
    mainColor: cobaltCloth,
    stripeColor: linenCream,
    counterWood: oakWood,
    darkWood,
    buildGoods: (s) => {
      for (const [kx, col] of Array.of(
        Array.of(-0.075, 0xb45309),
        Array.of(-0.01, 0x9a3412),
      )) {
        s.add(cyl(0.022, 0.032, 0.056, 8, col, kx, 0.172, 0.01));
        s.add(cyl(0.026, 0.016, 0.018, 8, col, kx, 0.206, 0.01));
      }
      s.add(cyl(0.032, 0.032, 0.07, 10, oakWood, 0.075, 0.18, 0.01));
      s.add(cyl(0.035, 0.035, 0.01, 10, iron, 0.075, 0.18, 0.01));
    },
  });
  for (const sx of Array.of(-0.37, 0.37)) {
    m.add(box(0.06, 0.07, 0.06, travertine, sx, 0.075, 0.37));
    m.add(box(0.022, 0.28, 0.022, iron, sx, 0.25, 0.37));
    m.add(box(0.046, 0.056, 0.046, 0xfef08a, sx, 0.41, 0.37, 0xf59e0b));
  }
  return m;
}
function buildIndustrialMarket() {
  const m = new THREE.Group();
  const brick = 0x991b1b;
  const darkBrick = 0x7f1d1d;
  const stone = 0x64748b;
  const trim = 0xe2e8f0;
  const steel = 0x334155;
  const iron = 0x1e293b;
  const glass = 0xbae6fd;
  m.add(box(0.9, 0.03, 0.9, 0x94a3b8, 0, 0.015, 0));
  m.add(box(0.82, 0.07, 0.68, stone, 0, 0.065, -0.04));
  m.add(box(0.76, 0.38, 0.6, brick, 0, 0.29, -0.04));
  for (const dx of Array.of(-0.36, -0.14, 0.14, 0.36)) {
    m.add(box(0.045, 0.4, 0.63, darkBrick, dx, 0.29, -0.04));
  }
  m.add(box(0.8, 0.03, 0.64, trim, 0, 0.49, -0.04));
  for (const dx of Array.of(-0.25, 0.25)) {
    m.add(box(0.14, 0.22, 0.025, 0xfef08a, dx, 0.27, 0.265, 0xf59e0b));
    m.add(box(0.15, 0.02, 0.03, trim, dx, 0.39, 0.265));
  }
  for (const dz of Array.of(-0.18, 0.1)) {
    m.add(box(0.025, 0.2, 0.14, 0xfef08a, -0.385, 0.28, dz, 0xf59e0b));
    m.add(box(0.025, 0.2, 0.14, 0xfef08a, 0.385, 0.28, dz, 0xf59e0b));
  }
  m.add(box(0.18, 0.26, 0.03, iron, 0, 0.23, 0.265));
  const awning = box(0.24, 0.025, 0.14, 0xdc2626, 0, 0.37, 0.32);
  awning.rotation.x = 0.25;
  m.add(awning);
  m.add(pitchedRoof(0.82, 0.22, 0.66, steel, 0, 0.5, -0.04));
  m.add(box(0.46, 0.07, 0.22, glass, 0, 0.69, -0.08, 0x38bdf8));
  m.add(pitchedRoof(0.5, 0.07, 0.24, iron, 0, 0.725, -0.08));
  m.add(box(0.18, 0.22, 0.18, brick, 0, 0.72, 0.16));
  m.add(box(0.21, 0.025, 0.21, trim, 0, 0.83, 0.16));
  const clock = cyl(0.055, 0.055, 0.02, 12, 0xfef08a, 0, 0.73, 0.252);
  clock.rotation.x = Math.PI / 2;
  m.add(clock);
  const cupola = cone(0.13, 0.18, 4, steel, 0, 0.93, 0.16);
  cupola.rotation.y = Math.PI / 4;
  m.add(cupola);
  m.add(box(0.2, 0.09, 0.12, 0x78350f, -0.25, 0.075, 0.37));
  m.add(box(0.07, 0.04, 0.09, 0xf59e0b, -0.3, 0.14, 0.37));
  m.add(box(0.07, 0.04, 0.09, 0xef4444, -0.2, 0.14, 0.37));
  m.add(cyl(0.015, 0.022, 0.36, 8, iron, 0.34, 0.21, 0.37));
  m.add(box(0.05, 0.065, 0.05, 0xfef08a, 0.34, 0.41, 0.37, 0xf59e0b));
  return m;
}
function buildModernMarket() {
  const m = new THREE.Group();
  const pavement = 0xcbd5e1;
  const concrete = 0x94a3b8;
  const wallWhite = 0xf8fafc;
  const accentTeal = 0x0d9488;
  const steel = 0x334155;
  const iron = 0x1e293b;
  const glass = 0xbae6fd;
  m.add(box(0.9, 0.03, 0.9, pavement, 0, 0.015, 0));
  m.add(box(0.84, 0.05, 0.68, concrete, 0, 0.055, -0.04));
  m.add(box(0.8, 0.44, 0.62, wallWhite, 0, 0.3, -0.04));
  for (const dx of Array.of(-0.38, -0.14, 0.14, 0.38)) {
    m.add(box(0.035, 0.46, 0.64, concrete, dx, 0.3, -0.04));
  }
  for (const fy of Array.of(0.2, 0.39)) {
    for (const dx of Array.of(-0.26, 0.26)) {
      m.add(box(0.18, 0.13, 0.025, 0xfef08a, dx, fy, 0.275, 0xf59e0b));
    }
  }
  m.add(box(0.22, 0.24, 0.028, glass, 0, 0.2, 0.275, 0x38bdf8));
  m.add(box(0.26, 0.026, 0.16, accentTeal, 0, 0.34, 0.33));
  m.add(box(0.46, 0.075, 0.035, accentTeal, 0, 0.56, 0.26));
  m.add(box(0.84, 0.035, 0.66, steel, 0, 0.535, -0.04));
  m.add(box(0.34, 0.08, 0.24, concrete, 0, 0.59, -0.12));
  for (const dx of Array.of(-0.34, 0.34)) {
    m.add(box(0.12, 0.05, 0.1, concrete, dx, 0.055, 0.37));
    m.add(box(0.09, 0.04, 0.07, 0x16a34a, dx, 0.095, 0.37));
    m.add(cyl(0.014, 0.018, 0.4, 8, iron, dx, 0.23, 0.37));
    m.add(box(0.06, 0.02, 0.03, 0xfef08a, dx, 0.43, 0.37, 0xf59e0b));
  }
  return m;
}
export function buildMarket(g) {
  const medieval = buildMedievalMarket();
  const renaissance = buildRenaissanceMarket();
  const industrial = buildIndustrialMarket();
  const modern = buildModernMarket();
  renaissance.visible = false;
  industrial.visible = false;
  modern.visible = false;
  g.add(medieval, renaissance, industrial, modern);
  g.userData.eraModels = {
    medieval,
    renaissance,
    industrial,
    modern,
  };
  return 0.78;
}
