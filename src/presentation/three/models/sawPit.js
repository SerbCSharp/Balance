import * as THREE from "three";
import { box, cyl, pitchedRoof } from "../meshPrimitives.js";

/** Двускатная тёсовая крыша навеса с горизонтальными рядами досок параллельно земле */
function buildSawPitClapboardRoof(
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

export function buildSawPit(g) {
  const darkWood = 0x451a03;
  const oakWood = 0x78350f;
  const logBark = 0x92400e;
  const warmTimber = 0xb45309;
  const freshPlank = 0xfef3c7;
  const cutCream = 0xfde68a;
  const sawdust = 0xeab308;
  const earthGround = 0x713f12;
  const lightStone = 0x94a3b8;
  const iron = 0x334155;

  // 1. Земляная площадка двора с гравийной отмосткой (верх на y = 0.028)
  g.add(box(0.88, 0.028, 0.88, earthGround, 0, 0.014, 0));
  g.add(box(0.82, 0.008, 0.82, 0x78716c, 0, 0.032, 0));

  // 2. Углублённая пильная яма с бревенчатым окладом и лежнями
  const pitX = -0.07;
  const pitZ = -0.06;

  // Тёмная глубина ямы (y = 0.036..0.044) и небольшая горка опилок прямо под пилой
  g.add(box(0.5, 0.008, 0.34, 0x0f172a, pitX, 0.04, pitZ));
  g.add(box(0.18, 0.014, 0.14, sawdust, pitX + 0.04, 0.048, pitZ));

  // Два венца дубовых брёвен сруба вокруг ямы (y = 0.036..0.092)
  for (let row = 0; row < 2; row++) {
    const ry = 0.05 + row * 0.028;
    const col = row === 0 ? darkWood : oakWood;

    for (const dz of [-0.185, 0.185]) {
      const sideLog = cyl(0.017, 0.017, 0.56, 8, col, pitX, ry, pitZ + dz);
      sideLog.rotation.z = Math.PI / 2;
      g.add(sideLog);
    }
    for (const dx of [-0.26, 0.26]) {
      const endLog = cyl(0.017, 0.017, 0.41, 8, col, pitX + dx, ry, pitZ);
      endLog.rotation.x = Math.PI / 2;
      g.add(endLog);
    }
  }

  // Продольные мостки верхнего пильщика («top-man») поверх сруба
  for (const dz of [-0.145, 0.145]) {
    g.add(box(0.52, 0.016, 0.062, warmTimber, pitX, 0.096, pitZ + dz));
  }

  // Приставная лестница нижнего пильщика у правого торца ямы (разведена с лежнем)
  for (const lz of [-0.035, 0.035]) {
    const rail = box(
      0.16,
      0.013,
      0.013,
      darkWood,
      pitX + 0.21,
      0.072,
      pitZ + lz,
    );
    rail.rotation.z = -0.58;
    g.add(rail);
  }
  for (let s = 0; s < 3; s++) {
    g.add(
      box(
        0.012,
        0.01,
        0.08,
        oakWood,
        pitX + 0.165 + s * 0.04,
        0.048 + s * 0.025,
        pitZ,
      ),
    );
  }

  // 3. Поперечные дубовые лежни и обтёсанный ствол на пилении
  for (const dx of [-0.23, 0.08]) {
    g.add(box(0.046, 0.038, 0.42, darkWood, dx, 0.123, pitZ));
    g.add(box(0.054, 0.02, 0.14, iron, dx, 0.148, pitZ));
  }

  // Крупное бревно, уложенное на лежни над ямой (r = 0.062, центр на y = 0.20)
  const log = cyl(0.062, 0.062, 0.56, 12, logBark, pitX, 0.2, pitZ);
  log.rotation.z = Math.PI / 2;
  g.add(log);

  const logCore = cyl(0.052, 0.052, 0.572, 12, cutCream, pitX, 0.2, pitZ);
  logCore.rotation.z = Math.PI / 2;
  g.add(logCore);

  // Реалистичный узкий пропил в бревне (без торчащего белого «плавника») + деревянный клин
  g.add(box(0.3, 0.12, 0.01, 0x1e293b, pitX - 0.11, 0.2, pitZ));
  g.add(box(0.034, 0.048, 0.018, darkWood, pitX - 0.18, 0.272, pitZ));

  // 4. Возвратно-поступательное движение продольной пилы (pit saw) вверх-вниз
  const rotor = new THREE.Group();
  rotor.position.set(pitX + 0.045, 0.26, pitZ);

  const sawBlade = box(0.044, 0.33, 0.008, lightStone, 0, -0.02, 0);
  sawBlade.rotation.z = -0.1;
  rotor.add(sawBlade);

  // Верхняя широкая Т-образная рукоять (tiller) и нижняя съёмная колодка (box)
  rotor.add(box(0.022, 0.022, 0.17, darkWood, -0.018, 0.142, 0));
  rotor.add(box(0.038, 0.032, 0.065, oakWood, 0.018, -0.182, 0));

  g.add(rotor);
  g.userData.rotor = rotor;
  g.userData.rotorAxis = "y";
  g.userData.rotorMode = "reciprocating";
  g.userData.rotorAmp = 0.05;

  // 5. Лёгкий открытый навес на брёвнах-стойках с тёсовой крышей (ряды досок параллельно земле)
  for (const dx of [-0.36, 0.22]) {
    for (const dz of [-0.31, 0.19]) {
      g.add(cyl(0.02, 0.024, 0.48, 8, darkWood, dx, 0.268, dz));
    }
    g.add(box(0.03, 0.03, 0.54, darkWood, dx, 0.51, pitZ));
  }

  for (const [bx, rot] of [
    [-0.31, -0.68],
    [0.17, 0.68],
  ]) {
    const brace = box(0.02, 0.13, 0.02, darkWood, bx, 0.46, 0.19);
    brace.rotation.z = rot;
    g.add(brace);
  }

  g.add(
    buildSawPitClapboardRoof(
      0.68,
      0.22,
      0.58,
      warmTimber,
      darkWood,
      darkWood,
      pitX,
      0.525,
      pitZ,
    ),
  );

  // 6. Штабель готовых струганых досок на прокладках (слева спереди)
  g.add(box(0.4, 0.022, 0.16, darkWood, -0.15, 0.039, 0.33));
  for (let row = 0; row < 3; row++) {
    const py = 0.062 + row * 0.036;
    g.add(box(0.38, 0.022, 0.145, freshPlank, -0.15, py, 0.33));
    if (row < 2) {
      g.add(box(0.022, 0.013, 0.155, darkWood, -0.27, py + 0.018, 0.33));
      g.add(box(0.022, 0.013, 0.155, darkWood, -0.03, py + 0.018, 0.33));
    }
  }

  // 7. Запас кругляка на слегах справа + горка опилок с деревянной лопатой
  g.add(box(0.21, 0.02, 0.44, darkWood, 0.335, 0.038, -0.06));
  for (const [lx, ly] of [
    [0.285, 0.09],
    [0.385, 0.09],
    [0.335, 0.162],
  ]) {
    const spareLog = cyl(0.044, 0.044, 0.44, 10, logBark, lx, ly, -0.06);
    spareLog.rotation.x = Math.PI / 2;
    g.add(spareLog);

    const endF = cyl(0.035, 0.035, 0.008, 10, cutCream, lx, ly, 0.162);
    endF.rotation.x = Math.PI / 2;
    g.add(endF);
  }

  // Горка светлых опилок и деревянная лопата плотника (справа спереди)
  g.add(box(0.19, 0.05, 0.14, sawdust, 0.28, 0.053, 0.33));
  g.add(box(0.12, 0.035, 0.09, cutCream, 0.28, 0.09, 0.33));
  g.add(box(0.044, 0.06, 0.012, oakWood, 0.16, 0.062, 0.33));
  const shovel = box(0.015, 0.21, 0.015, warmTimber, 0.16, 0.165, 0.35);
  shovel.rotation.x = 0.24;
  g.add(shovel);

  return 0.82;
}
