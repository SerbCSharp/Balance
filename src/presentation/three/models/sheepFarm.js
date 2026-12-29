import * as THREE from "three";
import { box, cyl, cone, pitchedRoof, fenceBox } from "../meshPrimitives.js";
import {
  buildStoneFoundation,
  buildTimberFrameBox,
  buildThatchedRoof,
  buildPeasantDoor,
  buildHaystack,
  buildStoneWell,
  buildGrainSack,
  buildWattleFence,
} from "../prefabs/era1Prefabs.js";
import {
  buildCornerQuoins,
  buildCoppiRoof,
  buildRenaissanceDoor,
} from "../prefabs/era2Prefabs.js";

const FENCE_POSTS = Array.of(
  Array.of(-0.4, 0.08),
  Array.of(-0.4, 0.4),
  Array.of(-0.12, 0.4),
  Array.of(0.16, 0.4),
  Array.of(0.4, 0.4),
  Array.of(0.4, 0.12),
  Array.of(0.4, -0.16),
  Array.of(0.4, -0.4),
  Array.of(0.14, -0.4),
);
const FENCE_RAILS = Array.of(
  Array.of(0.82, 0, 0, 0.4),
  Array.of(0, 0.82, 0.4, 0),
  Array.of(0, 0.34, -0.4, 0.24),
  Array.of(0.3, 0, 0.26, -0.4),
);

function buildMedievalSheepFarm() {
  const m = new THREE.Group();
  const darkWood = 0x3d3126;
  const agedWood = 0x5c4a38;
  const weatheredTimber = 0x7a6248;
  const boardTint = 0x9c8770;
  const hayGold = 0xd9b666;
  const hayRipe = 0xc9a354;
  const woolCream = 0xf2ece1;
  const linenSack = 0xe8dec8;
  const meadowGreen = 0x89ab6c;
  const mudYard = 0x6e5c49;
  const waterBlue = 0x2b6cb0;
  const iron = 0x262626;

  // 1. Луговой выгон в тон острова и утоптанный двор кошары (верх на y = 0.03)
  m.add(box(0.88, 0.03, 0.88, meadowGreen, 0, 0.015, 0, 0, "soil"));
  m.add(box(0.56, 0.008, 0.48, mudYard, -0.14, 0.033, -0.16, 0, "soil"));

  // 2. Низкая бревенчато-дощатая кошара на каменном цоколе (слева-сзади)
  const bx = -0.18;
  const bz = -0.2;

  m.add(
    buildStoneFoundation({
      w: 0.44,
      h: 0.052,
      d: 0.4,
      x: bx,
      y: 0.054,
      z: bz,
      capH: 0.012,
      overhang: 0.008,
      withButtresses: false,
    }),
  );

  m.add(
    buildTimberFrameBox({
      w: 0.42,
      h: 0.23,
      d: 0.38,
      x: bx,
      y: 0.195,
      z: bz,
      wallSurface: "wood",
      timberColor: darkWood,
      postSize: 0.028,
      withCenterPosts: true,
    }),
  );

  // Толстая соломенная крыша кошары со слуховым сеновальным люком
  m.add(
    buildThatchedRoof({
      spanX: 0.52,
      height: 0.23,
      lengthZ: 0.46,
      wallW: 0.44,
      wallD: 0.4,
      saddleZList: Array.of(-0.3, 0, 0.3),
      x: bx,
      y: 0.323,
      z: bz,
    }),
  );

  m.add(box(0.105, 0.092, 0.018, darkWood, bx, 0.415, bz + 0.205));
  m.add(box(0.084, 0.072, 0.022, hayGold, bx, 0.415, bz + 0.208, 0, "thatch"));

  // Двустворчатая дверь кошары в дубовой раме с петлями и порогом
  const doorZ = bz + 0.19;
  m.add(
    buildPeasantDoor({
      x: bx,
      y: 0.165,
      z: doorZ - 0.008,
      w: 0.165,
      h: 0.175,
      doubleLeaf: true,
      step: {
        w: 0.18,
        h: 0.024,
        d: 0.06,
        x: bx,
        y: 0.036,
        z: doorZ + 0.032,
      },
    }),
  );

  // 3. Стог зимнего сена на деревянном настиле с центральным шестом (справа-сзади)
  m.add(
    buildHaystack({
      x: 0.24,
      z: -0.24,
      baseY: 0.03,
      radius: 0.12,
      bodyH: 0.155,
      coneH: 0.125,
      bodyColor: hayGold,
      coneColor: hayRipe,
    }),
  );

  // 4. Живая анимация: срубный колодец с плитой оголовка, воротом и поильной колодой
  const wellX = 0.27;
  const wellZ = -0.02;
  m.add(
    buildStoneWell({
      x: wellX,
      z: wellZ,
      size: 0.125,
      height: 0.082,
      baseY: 0.03,
      roofW: 0.15,
      roofH: 0.065,
      roofD: 0.17,
      postH: 0.165,
      withRoller: false,
    }),
  );

  const medRotor = new THREE.Group();
  medRotor.position.set(wellX, 0.2, wellZ);
  const drum = cyl(0.015, 0.015, 0.115, 8, agedWood, 0, 0, 0);
  drum.rotation.x = Math.PI / 2;
  medRotor.add(drum);
  const rope = cyl(0.021, 0.021, 0.045, 8, weatheredTimber, 0, 0, 0);
  rope.rotation.x = Math.PI / 2;
  medRotor.add(rope);
  const axle = cyl(0.008, 0.008, 0.164, 6, iron, 0, 0, 0);
  axle.rotation.x = Math.PI / 2;
  medRotor.add(axle);
  medRotor.add(box(0.011, 0.034, 0.011, iron, 0, 0.014, 0.082));
  medRotor.add(box(0.011, 0.011, 0.028, weatheredTimber, 0, 0.028, 0.096));
  m.add(medRotor);

  m.add(box(0.15, 0.052, 0.072, agedWood, 0.15, 0.054, 0.01, 0, "wood"));
  m.add(box(0.12, 0.01, 0.048, waterBlue, 0.15, 0.082, 0.01));

  // 5. Настил стригалей с холщовым мешком шерсти и рулоном овчин
  m.add(box(0.16, 0.018, 0.14, darkWood, 0.07, 0.04, -0.26, 0, "wood"));
  m.add(
    buildGrainSack({
      x: 0.06,
      baseY: 0.049,
      z: -0.28,
      radiusTop: 0.042,
      radiusBot: 0.048,
      height: 0.105,
      clothColor: linenSack,
    }),
  );
  const peltRoll = cyl(0.025, 0.025, 0.105, 8, boardTint, 0.08, 0.072, -0.21);
  peltRoll.rotation.z = Math.PI / 2;
  m.add(peltRoll);

  // 6. Плетёный загон из ивовых прутьев и кормушка с сеном
  m.add(
    buildWattleFence({
      posts: FENCE_POSTS,
      segments: FENCE_RAILS,
      stakeColor: darkWood,
      postHeight: 0.125,
      postY: 0.085,
      railHeight: 0.075,
      railY: 0.074,
      topY: 0.114,
    }),
  );

  m.add(box(0.18, 0.058, 0.078, agedWood, -0.24, 0.055, 0.26, 0, "wood"));
  m.add(box(0.15, 0.038, 0.058, hayGold, -0.24, 0.092, 0.26, 0, "thatch"));

  addFlock(m, woolCream);

  return { group: m, rotor: medRotor };
}

function buildRenaissanceSheepFarm() {
  // Архитектура II эпохи (Ренессанс — Каменная племенная овчарня ovile XVI века с черепичной кровлей coppi, тюками шерсти и каменной купелью-водопоем)
  const m = new THREE.Group();
  const meadowGreen = 0x89ab6c;
  const yardStone = 0x78736a;
  const darkStone = 0x475569;
  const lightStone = 0x94a3b8;
  const travertine = 0xcbd5e1;
  const limePlaster = 0xfef3c7;
  const coppiTile = 0xb91c1c;
  const coppiDark = 0x991b1b;
  const darkWood = 0x451a03;
  const oakWood = 0x78350f;
  const warmTimber = 0x92400e;
  const hayGold = 0xd9b666;
  const woolWhite = 0xf8fafc;
  const woolCream = 0xfef3c7;
  const waterBlue = 0x0284c7;
  const iron = 0x1e293b;

  // 1. Луговой выгон и мощёный хозяйственный дворик у овчарни
  m.add(box(0.88, 0.03, 0.88, meadowGreen, 0, 0.015, 0, 0, "soil"));
  m.add(box(0.56, 0.008, 0.46, yardStone, -0.14, 0.033, -0.17, 0, "soil"));

  // 2. Каменно-оштукатуренная ренессансная овчарня с угловым рустом и кровлей coppi (слева-сзади)
  const bx = -0.18;
  const bz = -0.2;
  const bw = 0.44;
  const bd = 0.38;
  const frontZ = bz + bd / 2;

  m.add(box(bw + 0.03, 0.055, bd + 0.03, darkStone, bx, 0.058, bz));
  m.add(box(bw, 0.23, bd, limePlaster, bx, 0.2, bz));

  m.add(
    buildCornerQuoins({
      x: bx,
      z: bz,
      halfW: bw / 2,
      halfD: bd / 2,
      startY: 0.115,
      rows: 3,
      stepY: 0.06,
      longSize: 0.056,
      shortSize: 0.04,
      outset: 0.006,
      color: travertine,
    }),
  );

  m.add(box(bw + 0.04, 0.022, bd + 0.04, travertine, bx, 0.326, bz));

  // Широкие ворота овчарни в каменном наличнике с сандриком и сеновальный люк на фронтоне
  m.add(
    buildRenaissanceDoor({
      x: bx,
      y: 0.172,
      z: frontZ,
      w: 0.16,
      h: 0.17,
      frameColor: darkWood,
      leafColor: oakWood,
      ironColor: iron,
      surroundColor: travertine,
      withPediment: true,
      step: { w: 0.19, h: 0.022, d: 0.06, y: 0.088, z: frontZ + 0.022 },
    }),
  );

  m.add(
    buildCoppiRoof({
      w: bw + 0.08,
      h: 0.22,
      d: bd + 0.08,
      x: bx,
      y: 0.337,
      z: bz,
      roofColor: coppiTile,
      ridgeColor: coppiDark,
      gableColor: limePlaster,
      consoleColor: darkWood,
      withGable: true,
      consolesZ: bd / 2 + 0.015,
      consoleXs: Array.of(bx - 0.16, bx, bx + 0.16),
    }),
  );

  // Глухой деревянный сеновальный люк на фронтоне (без жилого стекла)
  m.add(box(0.092, 0.082, 0.018, travertine, bx, 0.425, frontZ + 0.014));
  m.add(box(0.072, 0.064, 0.022, oakWood, bx, 0.425, frontZ + 0.016));
  m.add(box(0.008, 0.064, 0.024, darkWood, bx, 0.425, frontZ + 0.017));

  // 3. Навес стригалей с черепичной кровлей и тюками тонкорунной шерсти (справа-сзади)
  const sx = 0.23;
  const sz = -0.23;
  m.add(box(0.26, 0.024, 0.22, travertine, sx, 0.042, sz));
  for (const dx of Array.of(sx - 0.105, sx + 0.105)) {
    for (const dz of Array.of(sz - 0.085, sz + 0.085)) {
      m.add(box(0.024, 0.24, 0.024, darkWood, dx, 0.17, sz + (dz - sz)));
    }
  }
  m.add(
    buildCoppiRoof({
      w: 0.3,
      h: 0.105,
      d: 0.26,
      x: sx,
      y: 0.29,
      z: sz,
      roofColor: coppiDark,
      ridgeColor: darkWood,
      gableColor: limePlaster,
      withGable: true,
    }),
  );

  // Перевязанные тюки шерсти под навесом
  for (const [bxBale, byBale, bzBale, col] of Array.of(
    Array.of(sx - 0.055, 0.09, sz - 0.038, woolWhite),
    Array.of(sx + 0.055, 0.09, sz - 0.038, woolCream),
    Array.of(sx - 0.055, 0.09, sz + 0.042, woolCream),
    Array.of(sx + 0.055, 0.09, sz + 0.042, woolWhite),
    Array.of(sx, 0.16, sz, woolWhite),
  )) {
    m.add(box(0.095, 0.068, 0.072, col, bxBale, byBale, bzBale));
    m.add(box(0.103, 0.011, 0.08, warmTimber, bxBale, byBale, bzBale));
  }

  // 4. Каменная поильная купель-фонтанчик со шлюзом (справа в центре)
  m.add(cyl(0.058, 0.064, 0.13, 10, lightStone, 0.31, 0.095, -0.02));
  m.add(cyl(0.066, 0.066, 0.018, 10, travertine, 0.31, 0.165, -0.02));
  m.add(box(0.16, 0.056, 0.082, lightStone, 0.2, 0.058, -0.02));
  m.add(box(0.172, 0.012, 0.094, travertine, 0.2, 0.088, -0.02));
  m.add(box(0.13, 0.01, 0.056, waterBlue, 0.2, 0.086, -0.02));

  // 5. Ренессансная ограда с каменным цоколем и дубовыми перекладинами + кормушка с сеном
  for (const [w, d, fx, fz] of FENCE_RAILS) {
    const isX = w > 0;
    m.add(
      box(
        isX ? w + 0.02 : 0.028,
        0.022,
        isX ? 0.028 : d + 0.02,
        travertine,
        fx,
        0.036,
        fz,
      ),
    );
  }
  m.add(
    fenceBox(
      FENCE_POSTS,
      FENCE_RAILS,
      darkWood,
      oakWood,
      0.024,
      0.125,
      0.088,
      Array.of(0.07, 0.125),
      0.014,
    ),
  );

  m.add(box(0.18, 0.058, 0.078, oakWood, -0.24, 0.058, 0.26));
  m.add(box(0.15, 0.038, 0.058, hayGold, -0.24, 0.094, 0.26));
  addFlock(m, woolWhite);
  return m;
}
function buildIndustrialSheepFarm() {
  const m = new THREE.Group();
  const brick = 0x991b1b;
  const darkBrick = 0x7f1d1d;
  const stone = 0x64748b;
  const trim = 0xe2e8f0;
  const steel = 0x334155;
  const iron = 0x1e293b;
  const hayGold = 0xfacc15;
  const woolWhite = 0xf8fafc;
  const meadowGreen = 0x65a30d;
  m.add(box(0.88, 0.03, 0.88, meadowGreen, 0, 0.015, 0));
  m.add(box(0.48, 0.06, 0.44, stone, -0.17, 0.05, -0.19));
  m.add(box(0.44, 0.3, 0.4, brick, -0.17, 0.23, -0.19));
  for (const dx of Array.of(-0.38, 0.04)) {
    m.add(box(0.04, 0.32, 0.42, darkBrick, dx, 0.23, -0.19));
  }
  m.add(pitchedRoof(0.52, 0.22, 0.46, steel, -0.17, 0.38, -0.19));
  m.add(box(0.03, 0.03, 0.48, iron, -0.17, 0.6, -0.19));
  m.add(box(0.1, 0.09, 0.025, 0xfef08a, -0.17, 0.46, 0.025, 0xf59e0b));
  m.add(box(0.16, 0.2, 0.028, iron, -0.17, 0.17, 0.015));
  m.add(box(0.28, 0.025, 0.22, 0x78350f, 0.23, 0.04, -0.24));
  for (const [bx, by, bz, col] of Array.of(
    Array.of(0.17, 0.09, -0.27, woolWhite),
    Array.of(0.29, 0.09, -0.27, woolWhite),
    Array.of(0.17, 0.09, -0.18, hayGold),
    Array.of(0.29, 0.09, -0.18, 0xeab308),
    Array.of(0.23, 0.165, -0.23, woolWhite),
  )) {
    m.add(box(0.1, 0.075, 0.08, col, bx, by, bz));
    m.add(box(0.112, 0.012, 0.092, iron, bx, by, bz));
  }
  m.add(
    fenceBox(
      FENCE_POSTS,
      FENCE_RAILS,
      iron,
      trim,
      0.026,
      0.14,
      0.09,
      Array.of(0.065, 0.125),
      0.015,
    ),
  );
  m.add(cyl(0.06, 0.06, 0.14, 10, steel, 0.31, 0.1, -0.02));
  m.add(box(0.15, 0.055, 0.08, steel, 0.21, 0.048, -0.02));
  m.add(box(0.12, 0.01, 0.055, 0x38bdf8, 0.21, 0.078, -0.02));
  m.add(box(0.18, 0.06, 0.08, iron, -0.24, 0.05, 0.26));
  m.add(box(0.15, 0.04, 0.06, hayGold, -0.24, 0.09, 0.26));
  addFlock(m, woolWhite);
  return m;
}
function buildModernSheepFarm() {
  const m = new THREE.Group();
  const concrete = 0x94a3b8;
  const wallWhite = 0xf8fafc;
  const accentBlue = 0x0284c7;
  const zinc = 0xcbd5e1;
  const steel = 0x334155;
  const hayGold = 0xfacc15;
  const woolWhite = 0xf8fafc;
  const meadowGreen = 0x65a30d;
  m.add(box(0.88, 0.03, 0.88, meadowGreen, 0, 0.015, 0));
  m.add(box(0.48, 0.05, 0.44, concrete, -0.18, 0.045, -0.19));
  m.add(box(0.44, 0.3, 0.4, wallWhite, -0.18, 0.22, -0.19));
  m.add(box(0.46, 0.04, 0.42, accentBlue, -0.18, 0.36, -0.19));
  m.add(pitchedRoof(0.5, 0.14, 0.46, steel, -0.18, 0.38, -0.19));
  m.add(box(0.16, 0.08, 0.025, 0xbae6fd, -0.18, 0.28, 0.015, 0x38bdf8));
  m.add(box(0.16, 0.18, 0.028, steel, -0.18, 0.14, 0.015));
  m.add(cyl(0.065, 0.065, 0.42, 12, zinc, 0.12, 0.24, -0.28));
  m.add(cone(0.075, 0.09, 12, accentBlue, 0.12, 0.495, -0.28));
  m.add(box(0.22, 0.025, 0.22, steel, 0.28, 0.04, -0.24));
  for (const [bx, by, bz, col] of Array.of(
    Array.of(0.23, 0.09, -0.28, woolWhite),
    Array.of(0.33, 0.09, -0.28, woolWhite),
    Array.of(0.23, 0.09, -0.19, 0xe0f2fe),
    Array.of(0.33, 0.09, -0.19, woolWhite),
    Array.of(0.28, 0.165, -0.24, woolWhite),
  )) {
    m.add(box(0.085, 0.075, 0.075, col, bx, by, bz));
    m.add(box(0.097, 0.012, 0.087, accentBlue, bx, by, bz));
  }
  m.add(
    fenceBox(
      FENCE_POSTS,
      FENCE_RAILS,
      steel,
      zinc,
      0.024,
      0.14,
      0.09,
      Array.of(0.065, 0.125),
      0.015,
    ),
  );
  m.add(cyl(0.055, 0.055, 0.16, 12, zinc, 0.31, 0.11, -0.02));
  m.add(box(0.15, 0.055, 0.08, zinc, 0.21, 0.048, -0.02));
  m.add(box(0.12, 0.01, 0.055, 0x38bdf8, 0.21, 0.078, -0.02));
  m.add(box(0.18, 0.06, 0.08, steel, -0.24, 0.05, 0.26));
  m.add(box(0.15, 0.04, 0.06, hayGold, -0.24, 0.09, 0.26));
  addFlock(m, woolWhite);
  return m;
}
function addFlock(m, woolWhite) {
  const flock = Array.of(
    { x: 0.12, z: 0.16, rot: 0.4, scale: 1.0 },
    { x: -0.06, z: 0.22, rot: -0.6, scale: 1.0 },
    { x: 0.22, z: 0.28, rot: 2.3, scale: 0.95 },
    { x: 0.04, z: 0.29, rot: 0.1, scale: 0.68 },
  );
  for (const s of flock) {
    const w = 0.14 * s.scale;
    const h = 0.1 * s.scale;
    const d = 0.095 * s.scale;
    const legH = 0.032 * s.scale;
    const bodyY = 0.03 + legH + h * 0.5;
    const sheep = new THREE.Group();
    sheep.position.set(s.x, bodyY, s.z);
    sheep.rotation.y = -s.rot;
    for (const lx of Array.of(-w * 0.32, w * 0.32)) {
      for (const lz of Array.of(-d * 0.3, d * 0.3)) {
        sheep.add(
          box(
            0.016 * s.scale,
            legH + 0.008,
            0.016 * s.scale,
            0x334155,
            lx,
            -h * 0.5 - legH * 0.5 + 0.004,
            lz,
          ),
        );
      }
    }
    sheep.add(box(w, h, d, woolWhite, 0, 0, 0));
    sheep.add(
      box(
        0.028 * s.scale,
        0.032 * s.scale,
        0.028 * s.scale,
        woolWhite,
        -w * 0.54,
        0.01 * s.scale,
        0,
      ),
    );
    const headX = w * 0.55;
    const headY = 0.02 * s.scale;
    sheep.add(
      box(
        0.055 * s.scale,
        0.062 * s.scale,
        0.058 * s.scale,
        0x334155,
        headX,
        headY,
        0,
      ),
    );
    for (const ez of Array.of(-0.036, 0.036)) {
      sheep.add(
        box(
          0.02 * s.scale,
          0.026 * s.scale,
          0.016 * s.scale,
          0x1e293b,
          headX - 0.005 * s.scale,
          headY + 0.008 * s.scale,
          ez * s.scale,
        ),
      );
    }
    m.add(sheep);
  }
}
export function buildSheepFarm(g) {
  const med = buildMedievalSheepFarm();
  const ren = buildRenaissanceSheepFarm();
  const industrial = buildIndustrialSheepFarm();
  const modern = buildModernSheepFarm();
  ren.visible = false;
  industrial.visible = false;
  modern.visible = false;
  g.add(med.group, ren, industrial, modern);
  g.userData.rotor = med.rotor;
  g.userData.rotorAxis = "z";
  g.userData.eraModels = {
    medieval: med.group,
    renaissance: ren,
    industrial,
    modern,
  };
  return 0.68;
}
