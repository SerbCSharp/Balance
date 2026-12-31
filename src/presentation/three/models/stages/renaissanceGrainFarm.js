import * as THREE from "three";
import { box, cyl, pitchedRoof, fenceBox } from "../../meshPrimitives.js";
import {
  buildGrainSheaf,
  buildGrainShock,
  buildWheatRow,
} from "./grainFarmHelpers.js";

export function buildRenaissanceGrainFarm() {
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

  m.add(box(0.92, 0.022, 0.92, meadowGreen, 0, 0.011, 0, 0, "soil"));
  m.add(box(0.46, 0.008, 0.34, yardMud, -0.2, 0.024, -0.23, 0, "soil"));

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

  const wx = 0.065;
  const wz = -0.14;
  m.add(cyl(0.052, 0.06, 0.078, 10, stoneTint, wx, 0.061, wz));
  m.add(cyl(0.056, 0.056, 0.013, 10, darkStone, wx, 0.104, wz));
  m.add(cyl(0.04, 0.04, 0.008, 10, waterBlue, wx, 0.11, wz));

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

  const tipZ = pivotZ + dirZ * longArm;
  const tipY = pivotY + dirY * longArm;
  const ropeLen = 0.095;
  m.add(cyl(0.003, 0.003, ropeLen, 4, darkWood, wx, tipY - ropeLen / 2, tipZ));
  m.add(
    cyl(0.015, 0.013, 0.026, 8, plankTint, wx, tipY - ropeLen - 0.012, tipZ),
  );

  m.add(box(0.044, 0.018, 0.44, stoneTint, wx, 0.03, 0.12, 0, "stone"));
  m.add(box(0.022, 0.022, 0.42, waterLight, wx, 0.032, 0.12));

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
