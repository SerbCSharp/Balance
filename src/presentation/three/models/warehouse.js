import * as THREE from "three";
import {
  box,
  cyl,
  cone,
  pitchedRoof,
  windowBox,
  stonePlinth,
} from "../meshPrimitives.js";

function addBarnVentSlit(parent, w, h, x, y, z, frameColor, rotY = 0) {
  const vent = new THREE.Group();
  vent.position.set(x, y, z);
  vent.rotation.y = rotY;

  vent.add(box(w + 0.016, h + 0.016, 0.014, frameColor, 0, 0, 0.007));
  vent.add(box(w, h, 0.012, 0x1e293b, 0, 0, 0.012));

  parent.add(vent);
}

function buildBarnThatchedRoof(
  spanX,
  height,
  lengthZ,
  wallW,
  wallD,
  thatchTint,
  gableTint,
  ridgeColor,
  poleColor,
  x,
  y,
  z,
) {
  const roof = new THREE.Group();
  roof.position.set(x, y, z);

  const gableH = height * (wallW / spanX);
  roof.add(pitchedRoof(wallW, gableH, wallD, gableTint, 0, 0, 0, "wood"));
  roof.add(
    pitchedRoof(spanX, height, lengthZ, thatchTint, 0, 0.006, 0, "thatch"),
  );

  const slopeAngle = Math.atan2(height, spanX / 2);
  const slopeLen = Math.hypot(spanX / 2, height);
  for (const endZ of Array.of(-lengthZ / 2 + 0.008, lengthZ / 2 - 0.008)) {
    for (const side of Array.of(-1, 1)) {
      const barge = box(
        slopeLen,
        0.017,
        0.015,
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
    0.02,
    0.022,
    lengthZ + 0.018,
    8,
    ridgeColor,
    0,
    height + 0.006,
    0,
  );
  ridgeCap.rotation.x = Math.PI / 2;
  roof.add(ridgeCap);

  for (const dz of Array.of(
    -lengthZ * 0.34,
    -lengthZ * 0.11,
    lengthZ * 0.11,
    lengthZ * 0.34,
  )) {
    for (const side of Array.of(-1, 1)) {
      const saddle = cyl(
        0.005,
        0.006,
        0.09,
        5,
        poleColor,
        side * 0.025,
        height + 0.002,
        dz,
      );
      saddle.rotation.z = side * 0.72;
      roof.add(saddle);
    }
  }

  return roof;
}

function buildMedievalWarehouse() {
  const m = new THREE.Group();
  const darkOak = 0x3d3126;
  const weatheredOak = 0x5c4a38;
  const warmTimber = 0x7a6248;
  const boardTint = 0x9c8770;
  const thatchTint = 0xa69470;
  const ridgeColor = 0x544434;
  const stoneTint = 0xb8b2a6;
  const stoneDark = 0x78736a;
  const meadowGreen = 0x89ab6c;
  const mudYard = 0x6e5c49;
  const linenSack = 0xe8dec8;
  const iron = 0x262626;

  // 1. Лугово-земляной двор амбара (верх y = 0.036)
  m.add(box(0.92, 0.026, 0.92, meadowGreen, 0, 0.013, 0, 0, "soil"));
  m.add(box(0.84, 0.01, 0.84, mudYard, 0, 0.031, 0, 0, "soil"));

  const bx = -0.11;
  const bz = -0.05;
  const bw = 0.56;
  const bd = 0.64;
  const frontZ = bz + bd / 2;

  // 2. Высокий подклет из дикого камня с накрывочной карнизной плитой (y = 0.036..0.212)
  m.add(
    stonePlinth(
      bw + 0.02,
      0.176,
      bd + 0.02,
      stoneTint,
      stoneDark,
      bx,
      0.124,
      bz,
      0.022,
      0.012,
    ),
  );
  for (const dx of Array.of(bx - bw / 2, bx + bw / 2)) {
    for (const dz of Array.of(bz - bd / 2, bz + bd / 2)) {
      m.add(box(0.048, 0.156, 0.054, stoneDark, dx, 0.114, dz, 0, "stone"));
    }
  }

  // 3. Основной деревянный амбар из единого светлого тёса boardTint (y = 0.212..0.52)
  m.add(box(bw, 0.308, bd, boardTint, bx, 0.366, bz, 0, "wood"));

  for (const dx of Array.of(bx - bw / 2 + 0.008, bx, bx + bw / 2 - 0.008)) {
    for (const dz of Array.of(bz - bd / 2 + 0.008, bz + bd / 2 - 0.008)) {
      m.add(box(0.034, 0.31, 0.034, darkOak, dx, 0.367, dz));
    }
  }
  m.add(box(bw + 0.026, 0.024, bd + 0.026, darkOak, bx, 0.528, bz));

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

  // 4. Высокая крутая камышово-соломенная крыша (y = 0.54)
  m.add(
    buildBarnThatchedRoof(
      bw + 0.13,
      0.34,
      bd + 0.11,
      bw - 0.006,
      bd - 0.006,
      thatchTint,
      boardTint,
      ridgeColor,
      darkOak,
      bx,
      0.54,
      bz,
    ),
  );

  m.add(box(0.13, 0.135, 0.018, darkOak, bx, 0.675, frontZ + 0.004));
  m.add(
    box(0.104, 0.11, 0.014, boardTint, bx, 0.675, frontZ + 0.01, 0, "wood"),
  );
  m.add(box(0.012, 0.112, 0.012, darkOak, bx, 0.675, frontZ + 0.016));

  // 5. Массивные двустворчатые амбарные ворота и каменный помост-въезд с плитой
  m.add(box(0.25, 0.27, 0.016, darkOak, bx, 0.255, frontZ + 0.024));
  m.add(
    box(0.22, 0.248, 0.014, boardTint, bx, 0.255, frontZ + 0.03, 0, "wood"),
  );
  m.add(box(0.016, 0.25, 0.014, darkOak, bx, 0.255, frontZ + 0.034));
  for (const hy of Array.of(0.19, 0.32)) {
    m.add(box(0.205, 0.013, 0.014, iron, bx, hy, frontZ + 0.036));
  }

  m.add(
    pitchedRoof(
      0.31,
      0.075,
      0.13,
      thatchTint,
      bx,
      0.4,
      frontZ + 0.065,
      "thatch",
    ),
  );
  const ramp = stonePlinth(
    0.36,
    0.05,
    0.14,
    stoneTint,
    stoneDark,
    bx - 0.04,
    0.06,
    frontZ + 0.08,
    0.012,
    0.006,
  );
  ramp.rotation.x = 0.22;
  m.add(ramp);

  // 6. Пристроенный односкатный навес справа с каменным основанием под плитой
  const shedX = 0.295;
  const shedW = 0.23;
  const shedD = 0.54;
  m.add(
    stonePlinth(
      shedW,
      0.055,
      shedD,
      stoneTint,
      stoneDark,
      shedX,
      0.068,
      bz,
      0.014,
      0.008,
    ),
  );
  for (const dz of Array.of(bz - 0.23, bz, bz + 0.23)) {
    m.add(
      box(0.026, 0.25, 0.026, darkOak, shedX + shedW / 2 - 0.022, 0.215, dz),
    );
  }
  const galleryRoof = box(
    shedW + 0.05,
    0.026,
    shedD + 0.06,
    thatchTint,
    shedX + 0.008,
    0.37,
    bz,
    0,
    "thatch",
  );
  galleryRoof.rotation.z = -0.26;
  m.add(galleryRoof);

  m.add(box(0.15, 0.08, 0.2, boardTint, shedX, 0.135, bz - 0.12, 0, "wood"));
  m.add(box(0.156, 0.014, 0.206, darkOak, shedX, 0.17, bz - 0.12));
  m.add(box(0.13, 0.09, 0.14, linenSack, shedX, 0.14, bz + 0.11, 0, "fabric"));

  // 7. Дубовые бочки, мешки зерна и окованный ларь на дворе
  for (const [bxPos, byBase, bzPos, col] of Array.of(
    Array.of(-0.375, 0.036, 0.37, weatheredOak),
    Array.of(-0.285, 0.086, 0.345, warmTimber),
  )) {
    m.add(cyl(0.04, 0.04, 0.13, 10, col, bxPos, byBase + 0.065, bzPos));
    m.add(cyl(0.043, 0.043, 0.012, 10, iron, bxPos, byBase + 0.032, bzPos));
    m.add(cyl(0.043, 0.043, 0.012, 10, iron, bxPos, byBase + 0.098, bzPos));
  }

  m.add(cyl(0.042, 0.05, 0.115, 8, linenSack, 0.16, 0.094, 0.37));
  m.add(cyl(0.045, 0.045, 0.012, 8, weatheredOak, 0.16, 0.126, 0.37));

  m.add(box(0.13, 0.105, 0.13, boardTint, 0.3, 0.088, 0.36, 0, "wood"));
  m.add(box(0.138, 0.016, 0.138, darkOak, 0.3, 0.136, 0.36));
  m.add(box(0.138, 0.016, 0.138, darkOak, 0.3, 0.044, 0.36));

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
  const ind = buildIndustrialWarehouse();
  const mod = buildModernWarehouse();
  const fut = buildFuturisticWarehouse();
  ind.group.visible = false;
  mod.group.visible = false;
  fut.group.visible = false;
  const rotor = new THREE.Group();
  rotor.position.set(0, 0, 0);
  rotor.userData.subRotors = Array.of(ind.rotor, mod.rotor, fut.rotor);
  g.add(rotor);
  g.userData.rotor = rotor;
  g.userData.rotorAxis = "y";
  g.add(med.group, ind.group, mod.group, fut.group);
  g.userData.eraModels = {
    medieval: med.group,
    industrial: ind.group,
    modern: mod.group,
    futuristic: fut.group,
  };
  return 1.18;
}
