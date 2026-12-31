import * as THREE from "three";
import { box, cyl } from "../../meshPrimitives.js";
import { buildWattleFence } from "../../prefabs/era1Prefabs.js";
import {
  buildGrainSheaf,
  buildGrainShock,
  buildWheatRow,
} from "./grainFarmHelpers.js";

export function buildMedievalGrainFarm() {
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

  // Деревянная рамочная борона и инвентарь жнецов на передней меже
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
  m.add(
    buildWattleFence({
      posts: fencePosts,
      segments: fenceSegments,
      stakeColor: darkWood,
      postHeight: 0.105,
      postY: 0.072,
      railHeight: 0.064,
      railY: 0.062,
      topY: 0.096,
    }),
  );

  return m;
}
