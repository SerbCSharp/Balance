import * as THREE from "three";
import { box, cyl, pitchedRoof } from "../meshPrimitives.js";

function buildMedievalFullingMill() {
  // Архитектура II эпохи (Ренессанс — Вододействующая сукновальня Gualchiera XVI века)
  const m = new THREE.Group();
  const stone = 0x64748b;
  const darkStone = 0x475569;
  const lightStone = 0x94a3b8;
  const travertine = 0xcbd5e1;
  const darkWood = 0x451a03;
  const oakWood = 0x78350f;
  const warmTimber = 0x92400e;
  const limePlaster = 0xfef3c7;
  const coppiTile = 0xb91c1c;
  const woolCream = 0xf8fafc;
  const clothRed = 0xdc2626;
  const clothBlue = 0x1d4ed8;
  const clothGold = 0xd97706;
  const iron = 0x1e293b;

  // 1. Булыжный двор сукновальни с каменным поребриком (верх мостовой y = 0.04)
  m.add(box(0.9, 0.03, 0.9, darkStone, 0, 0.015, 0));
  m.add(box(0.84, 0.01, 0.84, lightStone, 0, 0.035, 0));

  // 2. Ренессансный корпус сукновальной мельницы с терракотовой кровлей coppi (по центру-сзади)
  const hx = 0.04;
  const hz = -0.17;

  m.add(box(0.54, 0.07, 0.4, darkStone, hx, 0.07, hz));
  m.add(box(0.5, 0.34, 0.36, limePlaster, hx, 0.27, hz));
  m.add(box(0.53, 0.024, 0.39, travertine, hx, 0.45, hz));

  // Дубовые угловые стойки и пояс фахверка
  for (const dx of [hx - 0.24, hx, hx + 0.24]) {
    for (const dz of [hz - 0.17, hz + 0.17]) {
      m.add(box(0.03, 0.35, 0.03, darkWood, dx, 0.27, dz));
    }
  }
  m.add(box(0.515, 0.024, 0.375, darkWood, hx, 0.275, hz));

  // Двускатная кровля coppi с глубоким выносом на деревянных консолях
  m.add(pitchedRoof(0.58, 0.22, 0.44, coppiTile, hx, 0.462, hz));
  m.add(box(0.032, 0.032, 0.46, darkWood, hx, 0.682, hz));
  for (const cx of [hx - 0.2, hx - 0.07, hx + 0.07, hx + 0.2]) {
    m.add(box(0.02, 0.028, 0.055, darkWood, cx, 0.448, hz + 0.19));
  }

  // Окованная дверь и два окна в каменных наличниках без крестов
  m.add(box(0.115, 0.2, 0.024, oakWood, hx - 0.12, 0.2, hz + 0.182));
  for (const hy of [0.15, 0.25]) {
    m.add(box(0.1, 0.012, 0.028, iron, hx - 0.12, hy, hz + 0.184));
  }
  for (const wx of [hx - 0.12, hx + 0.12]) {
    m.add(box(0.095, 0.095, 0.022, travertine, wx, 0.35, hz + 0.182));
    m.add(box(0.072, 0.072, 0.026, 0xfef08a, wx, 0.35, hz + 0.185, 0xf59e0b));
  }

  // 3. Живая анимация: водяное колесо, акведук и кулачковый вал сукновальных молотов (слева)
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

  // Вращающееся водяное колесо с кулачковым валом толчей (medRotor, ось X)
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
  // Вал и кулачки, поднимающие сукновальные молоты
  const camShaft = cyl(0.022, 0.022, 0.24, 10, oakWood, 0.1, 0, 0);
  camShaft.rotation.z = Math.PI / 2;
  medRotor.add(camShaft);
  for (let c = 0; c < 4; c++) {
    const cam = box(0.028, 0.07, 0.018, iron, 0.14 + (c % 2) * 0.055, 0, 0);
    cam.rotation.x = (c * Math.PI) / 2;
    medRotor.add(cam);
  }
  m.add(medRotor);

  // 4. Сукновальное корыто (fulling stocks) с мыльной пеной и двумя тяжёлыми молотами-пестами
  const troughX = -0.17;
  const troughZ = 0.14;

  m.add(box(0.18, 0.11, 0.16, oakWood, troughX, 0.092, troughZ));
  m.add(box(0.19, 0.016, 0.17, darkWood, troughX, 0.15, troughZ));
  // Мыльная пена и уваливаемая шерстяная ткань внутри корыта
  m.add(box(0.15, 0.018, 0.13, woolCream, troughX, 0.152, troughZ));

  // Два тяжёлых дубовых сукновальных молота, опущенных в корыто
  for (const hxOff of [-0.032, 0.032]) {
    const hammerHead = box(
      0.042,
      0.095,
      0.055,
      darkWood,
      troughX + hxOff,
      0.21,
      troughZ,
    );
    hammerHead.rotation.x = 0.22;
    m.add(hammerHead);
    const beam = box(
      0.024,
      0.024,
      0.2,
      warmTimber,
      troughX + hxOff,
      0.265,
      troughZ - 0.07,
    );
    beam.rotation.x = 0.18;
    m.add(beam);
  }

  // Дубовая кадка с фуллеровой землёй и мыльным раствором рядом с корытом
  m.add(cyl(0.044, 0.04, 0.105, 10, warmTimber, -0.02, 0.09, 0.13));
  for (const hy of [0.068, 0.12]) {
    m.add(cyl(0.046, 0.046, 0.011, 10, iron, -0.02, hy, 0.13));
  }
  m.add(cyl(0.036, 0.036, 0.008, 10, 0x38bdf8, -0.02, 0.144, 0.13));

  // 5. Высокие деревянные ширильные рамы (tenter frames) с натянутым сукном (справа)
  const frames = [
    { x: 0.24, z: 0.13, rotY: 0, cloth: clothRed },
    { x: 0.34, z: -0.06, rotY: Math.PI / 2, cloth: clothBlue },
  ];
  for (const f of frames) {
    const fg = new THREE.Group();
    fg.position.set(f.x, 0, f.z);
    fg.rotation.y = f.rotY;

    fg.add(box(0.24, 0.024, 0.09, darkWood, 0, 0.05, 0));
    fg.add(box(0.024, 0.28, 0.024, oakWood, -0.1, 0.19, 0));
    fg.add(box(0.024, 0.28, 0.024, oakWood, 0.1, 0.19, 0));
    fg.add(box(0.24, 0.02, 0.024, oakWood, 0, 0.32, 0));
    fg.add(box(0.24, 0.02, 0.024, oakWood, 0, 0.08, 0));
    // Натянутое полотно сукна
    fg.add(box(0.165, 0.19, 0.01, f.cloth, 0, 0.2, 0));

    m.add(fg);
  }

  // 6. Стол приёмки и скатанные рулоны готового крашеного сукна (спереди)
  m.add(box(0.28, 0.08, 0.14, oakWood, 0.08, 0.078, 0.3));
  m.add(box(0.3, 0.018, 0.16, darkWood, 0.08, 0.125, 0.3));

  for (const [rx, ry, col] of [
    [0.01, 0.152, clothRed],
    [0.08, 0.152, clothBlue],
    [0.15, 0.152, clothGold],
    [0.045, 0.186, woolCream],
    [0.115, 0.186, clothRed],
  ]) {
    const roll = cyl(0.022, 0.022, 0.13, 10, col, rx, ry, 0.3);
    roll.rotation.x = Math.PI / 2;
    m.add(roll);
  }

  // Корзина с необработанной шерстяной пряжей слева спереди
  m.add(cyl(0.055, 0.044, 0.085, 10, warmTimber, -0.26, 0.08, 0.31));
  m.add(cyl(0.048, 0.048, 0.025, 10, woolCream, -0.26, 0.125, 0.31));

  return { group: m, rotor: medRotor };
}

function buildIndustrialFullingMill() {
  const m = new THREE.Group();
  const stone = 0x475569;
  const brick = 0x991b1b;
  const darkBrick = 0x7f1d1d;
  const iron = 0x1e293b;
  const steel = 0x334155;
  const brass = 0xd97706;
  const clothRed = 0xdc2626;
  const clothBlue = 0x1d4ed8;

  m.add(box(0.88, 0.03, 0.88, stone, 0, 0.015, 0));

  m.add(box(0.68, 0.46, 0.48, brick, -0.06, 0.25, -0.12));
  for (const dx of [-0.38, -0.16, 0.06, 0.28]) {
    m.add(box(0.045, 0.48, 0.51, darkBrick, dx, 0.25, -0.12));
  }
  m.add(pitchedRoof(0.74, 0.2, 0.54, steel, -0.06, 0.48, -0.12));
  m.add(box(0.32, 0.07, 0.14, iron, -0.06, 0.69, -0.12));

  for (const dx of [-0.26, -0.05, 0.16]) {
    m.add(box(0.11, 0.12, 0.025, 0xfef08a, dx, 0.32, 0.125, 0xf59e0b));
  }

  m.add(box(0.16, 0.18, 0.16, darkBrick, 0.33, 0.11, -0.24));
  m.add(cyl(0.048, 0.065, 0.72, 12, brick, 0.33, 0.54, -0.24));
  m.add(cyl(0.068, 0.068, 0.025, 12, iron, 0.33, 0.88, -0.24));

  for (const vx of [-0.22, 0.02]) {
    const vat = cyl(0.085, 0.085, 0.14, 14, iron, vx, 0.1, 0.25);
    vat.rotation.z = Math.PI / 2;
    m.add(vat);
    const band = cyl(0.09, 0.09, 0.02, 14, brass, vx, 0.1, 0.25);
    band.rotation.z = Math.PI / 2;
    m.add(band);
  }

  m.add(box(0.24, 0.06, 0.16, steel, 0.26, 0.06, 0.27));
  for (const [rx, ry, col] of [
    [0.2, 0.115, clothRed],
    [0.31, 0.115, clothBlue],
    [0.255, 0.165, 0xfef3c7],
  ]) {
    const roll = cyl(0.026, 0.026, 0.14, 10, col, rx, ry, 0.27);
    roll.rotation.x = Math.PI / 2;
    m.add(roll);
  }

  return m;
}

function buildModernFullingMill() {
  const m = new THREE.Group();
  const concrete = 0x64748b;
  const wallLight = 0xf8fafc;
  const accentTeal = 0x0d9488;
  const steel = 0x334155;
  const clothBlue = 0x0284c7;
  const clothWhite = 0xf1f5f9;

  m.add(box(0.88, 0.03, 0.88, concrete, 0, 0.015, 0));

  m.add(box(0.72, 0.44, 0.5, wallLight, -0.04, 0.24, -0.12));
  m.add(box(0.74, 0.045, 0.52, accentTeal, -0.04, 0.44, -0.12));
  m.add(pitchedRoof(0.76, 0.14, 0.54, steel, -0.04, 0.465, -0.12));

  for (const dx of [-0.24, 0.16]) {
    m.add(box(0.18, 0.13, 0.025, 0xbae6fd, dx, 0.3, 0.135, 0x38bdf8));
  }

  for (const tx of [-0.26, -0.04]) {
    const tank = cyl(0.075, 0.075, 0.16, 14, steel, tx, 0.11, 0.26);
    tank.rotation.z = Math.PI / 2;
    m.add(tank);
    const ring = cyl(0.08, 0.08, 0.02, 14, accentTeal, tx, 0.11, 0.26);
    ring.rotation.z = Math.PI / 2;
    m.add(ring);
  }

  m.add(box(0.26, 0.03, 0.18, steel, 0.24, 0.045, 0.27));
  for (const [rx, ry, col] of [
    [0.18, 0.09, clothBlue],
    [0.3, 0.09, clothWhite],
    [0.24, 0.145, accentTeal],
  ]) {
    const roll = cyl(0.028, 0.028, 0.15, 12, col, rx, ry, 0.27);
    roll.rotation.x = Math.PI / 2;
    m.add(roll);
  }

  return m;
}

export function buildFullingMill(g) {
  const med = buildMedievalFullingMill();
  const industrial = buildIndustrialFullingMill();
  const modern = buildModernFullingMill();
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
    industrial: [{ x: 0.33, y: 0.92, z: -0.24, color: "dark" }],
    modern: Array.of(),
  };
  g.userData.chimneys = g.userData.eraChimneys.medieval;
  return 0.96;
}
