import * as THREE from "three";
import { box, cyl, pitchedRoof } from "../meshPrimitives.js";

function buildMedievalCottonMill() {
  // Архитектура II эпохи (Ренессанс — Ломбардская хлопковая мануфактура с арочной лоджией XVI века)
  const m = new THREE.Group();
  const stone = 0x64748b;
  const darkStone = 0x475569;
  const lightStone = 0x94a3b8;
  const travertine = 0xcbd5e1;
  const darkWood = 0x451a03;
  const oakWood = 0x78350f;
  const warmTimber = 0x92400e;
  const limePlaster = 0xfef3c7;
  const terracotta = 0xc2410c;
  const coppiTile = 0x9a3412;
  const cottonWhite = 0xffffff;
  const cottonCream = 0xf8fafc;
  const clothTeal = 0x0d9488;
  const clothBlue = 0x0284c7;
  const iron = 0x1e293b;
  const brass = 0xd97706;

  // 1. Булыжный двор хлопковой мануфактуры с поребриком
  m.add(box(0.9, 0.03, 0.9, darkStone, 0, 0.015, 0));
  m.add(box(0.84, 0.01, 0.84, lightStone, 0, 0.035, 0));

  // 2. Главный корпус с открытой ренессансной колоннадой-лоджией на первом этаже (справа-сзади)
  const hx = 0.08;
  const hz = -0.18;

  // Каменный подиум лоджии (y = 0.04..0.09)
  m.add(box(0.58, 0.05, 0.38, darkStone, hx, 0.065, hz));

  // Задняя и боковые стены открытой галереи первого этажа (y = 0.09..0.30)
  m.add(box(0.54, 0.21, 0.04, limePlaster, hx, 0.195, hz - 0.15));
  for (const dx of [hx - 0.25, hx + 0.25]) {
    m.add(box(0.04, 0.21, 0.32, limePlaster, dx, 0.195, hz));
  }
  // Колонны ренессансной лоджии на переднем фасаде (открытая галерея вместо глухой серой стены!)
  for (const cx of [hx - 0.25, hx - 0.085, hx + 0.085, hx + 0.25]) {
    m.add(cyl(0.02, 0.024, 0.21, 10, travertine, cx, 0.195, hz + 0.15));
    m.add(box(0.052, 0.016, 0.052, travertine, cx, 0.098, hz + 0.15));
    m.add(box(0.052, 0.016, 0.052, travertine, cx, 0.292, hz + 0.15));
  }

  // Дверь в глубине лоджии и запасные кипы хлопка в тени галереи
  m.add(box(0.11, 0.18, 0.024, oakWood, hx + 0.14, 0.18, hz - 0.125));
  m.add(box(0.12, 0.09, 0.1, cottonWhite, hx - 0.12, 0.135, hz - 0.03));
  m.add(box(0.124, 0.012, 0.104, warmTimber, hx - 0.12, 0.135, hz - 0.03));

  // Межэтажный карниз marcapiano и второй прядильный ярус тёплого терракотово-охристого тона (y = 0.30..0.52)
  m.add(box(0.58, 0.026, 0.38, travertine, hx, 0.312, hz));
  m.add(box(0.54, 0.19, 0.34, 0xfde68a, hx, 0.418, hz));
  m.add(box(0.57, 0.024, 0.37, travertine, hx, 0.522, hz));

  // Два широких двойных окна второго этажа (без крестов)
  for (const wx of [hx - 0.14, hx + 0.14]) {
    m.add(box(0.135, 0.105, 0.022, travertine, wx, 0.42, hz + 0.172));
    m.add(box(0.11, 0.082, 0.026, 0xfef08a, wx, 0.42, hz + 0.175, 0xf59e0b));
    m.add(box(0.148, 0.014, 0.03, stone, wx, 0.364, hz + 0.174));
  }

  // Поперечная (вальмово-двускатная) кровля с фронтоном сбоку — совершенно иной силуэт!
  const mainRoof = pitchedRoof(0.42, 0.2, 0.6, terracotta, hx, 0.534, hz);
  mainRoof.rotation.y = Math.PI / 2;
  m.add(mainRoof);
  m.add(box(0.62, 0.03, 0.03, darkWood, hx, 0.734, hz));

  // Небольшой фонарь-надстройка вентиляционной башенки на коньке крыши (belvedere)
  m.add(box(0.14, 0.09, 0.12, limePlaster, hx, 0.75, hz));
  m.add(pitchedRoof(0.18, 0.065, 0.16, coppiTile, hx, 0.795, hz));

  // 3. Открытый деревянный навес-пакгауз для тюков хлопка (слева-сзади, создаёт асимметричный L-силуэт)
  const sx = -0.29;
  const sz = -0.14;
  for (const dx of [sx - 0.09, sx + 0.09]) {
    for (const dz of [sz - 0.16, sz + 0.16]) {
      m.add(box(0.026, 0.28, 0.026, darkWood, dx, 0.18, dz));
    }
  }
  const shedRoof = pitchedRoof(0.38, 0.11, 0.24, coppiTile, sx, 0.32, sz);
  shedRoof.rotation.y = Math.PI / 2;
  m.add(shedRoof);

  // Штабель перевязанных тюков хлопка-сырца под навесом и на настиле слева спереди
  m.add(box(0.22, 0.02, 0.34, darkWood, sx, 0.05, sz + 0.04));
  for (const [bx, by, bz] of [
    [-0.33, 0.11, -0.2],
    [-0.23, 0.11, -0.2],
    [-0.33, 0.11, -0.08],
    [-0.23, 0.11, -0.08],
    [-0.28, 0.205, -0.14],
    [-0.31, 0.11, 0.16],
    [-0.21, 0.11, 0.16],
    [-0.26, 0.205, 0.16],
  ]) {
    m.add(box(0.095, 0.09, 0.095, cottonWhite, bx, by, bz));
    m.add(box(0.099, 0.011, 0.099, warmTimber, bx, by, bz));
  }

  // Плетёная корзина с распушённым хлопком
  m.add(cyl(0.048, 0.038, 0.075, 10, warmTimber, -0.13, 0.078, 0.15));
  m.add(cyl(0.042, 0.042, 0.022, 10, cottonWhite, -0.13, 0.118, 0.15));

  // 4. Живая анимация: многоверетённый мотальный ворот-мотовило (medRotor, справа спереди)
  const reelX = 0.28;
  const reelZ = 0.17;
  m.add(box(0.16, 0.024, 0.2, darkWood, reelX, 0.052, reelZ));
  for (const sxPost of [reelX - 0.068, reelX + 0.068]) {
    m.add(box(0.018, 0.2, 0.022, oakWood, sxPost, 0.16, reelZ));
  }

  const medRotor = new THREE.Group();
  medRotor.position.set(reelX, 0.235, reelZ);

  const shaft = cyl(0.014, 0.014, 0.16, 8, darkWood, 0, 0, 0);
  shaft.rotation.z = Math.PI / 2;
  medRotor.add(shaft);

  for (let i = 0; i < 4; i++) {
    const spoke = box(0.11, 0.14, 0.012, oakWood, -0.01, 0, 0);
    spoke.rotation.x = (i * Math.PI) / 4;
    medRotor.add(spoke);
  }
  const yarnBand = cyl(0.066, 0.066, 0.095, 12, cottonWhite, -0.01, 0, 0);
  yarnBand.rotation.z = Math.PI / 2;
  medRotor.add(yarnBand);

  const flyRim = cyl(0.085, 0.085, 0.016, 14, darkWood, 0.072, 0, 0);
  flyRim.rotation.z = Math.PI / 2;
  medRotor.add(flyRim);
  medRotor.add(box(0.018, 0.16, 0.012, oakWood, 0.072, 0, 0));
  medRotor.add(box(0.018, 0.012, 0.16, oakWood, 0.072, 0, 0));

  m.add(medRotor);

  // 5. Бракеражный прилавок со свитками белёного миткаля и крашеной бумазеи (по центру спереди)
  m.add(box(0.28, 0.08, 0.14, oakWood, 0.04, 0.078, 0.31));
  m.add(box(0.3, 0.018, 0.16, darkWood, 0.04, 0.125, 0.31));

  for (const [rx, ry, col] of [
    [-0.03, 0.152, cottonWhite],
    [0.04, 0.152, clothTeal],
    [0.11, 0.152, clothBlue],
    [0.005, 0.186, cottonCream],
    [0.075, 0.186, clothTeal],
  ]) {
    const roll = cyl(0.022, 0.022, 0.13, 10, col, rx, ry, 0.31);
    roll.rotation.x = Math.PI / 2;
    m.add(roll);
  }

  return { group: m, rotor: medRotor };
}

function buildIndustrialCottonMill() {
  const m = new THREE.Group();
  const stone = 0x475569;
  const brick = 0x991b1b;
  const darkBrick = 0x7f1d1d;
  const steel = 0x334155;
  const iron = 0x1e293b;
  const cottonWhite = 0xffffff;
  const clothTeal = 0x0d9488;
  const clothBlue = 0x0284c7;

  m.add(box(0.88, 0.03, 0.88, stone, 0, 0.015, 0));

  m.add(box(0.7, 0.56, 0.48, brick, -0.05, 0.3, -0.12));
  for (const dx of [-0.38, -0.16, 0.06, 0.28]) {
    m.add(box(0.045, 0.58, 0.51, darkBrick, dx, 0.3, -0.12));
  }
  m.add(pitchedRoof(0.76, 0.18, 0.54, steel, -0.05, 0.58, -0.12));

  for (const fy of [0.24, 0.44]) {
    for (const dx of [-0.27, -0.05, 0.17]) {
      m.add(box(0.12, 0.11, 0.025, 0xfef08a, dx, fy, 0.125, 0xf59e0b));
    }
  }

  m.add(box(0.16, 0.2, 0.16, darkBrick, 0.34, 0.12, -0.24));
  m.add(cyl(0.048, 0.065, 0.78, 12, brick, 0.34, 0.58, -0.24));
  m.add(cyl(0.068, 0.068, 0.025, 12, iron, 0.34, 0.96, -0.24));

  for (const [bx, by] of [
    [-0.28, 0.09],
    [-0.14, 0.09],
    [-0.21, 0.19],
  ]) {
    m.add(box(0.11, 0.1, 0.12, cottonWhite, bx, by, 0.26));
    m.add(box(0.114, 0.012, 0.124, iron, bx, by, 0.26));
  }

  m.add(box(0.24, 0.06, 0.16, steel, 0.26, 0.06, 0.27));
  for (const [rx, ry, col] of [
    [0.2, 0.115, cottonWhite],
    [0.31, 0.115, clothTeal],
    [0.255, 0.165, clothBlue],
  ]) {
    const roll = cyl(0.026, 0.026, 0.14, 10, col, rx, ry, 0.27);
    roll.rotation.x = Math.PI / 2;
    m.add(roll);
  }

  return m;
}

function buildModernCottonMill() {
  const m = new THREE.Group();
  const concrete = 0x64748b;
  const wallLight = 0xf8fafc;
  const accentBlue = 0x0284c7;
  const steel = 0x334155;
  const cottonWhite = 0xffffff;
  const clothTeal = 0x0d9488;
  const clothBlue = 0x0284c7;

  m.add(box(0.88, 0.03, 0.88, concrete, 0, 0.015, 0));

  m.add(box(0.74, 0.46, 0.5, wallLight, -0.03, 0.25, -0.12));
  m.add(box(0.76, 0.045, 0.52, accentBlue, -0.03, 0.46, -0.12));
  m.add(pitchedRoof(0.78, 0.14, 0.54, steel, -0.03, 0.485, -0.12));

  for (const dx of [-0.24, 0.18]) {
    m.add(box(0.2, 0.13, 0.025, 0xbae6fd, dx, 0.31, 0.135, 0x38bdf8));
  }

  for (const [bx, by] of [
    [-0.28, 0.095],
    [-0.13, 0.095],
    [-0.2, 0.2],
  ]) {
    m.add(box(0.12, 0.1, 0.13, cottonWhite, bx, by, 0.26));
    m.add(box(0.124, 0.012, 0.134, accentBlue, bx, by, 0.26));
  }

  m.add(box(0.26, 0.03, 0.18, steel, 0.25, 0.045, 0.27));
  for (const [rx, ry, col] of [
    [0.19, 0.09, cottonWhite],
    [0.31, 0.09, clothBlue],
    [0.25, 0.145, clothTeal],
  ]) {
    const roll = cyl(0.028, 0.028, 0.15, 12, col, rx, ry, 0.27);
    roll.rotation.x = Math.PI / 2;
    m.add(roll);
  }

  return m;
}

export function buildCottonMill(g) {
  const med = buildMedievalCottonMill();
  const industrial = buildIndustrialCottonMill();
  const modern = buildModernCottonMill();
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
