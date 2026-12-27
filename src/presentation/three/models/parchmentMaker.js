import * as THREE from "three";
import { box, cyl, pitchedRoof } from "../meshPrimitives.js";

/** Двускатная тёсовая крыша с горизонтальными рядами досок параллельно земле */
function buildParchmentClapboardRoof(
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

function addParchmentWindow(parent, x, y, z, frameColor, shutterColor) {
  parent.add(box(0.092, 0.09, 0.018, frameColor, x, y, z));
  parent.add(box(0.068, 0.066, 0.014, 0xfef08a, x, y, z + 0.005, 0xf59e0b));
  parent.add(box(0.02, 0.08, 0.014, shutterColor, x - 0.054, y, z + 0.004));
  parent.add(box(0.02, 0.08, 0.014, shutterColor, x + 0.054, y, z + 0.004));
}

function addStretchingFrame(
  parent,
  x,
  z,
  rotY,
  skinColor,
  darkWood,
  oakWood,
  ropeColor,
) {
  const frame = new THREE.Group();
  frame.position.set(x, 0, z);
  frame.rotation.y = rotY;

  frame.add(box(0.22, 0.024, 0.09, darkWood, 0, 0.042, 0));
  frame.add(box(0.022, 0.27, 0.022, oakWood, -0.09, 0.175, 0));
  frame.add(box(0.022, 0.27, 0.022, oakWood, 0.09, 0.175, 0));
  frame.add(box(0.22, 0.02, 0.024, oakWood, 0, 0.3, 0));
  frame.add(box(0.22, 0.02, 0.024, oakWood, 0, 0.068, 0));

  // Натянутый лист пергамента и диагональные угловые растяжки к раме
  frame.add(box(0.125, 0.16, 0.01, skinColor, 0, 0.184, 0));
  for (const [cx, cy, rot] of [
    [-0.072, 0.276, -0.78],
    [0.072, 0.276, 0.78],
    [-0.072, 0.092, 0.78],
    [0.072, 0.092, -0.78],
  ]) {
    const tie = box(0.028, 0.009, 0.011, ropeColor, cx, cy, 0);
    tie.rotation.z = rot;
    frame.add(tie);
  }

  parent.add(frame);
}

export function buildParchmentMaker(g) {
  const darkWood = 0x451a03;
  const oakWood = 0x78350f;
  const warmTimber = 0x92400e;
  const plankGold = 0xb45309;
  const roofShingle = 0x7c2d12;
  const parchmentCream = 0xfef3c7;
  const parchmentGold = 0xfde68a;
  const rawHide = 0x92400e;
  const stone = 0x64748b;
  const darkStone = 0x475569;
  const lightStone = 0x94a3b8;
  const wallStone = 0xe2e8f0;
  const iron = 0x1e293b;

  // 1. Мощёный монастырский/ремесленный дворик с каменным поребриком
  g.add(box(0.9, 0.03, 0.9, lightStone, 0, 0.015, 0));
  g.add(box(0.84, 0.01, 0.84, 0xcbd5e1, 0, 0.035, 0));

  // 2. Одноэтажная каменная мастерская пергаментщика (в едином стиле со скрипторием)
  const hx = -0.15;
  const hz = -0.15;
  const hw = 0.48;
  const hd = 0.42;
  const frontZ = hz + hd / 2;

  // Каменный цоколь с контрфорсами (y = 0.04..0.14)
  g.add(box(hw + 0.02, 0.1, hd + 0.02, stone, hx, 0.09, hz));
  for (const dx of [hx - hw / 2, hx + hw / 2]) {
    for (const dz of [hz - hd / 2, hz + hd / 2]) {
      g.add(box(0.044, 0.105, 0.05, darkStone, dx, 0.092, dz));
    }
  }
  g.add(box(hw + 0.038, 0.02, hd + 0.038, lightStone, hx, 0.15, hz));

  // Светлые каменные стены мастерской с угловыми рустами (y = 0.16..0.41)
  g.add(box(hw, 0.25, hd, wallStone, hx, 0.285, hz));
  for (const dx of [hx - hw / 2 + 0.008, hx + hw / 2 - 0.008]) {
    for (const dz of [hz - hd / 2 + 0.008, hz + hd / 2 - 0.008]) {
      g.add(box(0.03, 0.252, 0.03, lightStone, dx, 0.286, dz));
    }
  }
  g.add(box(hw + 0.024, 0.022, hd + 0.024, darkWood, hx, 0.418, hz));

  // Крутая тёсовая крыша с горизонтальными рядами досок, причелинами и слуховым окошком
  g.add(
    buildParchmentClapboardRoof(
      hw + 0.1,
      0.28,
      hd + 0.08,
      roofShingle,
      darkWood,
      darkWood,
      hx,
      0.43,
      hz,
    ),
  );

  for (const [sx, rot] of [
    [-0.145, 0.78],
    [0.145, -0.78],
  ]) {
    const barge = box(
      0.39,
      0.022,
      0.024,
      darkWood,
      hx + sx,
      0.572,
      frontZ + 0.042,
    );
    barge.rotation.z = rot;
    g.add(barge);
  }

  g.add(box(0.072, 0.072, 0.016, darkWood, hx, 0.53, frontZ + 0.042));
  g.add(box(0.05, 0.05, 0.014, oakWood, hx, 0.53, frontZ + 0.047));

  // Каменный дымоход очага для варки мездрового клея
  const chimX = hx - 0.14;
  const chimZ = hz - 0.11;
  g.add(box(0.095, 0.24, 0.095, stone, chimX, 0.59, chimZ));
  g.add(box(0.12, 0.024, 0.12, lightStone, chimX, 0.72, chimZ));
  g.add(box(0.062, 0.01, 0.062, 0x0f172a, chimX, 0.734, chimZ));

  // Дверь мастерской с каменной ступенькой и окно со ставнями
  g.add(box(0.15, 0.032, 0.08, lightStone, -0.25, 0.05, 0.1));
  g.add(box(0.115, 0.21, 0.018, darkWood, -0.25, 0.255, frontZ + 0.016));
  g.add(box(0.095, 0.195, 0.014, oakWood, -0.25, 0.255, frontZ + 0.021));
  for (const hy of [0.2, 0.31]) {
    g.add(box(0.088, 0.013, 0.014, iron, -0.25, hy, frontZ + 0.026));
  }

  addParchmentWindow(g, -0.03, 0.285, frontZ + 0.008, darkWood, plankGold);

  // 3. Дубовый чан золения шкур и колода-кобылка для мездрения (разведены по Z без пересечений)
  g.add(cyl(0.082, 0.074, 0.14, 10, oakWood, 0.26, 0.105, -0.25));
  for (const hy of [0.07, 0.135]) {
    g.add(cyl(0.084, 0.084, 0.012, 10, iron, 0.26, hy, -0.25));
  }
  g.add(cyl(0.07, 0.07, 0.008, 10, 0xe2e8f0, 0.26, 0.178, -0.25));

  g.add(box(0.024, 0.14, 0.024, darkWood, 0.26, 0.105, 0.01));
  const beamLog = cyl(0.03, 0.034, 0.2, 10, oakWood, 0.26, 0.115, -0.05);
  beamLog.rotation.x = 0.85;
  g.add(beamLog);
  const drapedHide = box(0.08, 0.012, 0.12, rawHide, 0.26, 0.136, -0.04);
  drapedHide.rotation.x = 0.85;
  g.add(drapedHide);

  // 4. Рамы-пяльцы с растянутым пергаментом
  addStretchingFrame(
    g,
    -0.28,
    0.29,
    0.22,
    parchmentCream,
    darkWood,
    oakWood,
    warmTimber,
  );
  addStretchingFrame(
    g,
    0.31,
    0.15,
    -1.25,
    parchmentGold,
    darkWood,
    oakWood,
    warmTimber,
  );

  // 5. Живая анимация: меловой жёрнов-тёрка на переднем правом плане
  const millX = 0.27;
  const millZ = 0.32;
  g.add(cyl(0.072, 0.08, 0.085, 12, oakWood, millX, 0.075, millZ));
  g.add(cyl(0.075, 0.075, 0.022, 12, lightStone, millX, 0.128, millZ));

  const rotor = new THREE.Group();
  rotor.position.set(millX, 0.154, millZ);
  rotor.add(cyl(0.07, 0.07, 0.024, 12, 0xe2e8f0, 0, 0, 0));
  rotor.add(cyl(0.015, 0.015, 0.03, 8, iron, 0, 0.005, 0));
  rotor.add(cyl(0.01, 0.012, 0.09, 6, warmTimber, 0.046, 0.048, 0));
  g.add(rotor);
  g.userData.rotor = rotor;
  g.userData.rotorAxis = "y";

  // 6. Стол приёмки шкур и готовые свитки пергамента (по центру спереди)
  g.add(box(0.24, 0.075, 0.15, oakWood, 0.01, 0.072, 0.3));
  g.add(box(0.26, 0.018, 0.17, darkWood, 0.01, 0.118, 0.3));

  g.add(box(0.095, 0.04, 0.11, rawHide, -0.055, 0.145, 0.3));
  for (const [sx, sy] of [
    [0.04, 0.142],
    [0.08, 0.142],
    [0.06, 0.172],
  ]) {
    const scroll = cyl(0.017, 0.017, 0.12, 8, parchmentCream, sx, sy, 0.3);
    scroll.rotation.z = Math.PI / 2;
    g.add(scroll);
  }

  g.userData.chimneys = [{ x: chimX, y: 0.76, z: chimZ, color: "light" }];

  return 0.8;
}
