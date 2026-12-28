import * as THREE from "three";
import {
  box,
  cyl,
  cone,
  pitchedRoof,
  fenceBox,
  stonePlinth,
} from "../meshPrimitives.js";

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

function buildSheepBarnThatchedRoof(
  w,
  h,
  d,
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

  // Зашитый дощатый фронтон под крышей
  const innerW = w - 0.08;
  const innerD = d - 0.06;
  const gableH = h * (innerW / w);
  roof.add(pitchedRoof(innerW, gableH, innerD, gableTint, 0, 0, 0, "wood"));

  // Толстая соломенная кровля
  roof.add(pitchedRoof(w, h, d, thatchTint, 0, 0.006, 0, "thatch"));

  // Коньковый охлупень
  const ridgeCap = cyl(0.018, 0.02, d + 0.016, 8, ridgeColor, 0, h + 0.006, 0);
  ridgeCap.rotation.x = Math.PI / 2;
  roof.add(ridgeCap);

  // Ветровые причелины по краям фронтонов
  const slopeAngle = Math.atan2(h, w / 2);
  const slopeLen = Math.hypot(w / 2, h);
  for (const endZ of Array.of(-d / 2 + 0.008, d / 2 - 0.008)) {
    for (const side of Array.of(-1, 1)) {
      const barge = box(
        slopeLen,
        0.015,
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

  // Перекрёстные прижимные жерди (коньковые рогатины), удерживающие солому от ветра
  for (const dz of Array.of(-d * 0.3, 0, d * 0.3)) {
    for (const side of Array.of(-1, 1)) {
      const saddle = cyl(
        0.005,
        0.006,
        0.082,
        5,
        poleColor,
        side * 0.022,
        h + 0.002,
        dz,
      );
      saddle.rotation.z = side * 0.72;
      roof.add(saddle);
    }
  }

  return roof;
}

function buildWovenSheepFence(parent, posts, segments, stakeColor, wattleTint) {
  const g = new THREE.Group();

  for (const [px, pz] of posts) {
    g.add(cyl(0.011, 0.014, 0.125, 6, stakeColor, px, 0.085, pz));
  }

  for (const [w, d, x, z] of segments) {
    g.add(
      box(w || 0.014, 0.075, d || 0.014, wattleTint, x, 0.074, z, 0, "wood"),
    );
    g.add(box(w || 0.018, 0.012, d || 0.018, stakeColor, x, 0.114, z));
  }

  parent.add(g);
}

function buildMedievalSheepFarm() {
  const m = new THREE.Group();
  const darkWood = 0x3d3126;
  const agedWood = 0x5c4a38;
  const weatheredTimber = 0x7a6248;
  const boardTint = 0x9c8770;
  const thatchTint = 0xa69470;
  const ridgeColor = 0x544434;
  const hayGold = 0xd9b666;
  const hayRipe = 0xc9a354;
  const woolCream = 0xf2ece1;
  const linenSack = 0xe8dec8;
  const meadowGreen = 0x89ab6c;
  const mudYard = 0x6e5c49;
  const stoneTint = 0xb8b2a6;
  const stoneDark = 0x78736a;
  const waterBlue = 0x2b6cb0;
  const iron = 0x262626;

  // 1. Луговой выгон в тон острова и утоптанный двор кошары (верх на y = 0.03)
  m.add(box(0.88, 0.03, 0.88, meadowGreen, 0, 0.015, 0, 0, "soil"));
  m.add(box(0.56, 0.008, 0.48, mudYard, -0.14, 0.033, -0.16, 0, "soil"));

  // 2. Низкая бревенчато-дощатая кошара на валунном цоколе с карнизной плитой (слева-сзади)
  const bx = -0.18;
  const bz = -0.2;

  m.add(
    stonePlinth(
      0.46,
      0.052,
      0.42,
      stoneTint,
      stoneDark,
      bx,
      0.054,
      bz,
      0.012,
      0.008,
    ),
  );
  m.add(box(0.42, 0.23, 0.38, weatheredTimber, bx, 0.195, bz, 0, "wood"));

  // Дубовые угловые стойки и верхняя обвязка
  m.add(box(0.445, 0.022, 0.405, darkWood, bx, 0.312, bz));
  for (const dx of Array.of(-0.38, -0.18, 0.02)) {
    for (const dz of Array.of(-0.38, -0.02)) {
      m.add(box(0.028, 0.24, 0.028, darkWood, dx, 0.198, dz));
    }
  }

  // Толстая соломенная крыша кошары со слуховым сеновальным люком
  m.add(
    buildSheepBarnThatchedRoof(
      0.52,
      0.23,
      0.46,
      thatchTint,
      boardTint,
      ridgeColor,
      darkWood,
      bx,
      0.323,
      bz,
    ),
  );

  // Чердачный люк сеновала со свисающим сеном
  m.add(box(0.105, 0.092, 0.018, darkWood, bx, 0.415, bz + 0.205));
  m.add(box(0.084, 0.072, 0.022, hayGold, bx, 0.415, bz + 0.208, 0, "thatch"));

  // Двустворчатая дощатая дверь кошары в дубовой раме с коваными петлями и порогом под плитой
  const doorZ = bz + 0.19;
  m.add(box(0.165, 0.175, 0.02, darkWood, bx, 0.166, doorZ + 0.004));
  m.add(
    box(0.142, 0.162, 0.014, boardTint, bx, 0.165, doorZ + 0.012, 0, "wood"),
  );
  m.add(box(0.012, 0.164, 0.016, darkWood, bx, 0.165, doorZ + 0.015));
  for (const hy of Array.of(0.125, 0.205)) {
    m.add(box(0.132, 0.009, 0.016, iron, bx, hy, doorZ + 0.017));
  }
  m.add(
    stonePlinth(
      0.18,
      0.024,
      0.06,
      stoneTint,
      stoneDark,
      bx,
      0.036,
      doorZ + 0.032,
      0.008,
      0.005,
    ),
  );

  // 3. Стог зимнего сена на деревянном настиле с центральным шестом (справа-сзади)
  m.add(cyl(0.14, 0.14, 0.016, 12, darkWood, 0.24, 0.038, -0.24));
  m.add(cyl(0.115, 0.135, 0.155, 12, hayGold, 0.24, 0.12, -0.24));
  m.add(cone(0.12, 0.125, 12, hayRipe, 0.24, 0.26, -0.24));
  m.add(cyl(0.01, 0.012, 0.33, 8, darkWood, 0.24, 0.195, -0.24));

  // 4. Живая анимация: срубный колодец с плитой оголовка, воротом и поильной колодой
  const wellX = 0.27;
  const wellZ = -0.02;
  m.add(
    stonePlinth(
      0.125,
      0.082,
      0.125,
      stoneTint,
      stoneDark,
      wellX,
      0.071,
      wellZ,
      0.012,
      0.008,
    ),
  );
  m.add(cyl(0.046, 0.046, 0.008, 10, waterBlue, wellX, 0.114, wellZ));

  for (const dz of Array.of(-0.062, 0.062)) {
    m.add(box(0.018, 0.165, 0.018, darkWood, wellX, 0.18, wellZ + dz));
  }
  m.add(pitchedRoof(0.15, 0.065, 0.17, boardTint, wellX, 0.262, wellZ, "wood"));

  // Вращающийся ворот колодца (medRotor)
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

  // Выдолбленная дубовая поильная колода с водой рядом с колодцем
  m.add(box(0.15, 0.052, 0.072, agedWood, 0.15, 0.054, 0.01, 0, "wood"));
  m.add(box(0.12, 0.01, 0.048, waterBlue, 0.15, 0.082, 0.01));

  // 5. Настил стригалей с холщовыми мешками шерсти и рулонами овчин
  m.add(box(0.16, 0.018, 0.14, darkWood, 0.07, 0.04, -0.26, 0, "wood"));
  m.add(cyl(0.042, 0.048, 0.105, 8, linenSack, 0.06, 0.102, -0.28));
  m.add(cyl(0.044, 0.044, 0.011, 8, agedWood, 0.06, 0.13, -0.28));
  const peltRoll = cyl(0.025, 0.025, 0.105, 8, boardTint, 0.08, 0.072, -0.21);
  peltRoll.rotation.z = Math.PI / 2;
  m.add(peltRoll);

  // 6. Плетёный загон из ивовых прутьев и кормушка с сеном
  buildWovenSheepFence(m, FENCE_POSTS, FENCE_RAILS, darkWood, boardTint);

  m.add(box(0.18, 0.058, 0.078, agedWood, -0.24, 0.055, 0.26, 0, "wood"));
  m.add(box(0.15, 0.038, 0.058, hayGold, -0.24, 0.092, 0.26, 0, "thatch"));

  addFlock(m, woolCream);

  return { group: m, rotor: medRotor };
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
  const industrial = buildIndustrialSheepFarm();
  const modern = buildModernSheepFarm();
  industrial.visible = false;
  modern.visible = false;
  g.add(med.group, industrial, modern);
  g.userData.rotor = med.rotor;
  g.userData.rotorAxis = "z";
  g.userData.eraModels = {
    medieval: med.group,
    industrial,
    modern,
  };
  return 0.68;
}
