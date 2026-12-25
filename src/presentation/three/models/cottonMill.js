import * as THREE from "three";
import {
  box,
  cyl,
  pitchedRoof,
  romanArch,
  renaissanceColumn,
  pedimentWindow,
  tiledRoof,
} from "../meshPrimitives.js";

function addCottonQuoins(
  parent,
  cornerX,
  cornerZ,
  dirX,
  dirZ,
  startY,
  rows,
  stepY,
  color,
) {
  for (let row = 0; row < rows; row++) {
    const ry = startY + row * stepY;
    const isLongX = row % 2 === 0;
    const qw = isLongX ? 0.062 : 0.044;
    const qd = isLongX ? 0.044 : 0.062;
    const cx = cornerX - dirX * (qw / 2);
    const cz = cornerZ - dirZ * (qd / 2);
    parent.add(box(qw, stepY * 0.72, qd, color, cx, ry, cz));
  }
}

function buildMedievalCottonMill() {
  // Архитектура II эпохи (Ренессанс — Ломбардско-венецианский цех бумазейщиков Fustagnai с арочной лоджией, Группа А)
  const m = new THREE.Group();
  const stone = 0x64748b;
  const darkStone = 0x475569;
  const lightStone = 0x94a3b8;
  const travertine = 0xcbd5e1;
  const marbleWhite = 0xf8fafc;
  const darkWood = 0x451a03;
  const oakWood = 0x78350f;
  const warmTimber = 0x92400e;
  const limePlaster = 0xfef3c7;
  const warmStucco = 0xfde68a;
  const terracotta = 0xc2410c;
  const coppiTile = 0x9a3412;
  const cottonWhite = 0xffffff;
  const cottonCream = 0xf8fafc;
  const baleRope = 0xb45309;
  const iron = 0x1e293b;
  const brass = 0xd97706;

  // 1. Булыжный двор мануфактуры с каменным поребриком
  m.add(box(0.9, 0.03, 0.9, darkStone, 0, 0.015, 0));
  m.add(box(0.84, 0.01, 0.84, lightStone, 0, 0.035, 0));

  // 2. Главный корпус мануфактуры с монолитной арочной лоджией на 1-м этаже (слева-сзади)
  const hx = -0.11;
  const hz = -0.18;

  // Каменный стилобат (y = 0.04..0.09)
  m.add(box(0.56, 0.05, 0.38, darkStone, hx, 0.065, hz));

  // Задняя стена и боковые устои лоджии (внешние грани: hx ± 0.268, hz ± 0.16)
  m.add(box(0.52, 0.22, 0.04, limePlaster, hx, 0.2, hz - 0.14));
  for (const dx of [hx - 0.242, hx + 0.242]) {
    m.add(box(0.052, 0.22, 0.32, limePlaster, dx, 0.2, hz));
  }

  // Перевязанный угловой руст строго на внешних углах 1-го этажа (выступает на 8 мм за стену)
  addCottonQuoins(
    m,
    hx - 0.276,
    hz - 0.168,
    -1,
    -1,
    0.125,
    3,
    0.062,
    travertine,
  );
  addCottonQuoins(
    m,
    hx - 0.276,
    hz + 0.168,
    -1,
    1,
    0.125,
    3,
    0.062,
    travertine,
  );
  addCottonQuoins(
    m,
    hx + 0.276,
    hz - 0.168,
    1,
    -1,
    0.125,
    3,
    0.062,
    travertine,
  );
  addCottonQuoins(m, hx + 0.276, hz + 0.168, 1, 1, 0.125, 3, 0.062, travertine);

  // Классические ренессансные колонны и 3 полуциркульные арки лоджии до карниза
  const colXs = [hx - 0.216, hx - 0.072, hx + 0.072, hx + 0.216];
  for (let i = 1; i < colXs.length - 1; i++) {
    m.add(
      renaissanceColumn(
        0.015,
        0.148,
        marbleWhite,
        colXs[i],
        0.09,
        hz + 0.15,
        travertine,
      ),
    );
  }
  for (let i = 0; i < colXs.length - 1; i++) {
    const midX = (colXs[i] + colXs[i + 1]) / 2;
    m.add(
      romanArch(
        0.055,
        0.017,
        0.032,
        limePlaster,
        midX,
        0.238,
        hz + 0.15,
        marbleWhite,
      ),
    );
  }

  // Дверь мастерской в глубине галереи
  m.add(box(0.11, 0.175, 0.022, oakWood, hx, 0.175, hz - 0.115));

  // Межэтажный карниз marcapiano (y = 0.30..0.326)
  m.add(box(0.57, 0.026, 0.4, travertine, hx, 0.313, hz));

  // Второй этаж: тёплая штукатурка с пилястрами и окнами с треугольными сандриками (y = 0.326..0.525)
  m.add(box(0.52, 0.199, 0.36, warmStucco, hx, 0.425, hz));
  for (const px of [hx - 0.246, hx, hx + 0.246]) {
    m.add(box(0.028, 0.199, 0.024, travertine, px, 0.425, hz + 0.178));
  }
  for (const wx of [hx - 0.135, hx + 0.135]) {
    m.add(pedimentWindow(0.07, 0.084, wx, 0.425, hz + 0.184));
  }
  // Верхний карниз крыши (y = 0.525..0.551)
  m.add(box(0.57, 0.026, 0.4, travertine, hx, 0.538, hz));

  // Поперечная рельефная терракотовая кровля coppi с деревянными консолями и слуховой люкарной
  const mainRoof = tiledRoof(
    0.43,
    0.17,
    0.56,
    terracotta,
    coppiTile,
    hx,
    0.551,
    hz,
  );
  mainRoof.rotation.y = Math.PI / 2;
  m.add(mainRoof);

  for (const cx of [hx - 0.18, hx, hx + 0.18]) {
    m.add(box(0.02, 0.026, 0.05, darkWood, cx, 0.524, hz + 0.19));
  }

  // Слуховая люкарна на крыше с окошком
  m.add(box(0.11, 0.095, 0.1, limePlaster, hx, 0.635, hz + 0.15));
  m.add(pitchedRoof(0.14, 0.055, 0.12, coppiTile, hx, 0.682, hz + 0.15));
  m.add(box(0.064, 0.064, 0.018, travertine, hx, 0.635, hz + 0.201));
  m.add(box(0.044, 0.044, 0.022, 0xfef08a, hx, 0.635, hz + 0.203, 0xf59e0b));

  // 3. Пристроенный склад-пакгауз с погрузочной балкой и рельефной черепичной кровлей (справа-сзади)
  const sx = 0.27;
  const sz = -0.17;
  m.add(box(0.24, 0.05, 0.34, darkStone, sx, 0.065, sz));
  m.add(box(0.22, 0.32, 0.32, limePlaster, sx, 0.25, sz));
  m.add(box(0.24, 0.024, 0.34, travertine, sx, 0.422, sz));

  // Ворота склада в каменном наличнике
  m.add(box(0.135, 0.195, 0.02, travertine, sx, 0.188, sz + 0.161));
  m.add(box(0.11, 0.185, 0.024, oakWood, sx, 0.183, sz + 0.163));

  // Чердачный люк и подъёмная кран-балка с блоком
  m.add(box(0.086, 0.096, 0.018, travertine, sx, 0.34, sz + 0.162));
  m.add(box(0.064, 0.074, 0.022, warmTimber, sx, 0.34, sz + 0.164));
  m.add(box(0.022, 0.022, 0.09, darkWood, sx, 0.402, sz + 0.195));
  m.add(cyl(0.004, 0.004, 0.08, 4, baleRope, sx, 0.362, sz + 0.225));

  // Светлый тимпан и рельефная черепичная кровля пакгауза
  m.add(pitchedRoof(0.224, 0.11, 0.324, limePlaster, sx, 0.434, sz));
  m.add(tiledRoof(0.255, 0.125, 0.355, coppiTile, darkWood, sx, 0.434, sz));

  // 4. Цеховая вывеска гильдии хлопкоткачей (латунный коробочек хлопка на кованом кронштейне)
  m.add(box(0.1, 0.015, 0.015, iron, -0.4, 0.47, hz + 0.19));
  const signMedallion = cyl(
    0.036,
    0.036,
    0.015,
    12,
    brass,
    -0.43,
    0.415,
    hz + 0.2,
  );
  signMedallion.rotation.z = Math.PI / 2;
  m.add(signMedallion);

  // 5. Живая анимация: ручной хлопкоочистительный валковый станок-джин (medRotor, слева спереди)
  const ginX = -0.25;
  const ginZ = 0.23;

  m.add(box(0.22, 0.024, 0.15, darkWood, ginX, 0.052, ginZ));
  for (const px of [ginX - 0.085, ginX + 0.085]) {
    for (const pz of [ginZ - 0.055, ginZ + 0.055]) {
      m.add(box(0.022, 0.19, 0.022, oakWood, px, 0.15, pz));
    }
  }
  m.add(box(0.2, 0.018, 0.13, warmTimber, ginX, 0.24, ginZ));

  // Вращающийся валок-барабан с маховиком на оси X (rotorAxis = "x")
  const medRotor = new THREE.Group();
  medRotor.position.set(ginX, 0.175, ginZ);
  const drum = cyl(0.034, 0.034, 0.145, 12, oakWood, 0, 0, 0);
  drum.rotation.z = Math.PI / 2;
  medRotor.add(drum);
  const spindle = cyl(0.011, 0.011, 0.21, 8, iron, 0, 0, 0);
  spindle.rotation.z = Math.PI / 2;
  medRotor.add(spindle);
  const flywheel = cyl(0.068, 0.068, 0.014, 14, darkWood, -0.102, 0, 0);
  flywheel.rotation.z = Math.PI / 2;
  medRotor.add(flywheel);
  medRotor.add(box(0.01, 0.125, 0.01, iron, -0.102, 0, 0));
  medRotor.add(box(0.01, 0.01, 0.125, iron, -0.102, 0, 0));
  m.add(medRotor);

  // Плетёная корзина с белым хлопком-сырцом рядом со станком (вне радиуса маховика)
  const basketX = -0.05;
  const basketZ = 0.24;
  m.add(cyl(0.068, 0.054, 0.095, 10, warmTimber, basketX, 0.088, basketZ));
  m.add(cyl(0.072, 0.072, 0.012, 10, oakWood, basketX, 0.138, basketZ));
  for (const [cx, cy, cz, r] of [
    [basketX - 0.02, 0.152, basketZ - 0.01, 0.032],
    [basketX + 0.022, 0.15, basketZ + 0.012, 0.03],
    [basketX, 0.168, basketZ, 0.034],
  ]) {
    m.add(cyl(r * 0.85, r, r * 0.9, 10, cottonWhite, cx, cy, cz));
  }

  // 6. Перевязанные кипы очищенного хлопка и рулоны бумазея на деревянном помосте (справа спереди)
  m.add(box(0.32, 0.022, 0.22, darkWood, 0.21, 0.051, 0.25));

  for (const [bx, by, bz, col] of [
    [0.14, 0.095, 0.22, cottonCream],
    [0.27, 0.095, 0.22, cottonWhite],
    [0.205, 0.162, 0.22, cottonCream],
  ]) {
    m.add(box(0.115, 0.066, 0.095, col, bx, by, bz));
    // Верёвочные перевязи на кипах
    for (const rx of [bx - 0.032, bx + 0.032]) {
      m.add(box(0.008, 0.07, 0.099, baleRope, rx, by, bz));
    }
  }

  // Рулоны готового хлопкового полотна на переднем краю помоста
  for (const [rx, col] of [
    [0.13, cottonWhite],
    [0.2, 0x0284c7],
    [0.27, 0xd97706],
  ]) {
    const roll = cyl(0.022, 0.022, 0.095, 10, col, rx, 0.084, 0.32);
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
  const cottonCream = 0xfef3c7;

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

  m.add(box(0.28, 0.14, 0.16, iron, -0.2, 0.1, 0.25));
  for (const rx of [-0.26, -0.14]) {
    const roller = cyl(0.038, 0.038, 0.14, 12, cottonWhite, rx, 0.19, 0.25);
    roller.rotation.x = Math.PI / 2;
    m.add(roller);
  }

  m.add(box(0.3, 0.04, 0.18, steel, 0.22, 0.05, 0.27));
  for (const [bx, by, col] of [
    [0.14, 0.11, cottonWhite],
    [0.29, 0.11, cottonCream],
    [0.215, 0.185, cottonWhite],
  ]) {
    m.add(box(0.12, 0.075, 0.13, col, bx, by, 0.27));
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
  const cottonSky = 0xe0f2fe;
  m.add(box(0.88, 0.03, 0.88, concrete, 0, 0.015, 0));
  m.add(box(0.74, 0.46, 0.5, wallLight, -0.03, 0.25, -0.12));
  m.add(box(0.76, 0.045, 0.52, accentBlue, -0.03, 0.46, -0.12));
  m.add(pitchedRoof(0.78, 0.14, 0.54, steel, -0.03, 0.485, -0.12));
  for (const dx of [-0.24, 0.18]) {
    m.add(box(0.2, 0.13, 0.025, 0xbae6fd, dx, 0.31, 0.135, 0x38bdf8));
  }
  m.add(box(0.32, 0.16, 0.16, steel, -0.18, 0.11, 0.26));
  for (const rx of [-0.26, -0.18, -0.1]) {
    const spool = cyl(0.032, 0.032, 0.15, 12, cottonWhite, rx, 0.22, 0.26);
    spool.rotation.x = Math.PI / 2;
    m.add(spool);
  }
  m.add(box(0.32, 0.03, 0.18, steel, 0.22, 0.045, 0.27));
  for (const [bx, by, col] of [
    [0.14, 0.1, cottonWhite],
    [0.29, 0.1, cottonSky],
    [0.215, 0.175, cottonWhite],
  ]) {
    m.add(box(0.12, 0.075, 0.13, col, bx, by, 0.27));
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
  return 1.04;
}
