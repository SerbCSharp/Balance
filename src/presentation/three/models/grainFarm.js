import * as THREE from "three";
import { box, cyl, cone, pitchedRoof, fenceBox } from "../meshPrimitives.js";

const FENCE_POSTS = Array.of(
  Array.of(-0.41, -0.41),
  Array.of(0.0, -0.41),
  Array.of(0.41, -0.41),
  Array.of(-0.41, 0.0),
  Array.of(-0.41, 0.41),
  Array.of(0.41, 0.0),
  Array.of(0.41, 0.41),
);
const FENCE_RAILS = Array.of(
  Array.of(0.84, 0, 0, -0.41),
  Array.of(0, 0.84, -0.41, 0),
  Array.of(0, 0.84, 0.41, 0),
);

/** Сноп сжатого зерна, перевязанный соломенным жгутом */
function buildGrainSheaf(parent, x, y, z, strawColor, bandColor) {
  const sheaf = new THREE.Group();
  sheaf.position.set(x, y, z);

  sheaf.add(cyl(0.013, 0.022, 0.064, 8, strawColor, 0, 0.032, 0));
  sheaf.add(cone(0.021, 0.042, 8, 0xd9b86c, 0, 0.082, 0));
  sheaf.add(cyl(0.015, 0.015, 0.008, 8, bandColor, 0, 0.054, 0));

  parent.add(sheaf);
}

/** Пирамидальный суслон (бабка) из 4 снопов для просушки зерна в поле */
function buildGrainShock(parent, x, y, z, strawColor, bandColor) {
  const shock = new THREE.Group();
  shock.position.set(x, y, z);

  for (const [dx, dz, tiltX, tiltZ] of Array.of(
    Array.of(-0.017, -0.017, 0.16, -0.16),
    Array.of(0.017, -0.017, 0.16, 0.16),
    Array.of(-0.017, 0.017, -0.16, -0.16),
    Array.of(0.017, 0.017, -0.16, 0.16),
  )) {
    const sheaf = new THREE.Group();
    sheaf.position.set(dx, 0, dz);
    sheaf.rotation.set(tiltX, 0, tiltZ);
    sheaf.add(cyl(0.012, 0.02, 0.064, 8, strawColor, 0, 0.032, 0));
    sheaf.add(cone(0.019, 0.04, 8, 0xd9b86c, 0, 0.08, 0));
    sheaf.add(cyl(0.014, 0.014, 0.008, 8, bandColor, 0, 0.053, 0));
    shock.add(sheaf);
  }

  parent.add(shock);
}

/** Плетёная изгородь из ивовых прутьев по краю пашни */
function buildFieldWattleFence(
  parent,
  posts,
  segments,
  stakeColor,
  wattleTint,
) {
  const g = new THREE.Group();

  for (const [px, pz] of posts) {
    g.add(cyl(0.01, 0.013, 0.105, 6, stakeColor, px, 0.072, pz));
  }

  for (const [w, d, x, z] of segments) {
    g.add(
      box(w || 0.013, 0.064, d || 0.013, wattleTint, x, 0.062, z, 0, "wood"),
    );
    g.add(box(w || 0.017, 0.01, d || 0.017, stakeColor, x, 0.096, z));
  }

  parent.add(g);
}

/** Ряд густых спелых колосьев на вспаханной полосе */
function buildWheatRow(
  parent,
  rx,
  baseY,
  startZ,
  endZ,
  stepZ,
  stemColor,
  earWarm,
  earBright,
  seedOffset = 0,
) {
  let rowIdx = 0;
  for (let kz = startZ; kz <= endZ; kz += stepZ) {
    rowIdx++;
    for (const [ox, hScale, tiltZ, tiltX] of Array.of(
      Array.of(-0.022, 0.94, 0.07, 0.04),
      Array.of(0.0, 1.06, -0.04, -0.05),
      Array.of(0.022, 0.92, -0.08, 0.05),
    )) {
      const jitterZ = (((rowIdx * 17 + seedOffset * 7) % 5) - 2) * 0.004;
      const stalkH = 0.072 * hScale;
      const col = (rowIdx + seedOffset) % 2 === 0 ? earBright : earWarm;

      const stalk = cyl(
        0.013,
        0.009,
        stalkH,
        5,
        stemColor,
        rx + ox,
        baseY + stalkH * 0.5,
        kz + jitterZ,
      );
      stalk.rotation.set(tiltX, 0, tiltZ);
      parent.add(stalk);

      const ear = cone(
        0.014,
        0.034,
        5,
        col,
        rx + ox - tiltZ * 0.04,
        baseY + stalkH + 0.012,
        kz + jitterZ + tiltX * 0.04,
      );
      ear.rotation.set(tiltX * 1.4, 0, tiltZ * 1.4);
      parent.add(ear);
    }
  }
}

/* ============================================================================
 * ЭПОХА I (СРЕДНЕВЕКОВЬЕ, XI–XIII вв.): ПОЛОСНОЕ ПОЛЕ (RIDGE & FURROW)
 * ============================================================================ */

function buildMedievalGrainFarm() {
  const m = new THREE.Group();

  const meadowGreen = 0x89ab6c;
  const soilDark = 0x63482d;
  const soilRidge = 0x7d5c3b;
  const stemBase = 0x8f7a32;
  const wheatWarm = 0xc98a24;
  const wheatBright = 0xdfa032;
  const stubbleStraw = 0xb88b3a;
  const strawBand = 0x5c4221;
  const darkWood = 0x3d3126;
  const agedWood = 0x6b533b;
  const boardTint = 0x9c8770;
  const stoneTint = 0xb8b2a6;
  const clayPot = 0x9c5234;

  m.add(box(0.92, 0.022, 0.92, meadowGreen, 0, 0.011, 0, 0, "soil"));
  m.add(box(0.8, 0.016, 0.7, soilDark, 0, 0.028, -0.03, 0, "soil"));

  const ridgeXs = Array.of(-0.33, -0.22, -0.11, 0, 0.11, 0.22, 0.33);
  ridgeXs.forEach((rx, idx) => {
    const isHarvestedStrip = idx >= 4;
    const stripLen = idx === 6 ? 0.54 : 0.64;
    const stripZ = idx === 6 ? -0.08 : -0.03;

    m.add(box(0.084, 0.012, stripLen, soilRidge, rx, 0.038, stripZ, 0, "soil"));

    if (!isHarvestedStrip) {
      buildWheatRow(
        m,
        rx,
        0.044,
        stripZ - stripLen / 2 + 0.025,
        stripZ + stripLen / 2 - 0.025,
        0.036,
        stemBase,
        wheatWarm,
        wheatBright,
        idx,
      );
    } else {
      const startZ = stripZ - stripLen / 2 + 0.04;
      const endZ = stripZ + stripLen / 2 - 0.04;
      for (let sz = startZ; sz <= endZ; sz += 0.065) {
        for (const ox of Array.of(-0.02, 0.02)) {
          m.add(
            cyl(
              0.008,
              0.011,
              0.018,
              5,
              stubbleStraw,
              rx + ox,
              0.052,
              sz + (ox > 0 ? 0.025 : 0),
            ),
          );
        }
      }
    }
  });

  buildGrainShock(m, 0.11, 0.044, -0.2, wheatWarm, strawBand);
  buildGrainShock(m, 0.22, 0.044, 0.08, wheatBright, strawBand);
  buildGrainSheaf(m, 0.11, 0.044, 0.16, wheatWarm, strawBand);
  buildGrainSheaf(m, 0.22, 0.044, -0.22, wheatBright, strawBand);

  // Деревянная рамочная борона и инвентарь жнецов на передней меже (плуг убран)
  const harrow = new THREE.Group();
  harrow.position.set(-0.31, 0.032, 0.395);
  harrow.rotation.set(0.12, 0.24, 0);
  for (const dz of Array.of(-0.032, 0, 0.032)) {
    harrow.add(box(0.11, 0.01, 0.01, agedWood, 0, 0, dz));
  }
  for (const dx of Array.of(-0.04, 0, 0.04)) {
    harrow.add(box(0.01, 0.01, 0.082, darkWood, dx, 0.004, 0));
  }
  m.add(harrow);

  m.add(cyl(0.035, 0.025, 0.04, 8, boardTint, -0.15, 0.042, 0.395));
  m.add(cyl(0.029, 0.029, 0.008, 8, wheatBright, -0.15, 0.06, 0.395));

  m.add(cyl(0.014, 0.021, 0.042, 8, clayPot, -0.09, 0.043, 0.405));
  m.add(cyl(0.017, 0.011, 0.013, 8, clayPot, -0.09, 0.068, 0.405));

  m.add(box(0.062, 0.095, 0.052, stoneTint, 0.39, 0.065, -0.37, 0, "stone"));
  m.add(box(0.012, 0.042, 0.056, darkWood, 0.39, 0.072, -0.37));
  m.add(box(0.032, 0.012, 0.056, darkWood, 0.39, 0.078, -0.37));

  const fencePosts = Array.of(
    Array.of(-0.42, -0.41),
    Array.of(-0.21, -0.41),
    Array.of(0.0, -0.41),
    Array.of(0.21, -0.41),
    Array.of(-0.42, -0.2),
    Array.of(-0.42, 0.02),
    Array.of(-0.42, 0.24),
  );
  const fenceSegments = Array.of(
    Array.of(0.63, 0, -0.105, -0.41),
    Array.of(0, 0.65, -0.42, -0.085),
  );
  buildFieldWattleFence(m, fencePosts, fenceSegments, darkWood, boardTint);

  return m;
}

/* ============================================================================
 * ЭПОХА II (РЕНЕССАНС, XVI в.): ПЛОДОСМЕН, ОРОШЕНИЕ И ЗЕРНОВАЯ РИГА (ENCLOSURES)
 * ============================================================================ */

function buildIndustrialGrainFarm() {
  const m = new THREE.Group();

  const meadowGreen = 0x89ab6c;
  const yardMud = 0x735d47;
  const soilDark = 0x63482d;
  const soilRidge = 0x7d5c3b;
  const stemBase = 0x8a7d34;
  const wheatWarm = 0xd19328;
  const wheatBright = 0xe8ab38;
  const cloverGreen = 0x5c8a38;
  const cloverLight = 0x72a346;
  const stubbleStraw = 0xb88b3a;
  const strawBand = 0x5c4221;
  const darkWood = 0x3b2414;
  const oakWood = 0x6b4226;
  const plankTint = 0xb08458;
  const plasterTint = 0xf2ead9;
  const stoneTint = 0xbcb6ac;
  const darkStone = 0x7a756c;
  const roofTint = 0xc85232;
  const ridgeColor = 0x8a331c;
  const linenCream = 0xede5d3;
  const waterBlue = 0x0284c7;
  const waterLight = 0x38bdf8;
  const iron = 0x1e293b;

  // 1. Луговое основание участка и утоптанный хозяйственный двор у риги
  m.add(box(0.92, 0.022, 0.92, meadowGreen, 0, 0.011, 0, 0, "soil"));
  m.add(box(0.46, 0.008, 0.34, yardMud, -0.2, 0.024, -0.23, 0, "soil"));

  // 2. Капитальная ренессансная зерновая рига (сдвинута чуть левее: x = -0.23, край крыши на x = 0.01)
  const bx = -0.23;
  const bz = -0.26;
  const bw = 0.4;
  const bd = 0.25;

  m.add(
    box(bw + 0.026, 0.056, bd + 0.026, stoneTint, bx, 0.05, bz, 0, "stone"),
  );

  m.add(box(bw, 0.185, bd, plasterTint, bx, 0.17, bz, 0, "plaster"));
  for (const dx of Array.of(-bw / 2 + 0.004, 0, bw / 2 - 0.004)) {
    for (const dz of Array.of(-bd / 2 + 0.004, bd / 2 - 0.004)) {
      m.add(box(0.022, 0.188, 0.022, darkWood, bx + dx, 0.17, bz + dz));
    }
  }
  m.add(box(bw + 0.02, 0.018, bd + 0.02, darkWood, bx, 0.258, bz));

  const doorX = bx + 0.065;
  const frontZ = bz + bd / 2;
  m.add(
    box(0.135, 0.155, 0.016, oakWood, doorX, 0.155, frontZ + 0.004, 0, "wood"),
  );
  m.add(box(0.007, 0.156, 0.02, darkWood, doorX, 0.155, frontZ + 0.006));
  for (const hy of Array.of(0.115, 0.195)) {
    m.add(box(0.118, 0.009, 0.02, iron, doorX, hy, frontZ + 0.007));
  }
  m.add(
    box(
      0.16,
      0.022,
      0.055,
      darkStone,
      doorX,
      0.033,
      frontZ + 0.028,
      0,
      "stone",
    ),
  );

  const roofBaseY = 0.266;
  const roof = new THREE.Group();
  roof.position.set(bx, roofBaseY, bz);

  roof.add(
    pitchedRoof(bw - 0.006, 0.195, bd - 0.006, plasterTint, 0, 0, 0, "plaster"),
  );
  roof.add(
    pitchedRoof(
      bw + 0.08,
      0.215,
      bd + 0.08,
      roofTint,
      0,
      0.005,
      0,
      "terracotta_tile",
    ),
  );
  const ridgeCap = cyl(0.015, 0.017, bd + 0.09, 8, ridgeColor, 0, 0.22, 0);
  ridgeCap.rotation.x = Math.PI / 2;
  roof.add(ridgeCap);

  const slopeAngle = Math.atan2(0.215, (bw + 0.08) / 2);
  const slopeLen = Math.hypot((bw + 0.08) / 2, 0.215);
  for (const endZ of Array.of(
    -(bd + 0.08) / 2 + 0.007,
    (bd + 0.08) / 2 - 0.007,
  )) {
    for (const side of Array.of(-1, 1)) {
      const barge = box(
        slopeLen,
        0.014,
        0.012,
        darkWood,
        side * ((bw + 0.08) / 4),
        0.215 / 2 + 0.003,
        endZ,
      );
      barge.rotation.z = -side * slopeAngle;
      roof.add(barge);
    }
  }
  m.add(roof);
  for (const [mx, mz, h] of Array.of(
    Array.of(bx - 0.13, frontZ + 0.04, 0.072),
    Array.of(bx - 0.065, frontZ + 0.045, 0.066),
  )) {
    m.add(cyl(0.026, 0.032, h, 8, linenCream, mx, 0.022 + h * 0.5, mz));
    m.add(cyl(0.028, 0.028, 0.008, 8, oakWood, mx, 0.022 + h * 0.74, mz));
  }
  // 3. Каменный колодец-журавль с большим зазором от крыши риги (развёрнут вдоль оси Z на x = 0.065)
  const wx = 0.065;
  const wz = -0.14;
  m.add(cyl(0.052, 0.06, 0.078, 10, stoneTint, wx, 0.061, wz));
  m.add(cyl(0.056, 0.056, 0.013, 10, darkStone, wx, 0.104, wz));
  m.add(cyl(0.04, 0.04, 0.008, 10, waterBlue, wx, 0.11, wz));
  // Стойка журавля позади колодца (z = -0.23, x = 0.065) — далеко от свеса крыши риги!
  const pivotZ = wz - 0.09;
  const pivotY = 0.215;
  m.add(
    cyl(
      0.012,
      0.016,
      pivotY - 0.022,
      6,
      darkWood,
      wx,
      (pivotY + 0.022) / 2,
      pivotZ,
    ),
  );
  // Коромысло-журавль наклонено вдоль оси Z (от z = -0.31 вперёд к z = -0.14)
  const tilt = 0.4;
  const dirZ = Math.sin(tilt);
  const dirY = Math.cos(tilt);
  const shortArm = 0.075;
  const longArm = 0.125;
  const beamLen = shortArm + longArm;
  const beamCenterOffset = (longArm - shortArm) / 2;
  const craneBeam = cyl(
    0.007,
    0.01,
    beamLen,
    6,
    oakWood,
    wx,
    pivotY + dirY * beamCenterOffset,
    pivotZ + dirZ * beamCenterOffset,
  );
  craneBeam.rotation.x = tilt;
  m.add(craneBeam);
  // Камень-противовес на дальнем конце коромысла
  m.add(
    box(
      0.028,
      0.03,
      0.028,
      darkStone,
      wx,
      pivotY - dirY * shortArm - 0.012,
      pivotZ - dirZ * shortArm,
    ),
  );
  // Бадья на шесте строго над центром сруба колодца (wx = 0.065, wz = -0.14)
  const tipZ = pivotZ + dirZ * longArm;
  const tipY = pivotY + dirY * longArm;
  const ropeLen = 0.095;
  m.add(cyl(0.003, 0.003, ropeLen, 4, darkWood, wx, tipY - ropeLen / 2, tipZ));
  m.add(
    cyl(0.015, 0.013, 0.026, 8, plankTint, wx, tipY - ropeLen - 0.012, tipZ),
  );
  // Каменный водоотводной лоток вдоль поля от колодца до передней межи
  m.add(box(0.044, 0.018, 0.44, stoneTint, wx, 0.03, 0.12, 0, "stone"));
  m.add(box(0.022, 0.022, 0.42, waterLight, wx, 0.032, 0.12));
  // 4. Плодосменный четырёхпольный севооборот XVI века (плуг убран)
  m.add(box(0.28, 0.014, 0.44, soilDark, 0.25, 0.028, -0.14, 0, "soil"));
  Array.of(0.165, 0.25, 0.335).forEach((rx, idx) => {
    m.add(box(0.072, 0.012, 0.4, soilRidge, rx, 0.037, -0.14, 0, "soil"));
    buildWheatRow(
      m,
      rx,
      0.043,
      -0.31,
      0.03,
      0.038,
      stemBase,
      wheatWarm,
      wheatBright,
      idx + 1,
    );
  });
  m.add(box(0.38, 0.014, 0.34, soilDark, -0.2, 0.028, 0.2, 0, "soil"));
  for (const gz of Array.of(0.09, 0.2, 0.31)) {
    m.add(box(0.34, 0.012, 0.074, soilRidge, -0.2, 0.037, gz, 0, "soil"));
    m.add(box(0.32, 0.022, 0.056, cloverGreen, -0.2, 0.052, gz));
  }
  for (const [ox, oz, col] of Array.of(
    Array.of(-0.31, 0.09, 0xf2eee4),
    Array.of(-0.18, 0.09, cloverLight),
    Array.of(-0.08, 0.09, 0xe8e2d2),
    Array.of(-0.28, 0.2, cloverLight),
    Array.of(-0.14, 0.2, 0xf2eee4),
    Array.of(-0.3, 0.31, 0xe8e2d2),
    Array.of(-0.16, 0.31, cloverLight),
  )) {
    m.add(cyl(0.014, 0.018, 0.02, 8, col, ox, 0.068, oz));
  }
  m.add(box(0.28, 0.014, 0.26, soilDark, 0.25, 0.028, 0.24, 0, "soil"));
  for (const rx of Array.of(0.18, 0.32)) {
    m.add(box(0.095, 0.012, 0.22, soilRidge, rx, 0.037, 0.24, 0, "soil"));
    for (const sz of Array.of(0.16, 0.23, 0.3)) {
      m.add(cyl(0.008, 0.011, 0.018, 5, stubbleStraw, rx - 0.02, 0.05, sz));
      m.add(
        cyl(0.008, 0.011, 0.018, 5, stubbleStraw, rx + 0.02, 0.05, sz + 0.02),
      );
    }
  }
  buildGrainShock(m, 0.18, 0.043, 0.21, wheatBright, strawBand);
  buildGrainSheaf(m, 0.32, 0.043, 0.27, wheatWarm, strawBand);
  // 5. Ограждение усадьбы (огораживание Enclosures XVI века)
  m.add(box(0.84, 0.048, 0.028, stoneTint, 0, 0.046, -0.41, 0, "stone"));
  m.add(box(0.85, 0.012, 0.034, darkStone, 0, 0.074, -0.41));
  m.add(
    fenceBox(
      Array.of(
        Array.of(-0.41, -0.41),
        Array.of(-0.41, 0.0),
        Array.of(-0.41, 0.41),
        Array.of(0.41, -0.41),
        Array.of(0.41, 0.0),
        Array.of(0.41, 0.41),
      ),
      Array.of(Array.of(0, 0.84, -0.41, 0), Array.of(0, 0.84, 0.41, 0)),
      darkWood,
      plankTint,
      0.024,
      0.115,
      0.078,
      Array.of(0.06, 0.102),
      0.014,
    ),
  );
  return m;
}
/* ============================================================================
• ЭПОХА IV (СОВРЕМЕННОСТЬ): МЕХАНИЗИРОВАННАЯ ФЕРМА С СИЛОСАМИ И ТРАКТОРОМ
• ============================================================================ */
function buildModernGrainFarm() {
  const m = new THREE.Group();
  const soilDark = 0x713f12;
  const soilFurrow = 0x854d0e;
  const wheatGold = 0xfacc15;
  const wheatRipe = 0xeab308;
  const zinc = 0xcbd5e1;
  const steel = 0x334155;
  const iron = 0x1e293b;
  const wallWhite = 0xf8fafc;
  const tractorGreen = 0x15803d;
  m.add(box(0.88, 0.03, 0.88, soilDark, 0, 0.015, 0));
  for (const [sx, h] of Array.of(
    Array.of(-0.31, 0.52),
    Array.of(-0.14, 0.46),
  )) {
    m.add(cyl(0.075, 0.075, h, 14, zinc, sx, h / 2 + 0.03, -0.28));
    m.add(cone(0.088, 0.1, 14, 0x0284c7, sx, h + 0.08, -0.28));
  }
  m.add(box(0.24, 0.2, 0.2, wallWhite, -0.22, 0.13, -0.11));
  m.add(pitchedRoof(0.27, 0.08, 0.23, 0x0284c7, -0.22, 0.23, -0.11));
  for (let z = -0.32; z <= 0.06; z += 0.12) {
    m.add(box(0.4, 0.02, 0.08, soilFurrow, 0.19, 0.035, z));
    m.add(box(0.38, 0.14, 0.065, wheatGold, 0.19, 0.105, z));
  }
  for (let z = 0.18; z <= 0.33; z += 0.13) {
    m.add(box(0.74, 0.02, 0.08, soilFurrow, -0.02, 0.035, z));
    m.add(box(0.72, 0.14, 0.065, wheatRipe, -0.02, 0.105, z));
  }
  m.add(box(0.14, 0.065, 0.09, tractorGreen, -0.22, 0.09, 0.05));
  m.add(cyl(0.01, 0.012, 0.08, 6, iron, -0.18, 0.15, 0.05));
  m.add(box(0.09, 0.1, 0.095, 0xbae6fd, -0.28, 0.125, 0.05, 0x38bdf8));
  m.add(box(0.1, 0.016, 0.105, wallWhite, -0.28, 0.18, 0.05));
  for (const dz of Array.of(-0.005, 0.105)) {
    const rearWheel = cyl(0.048, 0.048, 0.026, 12, iron, -0.28, 0.075, dz);
    rearWheel.rotation.x = Math.PI / 2;
    m.add(rearWheel);
    const frontWheel = cyl(0.032, 0.032, 0.02, 10, iron, -0.17, 0.06, dz);
    frontWheel.rotation.x = Math.PI / 2;
    m.add(frontWheel);
  }
  m.add(
    fenceBox(
      FENCE_POSTS,
      FENCE_RAILS,
      steel,
      zinc,
      0.024,
      0.12,
      0.08,
      Array.of(0.06, 0.105),
      0.014,
    ),
  );
  return m;
}
export function buildGrainFarm(g) {
  const medieval = buildMedievalGrainFarm();
  const industrial = buildIndustrialGrainFarm();
  const modern = buildModernGrainFarm();
  industrial.visible = false;
  modern.visible = false;
  g.add(medieval, industrial, modern);
  g.userData.eraModels = {
    medieval,
    industrial,
    modern,
  };
  return 0.65;
}
