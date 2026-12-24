import * as THREE from "three";
import { box, cyl, pitchedRoof } from "../meshPrimitives.js";

function buildMedievalPaperMill() {
  // Архитектура II эпохи (Ренессанс — Итальянская бумажная мельница Cartiera XVI века)
  const m = new THREE.Group();
  const stone = 0x64748b;
  const darkStone = 0x475569;
  const lightStone = 0x94a3b8;
  const travertine = 0xcbd5e1;
  const darkWood = 0x451a03;
  const oakWood = 0x78350f;
  const warmTimber = 0x92400e;
  const limePlaster = 0xfef3c7;
  const coppiTile = 0x9a3412;
  const paperWhite = 0xffffff;
  const paperCream = 0xf8fafc;
  const ragBlue = 0x3b82f6;
  const ragRed = 0xdc2626;
  const iron = 0x1e293b;

  // 1. Булыжный двор бумажной мельницы с поребриком (верх y = 0.04)
  m.add(box(0.9, 0.03, 0.9, darkStone, 0, 0.015, 0));
  m.add(box(0.84, 0.01, 0.84, lightStone, 0, 0.035, 0));

  // 2. Двухэтажный каменный корпус cartiera с открытым сушильным чердаком spanditoio (по центру-сзади)
  const hx = 0.05;
  const hz = -0.17;

  // Каменный цоколь и первый черпально-прессовый этаж (y = 0.04..0.32)
  m.add(box(0.56, 0.06, 0.4, darkStone, hx, 0.065, hz));
  m.add(box(0.52, 0.23, 0.36, limePlaster, hx, 0.21, hz));

  // Угловые дубовые стойки выступают на 0.003 за плоскость штукатурки (без Z-fighting)
  for (const dx of [hx - 0.245, hx + 0.245]) {
    for (const dz of [hz - 0.165, hz + 0.165]) {
      m.add(box(0.036, 0.24, 0.036, darkWood, dx, 0.21, dz));
    }
  }

  m.add(box(0.55, 0.026, 0.39, travertine, hx, 0.335, hz));

  // Окованная дверь и два окна первого этажа (без крестов)
  m.add(box(0.11, 0.19, 0.024, oakWood, hx - 0.14, 0.19, hz + 0.182));
  for (const hy of [0.14, 0.24]) {
    m.add(box(0.095, 0.012, 0.028, iron, hx - 0.14, hy, hz + 0.184));
  }
  for (const wx of [hx + 0.03, hx + 0.17]) {
    m.add(box(0.088, 0.09, 0.022, travertine, wx, 0.215, hz + 0.182));
    m.add(box(0.066, 0.068, 0.026, 0xfef08a, wx, 0.215, hz + 0.185, 0xf59e0b));
  }

  // Верхний открытый проветриваемый сушильный этаж (spanditoio) с решётчатыми окнами и свисающими листами бумаги!
  m.add(box(0.51, 0.19, 0.35, warmTimber, hx, 0.442, hz));
  m.add(box(0.54, 0.024, 0.38, darkWood, hx, 0.548, hz));
  for (const sx of [hx - 0.24, hx - 0.08, hx + 0.08, hx + 0.24]) {
    m.add(box(0.026, 0.2, 0.365, darkWood, sx, 0.442, hz));
  }
  // Внутри сушильных проёмов видны развешанные листы белой бумаги
  for (const px of [hx - 0.16, hx, hx + 0.16]) {
    m.add(box(0.11, 0.13, 0.014, paperWhite, px, 0.445, hz + 0.174));
  }

  // Терракотовая кровля coppi с глубоким выносом на деревянных консолях
  m.add(pitchedRoof(0.6, 0.22, 0.44, coppiTile, hx, 0.56, hz));
  m.add(box(0.032, 0.032, 0.46, darkWood, hx, 0.78, hz));
  for (const cx of [hx - 0.21, hx - 0.07, hx + 0.07, hx + 0.21]) {
    m.add(box(0.02, 0.028, 0.055, darkWood, cx, 0.546, hz + 0.19));
  }

  // 3. Живая анимация: водяное колесо, акведук и кулачковый вал тряпичной мельницы (слева)
  const wx = -0.34;
  const wz = -0.05;

  // Каменный водоотводный канал и верхний деревянный лоток-акведук
  m.add(box(0.09, 0.02, 0.5, darkStone, wx, 0.045, wz + 0.06));
  m.add(box(0.05, 0.024, 0.48, 0x0ea5e9, wx, 0.048, wz + 0.06));
  m.add(box(0.075, 0.026, 0.36, oakWood, wx, 0.46, wz - 0.18));
  m.add(box(0.045, 0.018, 0.34, 0x38bdf8, wx, 0.475, wz - 0.18));
  for (const pz of [-0.34, -0.18]) {
    m.add(box(0.03, 0.42, 0.03, darkWood, wx, 0.24, pz));
  }

  // Стойки подшипников вала
  for (const sx of [-0.39, -0.28, -0.14]) {
    m.add(box(0.026, 0.25, 0.03, darkWood, sx, 0.16, wz));
  }

  // Вращающееся водяное колесо с кулачковым валом пестов (medRotor, ось X)
  const medRotor = new THREE.Group();
  medRotor.position.set(wx, 0.255, wz);
  const wheelRim = cyl(0.17, 0.17, 0.062, 16, oakWood, 0, 0, 0);
  wheelRim.rotation.z = Math.PI / 2;
  medRotor.add(wheelRim);
  const wheelInner = cyl(0.128, 0.128, 0.068, 16, darkWood, 0, 0, 0);
  wheelInner.rotation.z = Math.PI / 2;
  medRotor.add(wheelInner);
  for (let i = 0; i < 8; i++) {
    const paddle = box(0.074, 0.37, 0.014, warmTimber, 0, 0, 0);
    paddle.rotation.x = (i * Math.PI) / 4;
    medRotor.add(paddle);
  }
  const camShaft = cyl(0.022, 0.022, 0.24, 10, oakWood, 0.1, 0, 0);
  camShaft.rotation.z = Math.PI / 2;
  medRotor.add(camShaft);
  for (let c = 0; c < 4; c++) {
    const cam = box(0.028, 0.07, 0.018, iron, 0.13 + (c % 3) * 0.035, 0, 0);
    cam.rotation.x = (c * Math.PI) / 2;
    medRotor.add(cam);
  }
  m.add(medRotor);

  // 4. Толчейное корыто с белой бумажной пульпой и тремя дубовыми пестами (слева в центре)
  const troughX = -0.17;
  const troughZ = 0.13;

  m.add(box(0.18, 0.11, 0.16, lightStone, troughX, 0.092, troughZ));
  m.add(box(0.15, 0.018, 0.13, paperWhite, troughX, 0.15, troughZ));

  // Три дубовых молота-песта, разбивающих тряпьё в пульпу
  for (const pxOff of [-0.042, 0, 0.042]) {
    const pestle = box(0.028, 0.11, 0.038, darkWood, troughX + pxOff, 0.21, troughZ);
    pestle.rotation.x = 0.2;
    m.add(pestle);
    const lever = box(0.02, 0.02, 0.19, warmTimber, troughX + pxOff, 0.265, troughZ - 0.07);
    lever.rotation.x = 0.18;
    m.add(lever);
  }

  // 5. Черпальный чан с пульпой и винтовой отжимной пресс (справа в центре)
  // Дубовый черпальный чан с белой бумажной массой
  m.add(cyl(0.065, 0.058, 0.11, 12, oakWood, 0.03, 0.092, 0.14));
  for (const hy of [0.068, 0.125]) {
    m.add(cyl(0.067, 0.067, 0.011, 12, iron, 0.03, hy, 0.14));
  }
  m.add(cyl(0.054, 0.054, 0.008, 12, paperWhite, 0.03, 0.148, 0.14));

  // Деревянный винтовой пресс для отжима листов бумаги (справа в центре)
  const prX = 0.24;
  const prZ = 0.12;
  m.add(box(0.16, 0.04, 0.14, darkWood, prX, 0.06, prZ));
  for (const dx of [prX - 0.065, prX + 0.065]) {
    m.add(box(0.022, 0.24, 0.024, oakWood, dx, 0.19, prZ));
  }
  m.add(box(0.16, 0.028, 0.04, darkWood, prX, 0.31, prZ));
  m.add(cyl(0.015, 0.015, 0.16, 8, iron, prX, 0.24, prZ));
  // Стопка отжимаемой бумаги под прессом
  m.add(box(0.1, 0.065, 0.1, paperCream, prX, 0.115, prZ));
  m.add(box(0.11, 0.02, 0.11, warmTimber, prX, 0.158, prZ));

  // 6. Корзина с льняным тряпьём (сырьё) и стол со стопками готовой бумаги (спереди)
  m.add(cyl(0.056, 0.045, 0.085, 10, warmTimber, -0.25, 0.08, 0.3));
  m.add(cyl(0.048, 0.048, 0.024, 10, ragBlue, -0.25, 0.124, 0.3));
  m.add(cyl(0.036, 0.036, 0.02, 10, ragRed, -0.23, 0.136, 0.29));

  // Стол сортировки со стопками снежно-белой тряпичной бумаги (справа спереди)
  m.add(box(0.32, 0.08, 0.15, oakWood, 0.14, 0.078, 0.3));
  m.add(box(0.34, 0.018, 0.17, darkWood, 0.14, 0.125, 0.3));

  for (const [px, py, h, col] of [
    [0.04, 0.155, 0.042, paperWhite],
    [0.14, 0.162, 0.056, paperCream],
    [0.24, 0.152, 0.036, paperWhite],
  ]) {
    m.add(box(0.082, h, 0.11, col, px, py, 0.3));
  }

  return { group: m, rotor: medRotor };
}

function buildIndustrialPaperMill() {
  const m = new THREE.Group();
  const stone = 0x475569;
  const brick = 0x991b1b;
  const darkBrick = 0x7f1d1d;
  const steel = 0x334155;
  const iron = 0x1e293b;
  const brass = 0xd97706;
  const paperWhite = 0xffffff;
  const paperCream = 0xfef3c7;

  m.add(box(0.88, 0.03, 0.88, stone, 0, 0.015, 0));

  m.add(box(0.7, 0.5, 0.48, brick, -0.05, 0.27, -0.12));
  for (const dx of [-0.38, -0.16, 0.06, 0.28]) {
    m.add(box(0.045, 0.52, 0.51, darkBrick, dx, 0.27, -0.12));
  }
  m.add(pitchedRoof(0.76, 0.18, 0.54, steel, -0.05, 0.52, -0.12));

  for (const fy of [0.22, 0.4]) {
    for (const dx of [-0.27, -0.05, 0.17]) {
      m.add(box(0.12, 0.1, 0.025, 0xfef08a, dx, fy, 0.125, 0xf59e0b));
    }
  }

  m.add(box(0.16, 0.2, 0.16, darkBrick, 0.34, 0.12, -0.24));
  m.add(cyl(0.048, 0.065, 0.78, 12, brick, 0.34, 0.58, -0.24));
  m.add(cyl(0.068, 0.068, 0.025, 12, iron, 0.34, 0.96, -0.24));

  m.add(cyl(0.085, 0.09, 0.2, 14, steel, -0.24, 0.12, 0.24));
  m.add(cyl(0.092, 0.092, 0.02, 14, brass, -0.24, 0.17, 0.24));

  m.add(box(0.32, 0.06, 0.18, steel, 0.16, 0.06, 0.26));
  for (const [rx, ry, col] of [
    [0.08, 0.125, paperWhite],
    [0.24, 0.125, paperCream],
    [0.16, 0.19, paperWhite],
  ]) {
    const roll = cyl(0.042, 0.042, 0.15, 12, col, rx, ry, 0.26);
    roll.rotation.x = Math.PI / 2;
    m.add(roll);
  }

  return m;
}

function buildModernPaperMill() {
  const m = new THREE.Group();
  const concrete = 0x64748b;
  const wallLight = 0xf8fafc;
  const accentBlue = 0x0284c7;
  const steel = 0x334155;
  const paperWhite = 0xffffff;
  const paperCream = 0xf1f5f9;

  m.add(box(0.88, 0.03, 0.88, concrete, 0, 0.015, 0));

  m.add(box(0.74, 0.48, 0.48, wallLight, -0.03, 0.26, -0.12));
  m.add(box(0.76, 0.045, 0.5, accentBlue, -0.03, 0.48, -0.12));
  m.add(pitchedRoof(0.78, 0.14, 0.52, steel, -0.03, 0.505, -0.12));

  for (const dx of [-0.24, 0.18]) {
    m.add(box(0.2, 0.13, 0.025, 0xbae6fd, dx, 0.32, 0.125, 0x38bdf8));
  }

  for (const tx of [-0.28, -0.12]) {
    m.add(cyl(0.065, 0.065, 0.24, 14, steel, tx, 0.14, 0.25));
    m.add(cyl(0.068, 0.068, 0.02, 14, accentBlue, tx, 0.22, 0.25));
  }

  m.add(box(0.36, 0.03, 0.18, steel, 0.18, 0.045, 0.26));
  for (const [rx, ry, col] of [
    [0.09, 0.1, paperWhite],
    [0.27, 0.1, paperCream],
    [0.18, 0.175, paperWhite],
  ]) {
    const roll = cyl(0.046, 0.046, 0.15, 14, col, rx, ry, 0.26);
    roll.rotation.x = Math.PI / 2;
    m.add(roll);
  }

  return m;
}

export function buildPaperMill(g) {
  const med = buildMedievalPaperMill();
  const industrial = buildIndustrialPaperMill();
  const modern = buildModernPaperMill();
  industrial.visible = false;
  modern.visible = false;

  g.add(med.group, industrial, modern);
  g.userData.rotor = med.rotor;
  g.userData.rotorAxis = "x";
  g.userData.eraModels = {
    medieval: med.group,
    industrial,
    modern,
  };
  g.userData.eraChimneys = {
    medieval: Array.of(),
    industrial: [{ x: 0.34, y: 1.0, z: -0.24, color: "dark" }],
    modern: Array.of(),
  };
  g.userData.chimneys = g.userData.eraChimneys.medieval;

  return 0.98;
}
