import * as THREE from "three";
import { box, cyl, pitchedRoof } from "../meshPrimitives.js";

function addParchmentShutterWindow(parent, x, y, z, frameColor, shutterColor) {
  parent.add(box(0.11, 0.11, 0.022, frameColor, x, y, z));
  parent.add(box(0.086, 0.086, 0.026, 0xfef08a, x, y, z + 0.002, 0xf59e0b));
  parent.add(box(0.022, 0.095, 0.024, shutterColor, x - 0.06, y, z + 0.002));
  parent.add(box(0.022, 0.095, 0.024, shutterColor, x + 0.06, y, z + 0.002));
}

function addStretchingFrame(parent, x, z, rotY, skinColor, darkWood, oakWood, ropeColor) {
  const frame = new THREE.Group();
  frame.position.set(x, 0, z);
  frame.rotation.y = rotY;

  frame.add(box(0.22, 0.024, 0.09, darkWood, 0, 0.042, 0));
  frame.add(box(0.022, 0.27, 0.022, oakWood, -0.09, 0.175, 0));
  frame.add(box(0.022, 0.27, 0.022, oakWood, 0.09, 0.175, 0));
  frame.add(box(0.22, 0.02, 0.024, oakWood, 0, 0.3, 0));
  frame.add(box(0.22, 0.02, 0.024, oakWood, 0, 0.068, 0));

  // Натянутый лист пергамента и угловые растяжки-бечёвки
  frame.add(box(0.13, 0.165, 0.01, skinColor, 0, 0.184, 0));
  for (const [cx, cy] of [
    [-0.072, 0.275],
    [0.072, 0.275],
    [-0.072, 0.092],
    [0.072, 0.092],
  ]) {
    frame.add(box(0.022, 0.01, 0.012, ropeColor, cx, cy, 0));
  }

  parent.add(frame);
}

export function buildParchmentMaker(g) {
  const darkWood = 0x451a03;
  const oakWood = 0x78350f;
  const warmTimber = 0x92400e;
  const plankGold = 0xb45309;
  const lightWall = 0xf8fafc;
  const roofAmber = 0xd97706;
  const roofDark = 0xb45309;
  const parchmentCream = 0xfef3c7;
  const parchmentGold = 0xfde68a;
  const rawHide = 0x92400e;
  const stone = 0x64748b;
  const lightStone = 0x94a3b8;
  const iron = 0x1e293b;

  // 1. Мощёный дворик с каменным поребриком
  g.add(box(0.9, 0.03, 0.9, lightStone, 0, 0.015, 0));
  g.add(box(0.84, 0.01, 0.84, 0xcbd5e1, 0, 0.035, 0));

  // 2. Фахверковая мастерская пергаментщика (слева-сзади)
  const hx = -0.15;
  const hz = -0.15;

  g.add(box(0.52, 0.08, 0.44, stone, hx, 0.075, hz));
  g.add(box(0.48, 0.34, 0.4, lightWall, hx, 0.285, hz));

  // Фахверковые балки и стойки
  g.add(box(0.505, 0.032, 0.425, darkWood, hx, 0.28, hz));
  g.add(box(0.505, 0.032, 0.425, darkWood, hx, 0.445, hz));
  for (const dx of [-0.385, -0.15, 0.085]) {
    for (const dz of [-0.345, 0.045]) {
      g.add(box(0.032, 0.35, 0.032, darkWood, dx, 0.285, dz));
    }
  }

  // Двускатная янтарно-черепичная крыша с причелинами, слуховым окном и трубой
  g.add(pitchedRoof(0.58, 0.28, 0.48, roofAmber, hx, 0.455, hz));
  g.add(box(0.036, 0.036, 0.5, darkWood, hx, 0.735, hz));

  for (const [sx, rot] of [
    [-0.145, 0.76],
    [0.145, -0.76],
  ]) {
    const barge = box(0.39, 0.022, 0.026, darkWood, hx + sx, 0.595, hz + 0.234);
    barge.rotation.z = rot;
    g.add(barge);
  }

  // Чердачное окошко на переднем фронтоне
  g.add(box(0.072, 0.072, 0.022, darkWood, hx, 0.555, hz + 0.234));
  g.add(box(0.05, 0.05, 0.026, oakWood, hx, 0.555, hz + 0.236));

  // Боковая люкарна на правом скате крыши (оживляет длинный скат)
  g.add(box(0.11, 0.1, 0.12, lightWall, hx + 0.11, 0.54, hz - 0.04));
  const sideDormerRoof = pitchedRoof(0.14, 0.065, 0.13, roofDark, hx + 0.11, 0.59, hz - 0.04);
  sideDormerRoof.rotation.y = Math.PI / 2;
  g.add(sideDormerRoof);
  g.add(box(0.022, 0.052, 0.052, 0xfef08a, hx + 0.166, 0.54, hz - 0.04, 0xf59e0b));

  // Каменный дымоход очага для варки мездрового клея
  g.add(box(0.095, 0.26, 0.095, stone, hx - 0.14, 0.64, hz - 0.1));
  g.add(box(0.12, 0.026, 0.12, lightStone, hx - 0.14, 0.78, hz - 0.1));

  // Дверь мастерской с каменной ступенькой, козырьком и цеховой вывеской-свитком
  g.add(box(0.16, 0.032, 0.08, lightStone, -0.25, 0.05, 0.1));
  g.add(box(0.12, 0.22, 0.025, oakWood, -0.25, 0.215, 0.055));
  for (const hy of [0.165, 0.265]) {
    g.add(box(0.1, 0.014, 0.03, iron, -0.25, hy, 0.057));
  }
  const doorCanopy = box(0.17, 0.022, 0.1, roofDark, -0.25, 0.34, 0.095);
  doorCanopy.rotation.x = 0.24;
  g.add(doorCanopy);

  // Цеховая вывеска пергаментщика на кованом кронштейне слева
  m_addSign(g, -0.37, 0.38, 0.11, iron, parchmentGold, oakWood);

  // Окно со ставнями без крестов
  addParchmentShutterWindow(g, -0.03, 0.34, 0.055, darkWood, plankGold);

  // 3. Дубовый чан золения шкур и наклонная колода-кобылка для мездрения (у правой стены)
  g.add(cyl(0.082, 0.074, 0.14, 10, oakWood, 0.26, 0.105, -0.24));
  for (const hy of [0.07, 0.135]) {
    g.add(cyl(0.084, 0.084, 0.012, 10, iron, 0.26, hy, -0.24));
  }
  g.add(cyl(0.07, 0.07, 0.008, 10, 0xe2e8f0, 0.26, 0.178, -0.24));

  // Колода для мездрения шкур рядом с чаном
  g.add(box(0.024, 0.14, 0.024, darkWood, 0.26, 0.105, -0.03));
  const beamLog = cyl(0.03, 0.034, 0.2, 10, oakWood, 0.26, 0.115, -0.09);
  beamLog.rotation.x = 0.85;
  g.add(beamLog);
  const drapedHide = box(0.08, 0.012, 0.12, rawHide, 0.26, 0.136, -0.08);
  drapedHide.rotation.x = 0.85;
  g.add(drapedHide);

  // 4. Рамы-пяльцы с растянутым пергаментом (развёрнуты так, чтобы не загораживать вход)
  addStretchingFrame(g, -0.28, 0.29, 0.22, parchmentCream, darkWood, oakWood, warmTimber);
  addStretchingFrame(g, 0.31, 0.12, -1.25, parchmentGold, darkWood, oakWood, warmTimber);

  // 5. Живая анимация: меловой жёрнов-тёрка на переднем правом плане (хорошо виден!)
  const millX = 0.27;
  const millZ = 0.31;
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

  g.userData.chimneys = [{ x: hx - 0.14, y: 0.81, z: hz - 0.1, color: "light" }];

  return 0.86;
}

function m_addSign(g, x, y, z, iron, parchmentGold, oakWood) {
  g.add(box(0.11, 0.015, 0.015, iron, x, y + 0.04, z));
  const signScroll = cyl(0.024, 0.024, 0.075, 8, parchmentGold, x - 0.01, y - 0.015, z + 0.035);
  g.add(signScroll);
  g.add(cyl(0.027, 0.027, 0.012, 8, oakWood, x - 0.01, y - 0.015, z + 0.035));
}
