import * as THREE from "three";
import {
  box,
  cyl,
  cone,
  pitchedRoof,
  romanArch,
  solidArchGlow,
} from "../meshPrimitives.js";

/** Двускатная тёсовая крыша кузницы с горизонтальными рядами досок параллельно земле */
function buildBlacksmithClapboardRoof(
  spanX,
  height,
  lengthZ,
  roofColor,
  boardTrimColor,
  ridgeColor,
  x,
  y,
  z,
) {
  const roof = new THREE.Group();
  roof.position.set(x, y, z);

  roof.add(pitchedRoof(spanX, height, lengthZ, roofColor, 0, 0, 0));
  roof.add(box(0.02, 0.018, lengthZ + 0.016, ridgeColor, 0, height + 0.005, 0));

  const halfSpan = spanX / 2;
  const slopeLen = Math.hypot(halfSpan, height);
  const slopeAngle = Math.atan2(height, halfSpan);
  const nx = height / slopeLen;
  const ny = halfSpan / slopeLen;
  const normalOffset = 0.008;

  const rows = 4;
  for (let i = 1; i <= rows; i++) {
    const t = i / (rows + 1);
    const baseRx = halfSpan * t;
    const baseRy = height * (1 - t);

    for (const side of [-1, 1]) {
      const board = box(
        0.011,
        0.011,
        lengthZ + 0.008,
        boardTrimColor,
        side * (baseRx + nx * normalOffset),
        baseRy + ny * normalOffset,
        0,
      );
      board.rotation.z = -side * slopeAngle;
      roof.add(board);
    }
  }

  return roof;
}

function buildMedievalBlacksmith() {
  const m = new THREE.Group();
  const darkWood = 0x451a03;
  const oakWood = 0x78350f;
  const warmTimber = 0x92400e;
  const roofShingle = 0x7c2d12;
  const stoneWall = 0x64748b;
  const stoneDark = 0x475569;
  const stoneLight = 0x94a3b8;
  const sootGround = 0x57534e;
  const fireOrange = 0xf97316;
  const fireGold = 0xfef08a;
  const iron = 0x1e293b;
  const steel = 0x475569;

  // 1. Утоптанный шлаково-земляной двор кузницы (верх на y = 0.035)
  m.add(box(0.9, 0.03, 0.9, sootGround, 0, 0.015, 0));
  m.add(box(0.82, 0.01, 0.82, 0x78716c, 0, 0.035, 0));

  // 2. Полуоткрытая бревенчато-каменная кузница под крутой тёсовой крышей (слева-сзади)
  const bx = -0.14;
  const bz = -0.12;
  const bw = 0.5;
  const bd = 0.48;
  const frontZ = bz + bd / 2;

  // Каменный цоколь с контрфорсами (y = 0.04..0.14)
  m.add(box(bw + 0.02, 0.1, bd + 0.02, stoneWall, bx, 0.09, bz));
  for (const dx of [bx - bw / 2, bx + bw / 2]) {
    for (const dz of [bz - bd / 2, bz + bd / 2]) {
      m.add(box(0.044, 0.105, 0.05, stoneDark, dx, 0.092, dz));
    }
  }

  // Задняя и левая глухие каменные стены + передние дубовые столбы навеса (без наложения на левую стену)
  m.add(box(bw, 0.28, 0.045, stoneWall, bx, 0.28, bz - bd / 2 + 0.022));
  m.add(
    box(
      0.045,
      0.28,
      bd - 0.045,
      stoneDark,
      bx - bw / 2 + 0.022,
      0.28,
      bz + 0.0225,
    ),
  );
  for (const dx of [bx + 0.02, bx + bw / 2 - 0.02]) {
    m.add(box(0.032, 0.28, 0.032, darkWood, dx, 0.28, frontZ - 0.016));
  }
  m.add(box(bw + 0.024, 0.024, bd + 0.024, darkWood, bx, 0.428, bz));

  // Крутая тёсовая крыша с горизонтальными рядами досок и причелинами (y = 0.44)
  m.add(
    buildBlacksmithClapboardRoof(
      bw + 0.1,
      0.29,
      bd + 0.08,
      roofShingle,
      darkWood,
      darkWood,
      bx,
      0.44,
      bz,
    ),
  );

  for (const [sx, rot] of [
    [-0.155, 0.78],
    [0.155, -0.78],
  ]) {
    const barge = box(
      0.41,
      0.022,
      0.024,
      darkWood,
      bx + sx,
      0.588,
      frontZ + 0.042,
    );
    barge.rotation.z = rot;
    m.add(barge);
  }

  // 3. Каменный кузнечный горн с арочным зевом, дутьевыми мехами и высокой трубой (внутри слева)
  const fx = -0.22;
  const fz = -0.15;
  const forgeFrontZ = fz + 0.12;

  m.add(box(0.24, 0.15, 0.24, stoneDark, fx, 0.115, fz));
  m.add(box(0.26, 0.024, 0.26, stoneLight, fx, 0.195, fz));

  // Каменный вытяжной зонт над горном и дымовая труба, выходящая сквозь крышу
  m.add(box(0.24, 0.18, 0.22, stoneWall, fx, 0.365, fz));
  m.add(box(0.16, 0.34, 0.16, stoneDark, fx, 0.625, fz));
  m.add(box(0.19, 0.028, 0.19, stoneLight, fx, 0.805, fz));
  m.add(box(0.11, 0.01, 0.11, 0x0f172a, fx, 0.822, fz));

  // Арочное устье горна с единым бесшовным пламенем
  for (const px of [fx - 0.062, fx + 0.062]) {
    m.add(box(0.022, 0.064, 0.036, stoneDark, px, 0.238, forgeFrontZ));
  }
  m.add(
    romanArch(
      0.051,
      0.022,
      0.036,
      stoneWall,
      fx,
      0.27,
      forgeFrontZ,
      stoneLight,
    ),
  );
  m.add(
    solidArchGlow(
      0.05,
      0.064,
      0.028,
      fireOrange,
      fireGold,
      fx,
      0.207,
      forgeFrontZ + 0.002,
      0.55,
    ),
  );

  // Кожаные клиновидные меха справа от горна
  m.add(box(0.13, 0.05, 0.12, oakWood, fx + 0.19, 0.145, fz));
  m.add(box(0.11, 0.032, 0.1, warmTimber, fx + 0.19, 0.182, fz));
  m.add(box(0.13, 0.014, 0.12, darkWood, fx + 0.19, 0.204, fz));

  // 4. Двурогая наковальня на окованной дубовой колоде с раскалённой полосой и молотом (по центру спереди)
  const ax = 0.04;
  const az = 0.22;
  m.add(cyl(0.08, 0.09, 0.135, 10, oakWood, ax, 0.105, az));
  m.add(cyl(0.084, 0.084, 0.013, 10, iron, ax, 0.072, az));
  m.add(cyl(0.084, 0.084, 0.013, 10, iron, ax, 0.142, az));

  // Наковальня: лапы, талия, лицо и конический рог
  m.add(box(0.11, 0.024, 0.075, iron, ax, 0.184, az));
  m.add(box(0.068, 0.036, 0.048, steel, ax, 0.214, az));
  m.add(box(0.145, 0.034, 0.058, iron, ax, 0.248, az));
  const horn = cone(0.026, 0.07, 10, steel, ax + 0.1, 0.248, az);
  horn.rotation.z = -Math.PI / 2;
  m.add(horn);

  // Раскалённая железная полоса на лице наковальни и молот-ручник рядом
  m.add(box(0.085, 0.012, 0.022, fireOrange, ax - 0.01, 0.271, az, fireGold));
  m.add(box(0.082, 0.01, 0.01, darkWood, ax - 0.02, 0.272, az + 0.02));
  m.add(box(0.022, 0.02, 0.034, iron, ax + 0.012, 0.276, az + 0.02));

  // 5. Дубовая кадка закалки с водой (слева спереди)
  m.add(cyl(0.056, 0.05, 0.125, 10, oakWood, -0.22, 0.098, 0.24));
  for (const hy of [0.068, 0.132]) {
    m.add(cyl(0.058, 0.058, 0.012, 10, iron, -0.22, hy, 0.24));
  }
  m.add(cyl(0.048, 0.048, 0.008, 10, 0x0369a1, -0.22, 0.162, 0.24));

  // Стойка с готовыми коваными изделиями (подковы, топоры и щиты у правого края кузницы)
  m.add(box(0.16, 0.018, 0.11, darkWood, 0.27, 0.045, -0.04));
  for (const dx of [0.21, 0.33]) {
    m.add(box(0.018, 0.21, 0.018, darkWood, dx, 0.15, -0.04));
  }
  m.add(box(0.15, 0.016, 0.016, darkWood, 0.27, 0.24, -0.04));
  m.add(box(0.028, 0.075, 0.008, steel, 0.24, 0.19, -0.04));
  m.add(box(0.024, 0.065, 0.008, iron, 0.3, 0.195, -0.04));

  // 6. Живая анимация: точильный круг на деревянной станине (с чистым зазором над тумбой)
  const grindX = 0.31;
  const grindZ = 0.28;
  m.add(box(0.13, 0.085, 0.09, oakWood, grindX, 0.078, grindZ));
  for (const sx of [grindX - 0.052, grindX + 0.052]) {
    m.add(box(0.018, 0.095, 0.024, darkWood, sx, 0.163, grindZ));
  }

  const medRotor = new THREE.Group();
  medRotor.position.set(grindX, 0.198, grindZ);
  const grindDisc = cyl(0.072, 0.072, 0.024, 16, stoneLight, 0, 0, 0);
  grindDisc.rotation.z = Math.PI / 2;
  medRotor.add(grindDisc);
  const grindAxle = cyl(0.011, 0.011, 0.16, 8, iron, 0.01, 0, 0);
  grindAxle.rotation.z = Math.PI / 2;
  medRotor.add(grindAxle);
  medRotor.add(box(0.012, 0.042, 0.012, iron, 0.084, 0.016, 0));
  medRotor.add(box(0.034, 0.013, 0.013, warmTimber, 0.107, 0.031, 0));
  m.add(medRotor);

  // Закром с древесным углём у входа в кузницу
  m.add(box(0.15, 0.075, 0.13, oakWood, -0.35, 0.072, 0.28));
  m.add(box(0.125, 0.035, 0.105, iron, -0.35, 0.115, 0.28));

  return { group: m, rotor: medRotor };
}

function buildIndustrialBlacksmith() {
  const m = new THREE.Group();
  const brick = 0x991b1b;
  const darkBrick = 0x7f1d1d;
  const stone = 0x64748b;
  const steel = 0x334155;
  const iron = 0x1e293b;
  const brass = 0xd97706;
  const fireOrange = 0xf97316;
  const fireGold = 0xfef08a;

  m.add(box(0.88, 0.03, 0.88, stone, 0, 0.015, 0));
  m.add(box(0.82, 0.06, 0.78, 0x475569, 0, 0.055, -0.02));

  m.add(box(0.62, 0.44, 0.56, brick, -0.1, 0.3, -0.1));
  for (const dx of [-0.39, -0.1, 0.19]) {
    m.add(box(0.045, 0.46, 0.59, darkBrick, dx, 0.3, -0.1));
  }
  m.add(pitchedRoof(0.68, 0.24, 0.62, steel, -0.1, 0.52, -0.1));
  m.add(box(0.32, 0.06, 0.16, iron, -0.1, 0.76, -0.1));
  m.add(pitchedRoof(0.36, 0.05, 0.18, 0x94a3b8, -0.1, 0.79, -0.1));

  m.add(box(0.24, 0.25, 0.03, iron, -0.22, 0.21, 0.185));
  m.add(box(0.16, 0.17, 0.025, fireOrange, -0.22, 0.19, 0.195, fireGold));
  for (const dx of [0.02, 0.14]) {
    m.add(box(0.08, 0.12, 0.025, 0xfef08a, dx, 0.34, 0.185, 0xf59e0b));
  }

  m.add(box(0.18, 0.34, 0.18, darkBrick, 0.31, 0.25, -0.24));
  m.add(cyl(0.045, 0.065, 0.72, 10, brick, 0.31, 0.76, -0.24));
  m.add(cyl(0.07, 0.07, 0.03, 10, iron, 0.31, 1.12, -0.24));

  m.add(box(0.04, 0.34, 0.04, steel, 0.26, 0.25, 0.08));
  m.add(box(0.04, 0.34, 0.04, steel, 0.38, 0.25, 0.08));
  m.add(box(0.18, 0.05, 0.08, iron, 0.32, 0.42, 0.08));
  m.add(box(0.11, 0.08, 0.07, steel, 0.32, 0.12, 0.08));
  m.add(box(0.07, 0.08, 0.06, brass, 0.32, 0.26, 0.08));

  m.add(cyl(0.07, 0.075, 0.12, 10, 0x78350f, -0.12, 0.14, 0.3));
  m.add(box(0.15, 0.05, 0.06, iron, -0.12, 0.22, 0.3));
  m.add(box(0.09, 0.015, 0.03, fireOrange, -0.12, 0.25, 0.3, fireGold));

  const indRotor = new THREE.Group();
  indRotor.position.set(0.16, 0.21, 0.31);
  const fly = cyl(0.085, 0.085, 0.02, 14, iron, 0, 0, 0);
  fly.rotation.z = Math.PI / 2;
  indRotor.add(fly);
  indRotor.add(box(0.024, 0.15, 0.02, brass, 0, 0, 0));
  indRotor.add(box(0.024, 0.02, 0.15, brass, 0, 0, 0));
  m.add(indRotor);
  m.add(box(0.05, 0.14, 0.07, steel, 0.12, 0.15, 0.31));

  return { group: m, rotor: indRotor };
}

function buildModernBlacksmith() {
  const m = new THREE.Group();
  const concrete = 0x64748b;
  const wallLight = 0xf8fafc;
  const accentBlue = 0x0284c7;
  const steel = 0x334155;
  const iron = 0x1e293b;
  const amber = 0xf59e0b;

  m.add(box(0.88, 0.03, 0.88, concrete, 0, 0.015, 0));
  m.add(box(0.82, 0.05, 0.78, 0x94a3b8, 0, 0.05, -0.02));
  m.add(box(0.64, 0.46, 0.58, wallLight, -0.09, 0.3, -0.1));
  m.add(box(0.66, 0.04, 0.6, accentBlue, -0.09, 0.52, -0.1));
  for (const dx of [-0.39, -0.09, 0.21]) {
    m.add(box(0.03, 0.48, 0.62, steel, dx, 0.3, -0.1));
  }
  m.add(pitchedRoof(0.7, 0.16, 0.64, steel, -0.09, 0.54, -0.1));
  m.add(box(0.28, 0.12, 0.025, 0xbae6fd, -0.2, 0.36, 0.195, 0x38bdf8));
  m.add(box(0.22, 0.26, 0.03, iron, 0.08, 0.2, 0.195));
  m.add(box(0.24, 0.025, 0.035, amber, 0.08, 0.34, 0.195));
  m.add(cyl(0.05, 0.06, 0.52, 12, steel, 0.32, 0.33, -0.22));
  m.add(cyl(0.058, 0.058, 0.025, 12, accentBlue, 0.32, 0.58, -0.22));
  m.add(box(0.18, 0.24, 0.16, accentBlue, 0.32, 0.19, 0.06));
  m.add(box(0.14, 0.11, 0.02, 0x0f172a, 0.32, 0.23, 0.145));
  m.add(box(0.11, 0.06, 0.024, 0x38bdf8, 0.32, 0.24, 0.15, 0x0284c7));
  m.add(box(0.11, 0.04, 0.11, iron, -0.14, 0.09, 0.31));
  const arm1 = box(0.035, 0.15, 0.035, amber, -0.14, 0.17, 0.31);
  arm1.rotation.z = -0.35;
  m.add(arm1);
  const arm2 = box(0.028, 0.13, 0.028, wallLight, -0.09, 0.26, 0.31);
  arm2.rotation.z = 0.65;
  m.add(arm2);
  m.add(box(0.13, 0.07, 0.11, steel, 0.03, 0.11, 0.31));
  m.add(box(0.07, 0.015, 0.05, 0x38bdf8, 0.03, 0.15, 0.31, 0x0284c7));
  return m;
}
export function buildBlacksmith(g) {
  const med = buildMedievalBlacksmith();
  const ind = buildIndustrialBlacksmith();
  const mod = buildModernBlacksmith();
  ind.group.visible = false;
  mod.visible = false;
  const rotor = new THREE.Group();
  rotor.position.set(0, 0, 0);
  rotor.userData.subRotors = Array.of(med.rotor, ind.rotor);
  g.add(rotor);
  g.userData.rotor = rotor;
  g.userData.rotorAxis = "x";
  g.add(med.group, ind.group, mod);
  g.userData.eraModels = {
    medieval: med.group,
    industrial: ind.group,
    modern: mod,
  };
  g.userData.eraChimneys = {
    medieval: [{ x: -0.22, y: 0.85, z: -0.15, color: "dark" }],
    industrial: [{ x: 0.31, y: 1.16, z: -0.24, color: "dark" }],
    modern: [{ x: 0.32, y: 0.62, z: -0.22, color: "light" }],
  };
  g.userData.eraSparks = {
    medieval: [{ x: 0.03, y: 0.28, z: 0.22, spread: 0.03, height: 0.18 }],
    industrial: [{ x: -0.22, y: 0.22, z: 0.21, spread: 0.04, height: 0.25 }],
    modern: Array.of(),
  };
  g.userData.chimneys = g.userData.eraChimneys.medieval;
  g.userData.sparks = g.userData.eraSparks.medieval;
  return 1.18;
}
