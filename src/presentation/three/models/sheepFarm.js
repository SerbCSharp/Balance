import * as THREE from "three";
import { box, cyl, cone, pitchedRoof, fenceBox } from "../meshPrimitives.js";

const FENCE_POSTS = [
  [-0.4, 0.08],
  [-0.4, 0.4],
  [-0.12, 0.4],
  [0.16, 0.4],
  [0.4, 0.4],
  [0.4, 0.12],
  [0.4, -0.16],
  [0.4, -0.4],
  [0.14, -0.4],
];
const FENCE_RAILS = [
  [0.82, 0, 0, 0.4],
  [0, 0.82, 0.4, 0],
  [0, 0.34, -0.4, 0.24],
  [0.3, 0, 0.26, -0.4],
];

function buildSheepBarnThatchedRoof(
  w,
  h,
  d,
  thatchColor,
  ridgeColor,
  poleColor,
  x,
  y,
  z,
) {
  const roof = new THREE.Group();
  roof.position.set(x, y, z);

  roof.add(pitchedRoof(w, h, d, thatchColor, 0, 0, 0));
  roof.add(box(0.018, 0.016, d + 0.012, ridgeColor, 0, h + 0.004, 0));

  const slopeAngle = Math.atan2(h, w / 2);
  for (const dz of [-d * 0.35, 0, d * 0.35]) {
    const sparL = box(0.01, 0.15, 0.01, poleColor, -0.036, h - 0.02, dz);
    sparL.rotation.z = -(Math.PI / 2 - slopeAngle);
    roof.add(sparL);

    const sparR = box(0.01, 0.15, 0.01, poleColor, 0.036, h - 0.02, dz);
    sparR.rotation.z = Math.PI / 2 - slopeAngle;
    roof.add(sparR);
  }

  return roof;
}

function buildMedievalSheepFarm() {
  const m = new THREE.Group();
  const darkWood = 0x451a03;
  const oakWood = 0x78350f;
  const barnTimber = 0xb45309;
  const warmTimber = 0x92400e;
  const thatchColor = 0xd97706;
  const thatchRidge = 0x92400e;
  const hayGold = 0xfacc15;
  const hayRipe = 0xeab308;
  const woolWhite = 0xf8fafc;
  const meadowGreen = 0x65a30d;
  const stone = 0x64748b;
  const lightStone = 0x94a3b8;
  const iron = 0x334155;

  // 1. Зелёный пастбищный луг и утоптанный пятачок у кошары (верх на y = 0.03)
  m.add(box(0.88, 0.03, 0.88, meadowGreen, 0, 0.015, 0));
  m.add(box(0.56, 0.01, 0.48, 0x78716c, -0.14, 0.034, -0.16));

  // 2. Низкая бревенчато-дощатая кошара на валунном цоколе (слева-сзади)
  const bx = -0.18;
  const bz = -0.2;

  m.add(box(0.46, 0.055, 0.42, stone, bx, 0.055, bz));
  m.add(box(0.42, 0.24, 0.38, warmTimber, bx, 0.202, bz));

  // Угловые столбы и верхний венец сруба
  m.add(box(0.445, 0.024, 0.405, darkWood, bx, 0.322, bz));
  for (const dx of [-0.38, -0.18, 0.02]) {
    for (const dz of [-0.38, -0.02]) {
      m.add(box(0.03, 0.25, 0.03, darkWood, dx, 0.205, dz));
    }
  }

  // Толстая соломенная крыша кошары с ветровыми жердями и сеновальным люком (вместо черепицы)
  m.add(
    buildSheepBarnThatchedRoof(
      0.52,
      0.24,
      0.46,
      thatchColor,
      thatchRidge,
      darkWood,
      bx,
      0.334,
      bz,
    ),
  );

  // Чердачный люк сеновала со свисающим сеном
  m.add(box(0.105, 0.095, 0.018, darkWood, bx, 0.425, bz + 0.212));
  m.add(box(0.084, 0.075, 0.022, hayGold, bx, 0.425, bz + 0.215));

  // Широкий низкий вход в кошару с приоткрытой дощатой створкой
  m.add(box(0.16, 0.175, 0.022, 0x1e293b, bx, 0.17, bz + 0.192));
  const gateLeaf = box(
    0.085,
    0.168,
    0.018,
    barnTimber,
    bx + 0.095,
    0.17,
    bz + 0.22,
  );
  gateLeaf.rotation.y = 0.55;
  m.add(gateLeaf);

  // 3. Стог зимнего сена на деревянном настиле с центральным шестом (справа-сзади)
  m.add(cyl(0.14, 0.14, 0.018, 12, darkWood, 0.24, 0.04, -0.24));
  m.add(cyl(0.115, 0.135, 0.16, 12, hayGold, 0.24, 0.125, -0.24));
  m.add(cone(0.12, 0.125, 12, hayRipe, 0.24, 0.268, -0.24));
  m.add(cyl(0.01, 0.012, 0.34, 8, darkWood, 0.24, 0.2, -0.24));

  // 4. Живая анимация: срубный колодец с воротом и поильной колодой (без пересечения рукояти со стойкой)
  const wellX = 0.27;
  const wellZ = -0.02;
  m.add(cyl(0.066, 0.072, 0.085, 10, lightStone, wellX, 0.072, wellZ));
  m.add(cyl(0.05, 0.05, 0.01, 10, 0x0369a1, wellX, 0.116, wellZ));

  for (const dz of [-0.062, 0.062]) {
    m.add(box(0.018, 0.165, 0.018, darkWood, wellX, 0.18, wellZ + dz));
  }
  m.add(pitchedRoof(0.145, 0.065, 0.165, oakWood, wellX, 0.262, wellZ));

  // Вращающийся ворот колодца (medRotor): барабан внутри стоек, рукоять вынесена за переднюю стойку (z = +0.072..0.105)
  const medRotor = new THREE.Group();
  medRotor.position.set(wellX, 0.2, wellZ);
  const drum = cyl(0.015, 0.015, 0.115, 8, oakWood, 0, 0, 0);
  drum.rotation.x = Math.PI / 2;
  medRotor.add(drum);
  const rope = cyl(0.021, 0.021, 0.045, 8, warmTimber, 0, 0, 0);
  rope.rotation.x = Math.PI / 2;
  medRotor.add(rope);
  // Ось выходит сквозь стойку (z = 0.062) до z = 0.082, откуда идёт кривошип
  const axle = cyl(0.008, 0.008, 0.164, 6, iron, 0, 0, 0);
  axle.rotation.x = Math.PI / 2;
  medRotor.add(axle);
  medRotor.add(box(0.011, 0.034, 0.011, iron, 0, 0.014, 0.082));
  medRotor.add(box(0.011, 0.011, 0.028, warmTimber, 0, 0.028, 0.096));
  m.add(medRotor);

  // Выдолбленная дубовая поильная колода с водой рядом с колодцем
  m.add(box(0.15, 0.052, 0.072, oakWood, 0.15, 0.054, 0.01));
  m.add(box(0.12, 0.01, 0.048, 0x0369a1, 0.15, 0.082, 0.01));

  // 5. Настил стригалей с мешками настриженной шерсти и рулонами овчин (у угла кошары)
  m.add(box(0.16, 0.018, 0.14, darkWood, 0.07, 0.04, -0.26));
  m.add(cyl(0.042, 0.048, 0.105, 8, woolWhite, 0.06, 0.102, -0.28));
  m.add(cyl(0.044, 0.044, 0.011, 8, oakWood, 0.06, 0.13, -0.28));
  const peltRoll = cyl(0.025, 0.025, 0.105, 8, barnTimber, 0.08, 0.072, -0.21);
  peltRoll.rotation.z = Math.PI / 2;
  m.add(peltRoll);

  // 6. Плетень загона, кормушка с сеном и пастуший посох
  m.add(
    fenceBox(
      FENCE_POSTS,
      FENCE_RAILS,
      darkWood,
      oakWood,
      0.03,
      0.14,
      0.09,
      Array.of(0.065, 0.125),
      0.018,
    ),
  );

  m.add(box(0.18, 0.058, 0.078, oakWood, -0.24, 0.055, 0.26));
  m.add(box(0.15, 0.038, 0.058, hayGold, -0.24, 0.092, 0.26));

  m.add(cyl(0.008, 0.01, 0.27, 6, darkWood, -0.34, 0.16, 0.15));
  m.add(box(0.032, 0.012, 0.012, iron, -0.325, 0.29, 0.15));

  addFlock(m, woolWhite);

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
  for (const dx of [-0.38, 0.04]) {
    m.add(box(0.04, 0.32, 0.42, darkBrick, dx, 0.23, -0.19));
  }
  m.add(pitchedRoof(0.52, 0.22, 0.46, steel, -0.17, 0.38, -0.19));
  m.add(box(0.03, 0.03, 0.48, iron, -0.17, 0.6, -0.19));

  m.add(box(0.1, 0.09, 0.025, 0xfef08a, -0.17, 0.46, 0.025, 0xf59e0b));
  m.add(box(0.16, 0.2, 0.028, iron, -0.17, 0.17, 0.015));

  m.add(box(0.28, 0.025, 0.22, 0x78350f, 0.23, 0.04, -0.24));
  for (const [bx, by, bz, col] of [
    [0.17, 0.09, -0.27, woolWhite],
    [0.29, 0.09, -0.27, woolWhite],
    [0.17, 0.09, -0.18, hayGold],
    [0.29, 0.09, -0.18, 0xeab308],
    [0.23, 0.165, -0.23, woolWhite],
  ]) {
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
  for (const [bx, by, bz, col] of [
    [0.23, 0.09, -0.28, woolWhite],
    [0.33, 0.09, -0.28, woolWhite],
    [0.23, 0.09, -0.19, 0xe0f2fe],
    [0.33, 0.09, -0.19, woolWhite],
    [0.28, 0.165, -0.24, woolWhite],
  ]) {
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
  const flock = [
    { x: 0.12, z: 0.16, rot: 0.4, scale: 1.0 },
    { x: -0.06, z: 0.22, rot: -0.6, scale: 1.0 },
    { x: 0.22, z: 0.28, rot: 2.3, scale: 0.95 },
    { x: 0.04, z: 0.29, rot: 0.1, scale: 0.68 },
  ];

  for (const s of flock) {
    const w = 0.14 * s.scale;
    const h = 0.1 * s.scale;
    const d = 0.095 * s.scale;
    const legH = 0.032 * s.scale;
    const bodyY = 0.03 + legH + h * 0.5;

    const sheep = new THREE.Group();
    sheep.position.set(s.x, bodyY, s.z);
    sheep.rotation.y = -s.rot;

    // 4 ножки на траве (чтобы овцы не висели в воздухе)
    for (const lx of [-w * 0.32, w * 0.32]) {
      for (const lz of [-d * 0.3, d * 0.3]) {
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
    // Пушистое руно-туловище и хвостик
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
    // Голова и свисающие ушки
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
    for (const ez of [-0.036, 0.036]) {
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
