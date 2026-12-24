import * as THREE from "three";
import { box, cyl, cone, pitchedRoof } from "../meshPrimitives.js";

function buildMedievalUniversity() {
  // Архитектура II эпохи (Ренессанс — Университетский палаццо-коллегиум XVI века)
  const m = new THREE.Group();
  const stone = 0x64748b;
  const darkStone = 0x475569;
  const lightStone = 0x94a3b8;
  const travertine = 0xcbd5e1;
  const marbleWhite = 0xf8fafc;
  const limePlaster = 0xfef3c7;
  const warmStucco = 0xfde68a;
  const coppiTile = 0xb91c1c;
  const coppiDark = 0x991b1b;
  const darkWood = 0x451a03;
  const oakWood = 0x78350f;
  const brass = 0xd97706;
  const goldAccent = 0xf59e0b;
  const iron = 0x1e293b;

  // 1. Парадный мощёный двор университета со ступенчатым стилобатом (верх y = 0.04)
  m.add(box(0.92, 0.03, 0.92, darkStone, 0, 0.015, 0));
  m.add(box(0.86, 0.012, 0.86, travertine, 0, 0.036, 0));
  // Внутренний вымощенный ковёр дворика (cortile)
  m.add(box(0.46, 0.008, 0.44, marbleWhite, 0, 0.044, 0.14));

  // 2. Главный центральный корпус палаццо с открытой колоннадой-лоджией (сзади, z = -0.22)
  const cz = -0.22;
  m.add(box(0.82, 0.055, 0.34, darkStone, 0, 0.068, cz));

  // Задняя стена и боковые устои открытой галереи первого этажа (y = 0.09..0.30)
  m.add(box(0.78, 0.21, 0.04, limePlaster, 0, 0.195, cz - 0.13));
  for (const sx of [-0.36, 0.36]) {
    m.add(box(0.05, 0.21, 0.28, travertine, sx, 0.195, cz));
  }
  // Колонны открытой ренессансной лоджии на переднем фасаде
  for (const cx of [-0.24, -0.08, 0.08, 0.24]) {
    m.add(cyl(0.018, 0.022, 0.21, 10, marbleWhite, cx, 0.195, cz + 0.13));
    m.add(box(0.048, 0.015, 0.048, travertine, cx, 0.098, cz + 0.13));
    m.add(box(0.048, 0.015, 0.048, travertine, cx, 0.292, cz + 0.13));
  }
  // Парадные двустворчатые двери в глубине галереи
  m.add(box(0.13, 0.19, 0.024, oakWood, 0, 0.185, cz - 0.105));
  m.add(box(0.014, 0.19, 0.028, darkWood, 0, 0.185, cz - 0.103));

  // Межэтажный карниз marcapiano и второй лекционно-библиотечный этаж (y = 0.30..0.54)
  m.add(box(0.82, 0.026, 0.34, travertine, 0, 0.312, cz));
  m.add(box(0.78, 0.2, 0.3, warmStucco, 0, 0.424, cz));
  m.add(box(0.82, 0.026, 0.34, travertine, 0, 0.535, cz));

  // Высокие окна второго этажа в травертиновых наличниках с сандриками (без крестов)
  for (const wx of [-0.27, -0.14, 0.14, 0.27]) {
    m.add(box(0.082, 0.115, 0.022, travertine, wx, 0.425, cz + 0.152));
    m.add(box(0.06, 0.09, 0.026, 0xfef08a, wx, 0.425, cz + 0.155, 0xf59e0b));
    m.add(box(0.094, 0.014, 0.03, marbleWhite, wx, 0.488, cz + 0.154));
  }

  // Терракотовая кровля coppi главного корпуса на резных консолях
  const mainRoof = pitchedRoof(0.36, 0.16, 0.84, coppiTile, 0, 0.548, cz);
  mainRoof.rotation.y = Math.PI / 2;
  m.add(mainRoof);
  m.add(box(0.86, 0.028, 0.028, darkWood, 0, 0.708, cz));

  // 3. Два боковых крыла коллегиума (образуют П-образный двор cortile)
  for (const sx of [-0.3, 0.3]) {
    const wz = 0.06;
    m.add(box(0.22, 0.05, 0.3, darkStone, sx, 0.065, wz));
    m.add(box(0.2, 0.24, 0.28, limePlaster, sx, 0.205, wz));
    m.add(box(0.22, 0.024, 0.3, travertine, sx, 0.335, wz));

    // Угловой руст на передних углах боковых крыльев
    for (let row = 0; row < 3; row++) {
      const ry = 0.125 + row * 0.065;
      m.add(box(0.044, 0.048, 0.044, travertine, sx - 0.082, ry, wz + 0.122));
      m.add(box(0.044, 0.048, 0.044, travertine, sx + 0.082, ry, wz + 0.122));
    }

    // Окна боковых крыльев (без крестов)
    m.add(box(0.078, 0.095, 0.022, travertine, sx, 0.215, wz + 0.142));
    m.add(box(0.056, 0.072, 0.026, 0xfef08a, sx, 0.215, wz + 0.145, 0xf59e0b));

    // Крыша бокового крыла с треугольным ренессансным фронтоном спереди
    m.add(pitchedRoof(0.24, 0.12, 0.32, coppiDark, sx, 0.347, wz));
    m.add(box(0.024, 0.024, 0.34, darkWood, sx, 0.467, wz));
  }

  // 4. Центральная часовая и астрономическая башня-ротонда с куполом и шпилем (z = -0.22)
  m.add(box(0.2, 0.42, 0.2, limePlaster, 0, 0.74, cz));
  m.add(box(0.225, 0.024, 0.225, travertine, 0, 0.955, cz));

  // Угловые пилястры башни и парадные университетские часы с золотым ободом
  for (const dx of [-0.088, 0.088]) {
    for (const dz of [cz - 0.088, cz + 0.088]) {
      m.add(box(0.026, 0.42, 0.026, travertine, dx, 0.74, dz));
    }
  }
  const clockFrame = cyl(0.062, 0.062, 0.02, 16, brass, 0, 0.81, cz + 0.102);
  clockFrame.rotation.x = Math.PI / 2;
  m.add(clockFrame);
  const clockDial = cyl(0.05, 0.05, 0.024, 16, marbleWhite, 0, 0.81, cz + 0.103);
  clockDial.rotation.x = Math.PI / 2;
  m.add(clockDial);
  m.add(box(0.008, 0.034, 0.028, iron, 0, 0.822, cz + 0.104));
  m.add(box(0.028, 0.008, 0.028, iron, 0.012, 0.81, cz + 0.104));

  // Восьмигранный световой фонарь-обсерватория, купол и латунный шпиль (верх y = 1.28)
  m.add(cyl(0.078, 0.086, 0.11, 8, marbleWhite, 0, 1.02, cz));
  m.add(cyl(0.092, 0.092, 0.018, 8, travertine, 0, 1.08, cz));
  m.add(cone(0.095, 0.12, 12, coppiTile, 0, 1.148, cz));
  m.add(cyl(0.008, 0.014, 0.085, 8, goldAccent, 0, 1.24, cz));

  // 5. Живая анимация: вращающаяся латунная армиллярная сфера на пьедестале в центре дворика (medRotor)
  const spX = 0;
  const spZ = 0.14;

  // Ступенчатый мраморный постамент в центре cortile
  m.add(box(0.14, 0.024, 0.14, travertine, spX, 0.056, spZ));
  m.add(box(0.095, 0.085, 0.095, marbleWhite, spX, 0.11, spZ));
  m.add(box(0.115, 0.018, 0.115, travertine, spX, 0.16, spZ));

  // Вращающаяся армиллярная сфера с меридианными кольцами и земным шаром (medRotor, ось Y)
  const medRotor = new THREE.Group();
  medRotor.position.set(spX, 0.24, spZ);

  const ringV1 = cyl(0.064, 0.064, 0.01, 18, brass, 0, 0, 0);
  ringV1.rotation.x = Math.PI / 2;
  medRotor.add(ringV1);

  const ringV2 = cyl(0.064, 0.064, 0.01, 18, goldAccent, 0, 0, 0);
  ringV2.rotation.z = Math.PI / 2;
  medRotor.add(ringV2);

  const ecliptic = cyl(0.068, 0.068, 0.01, 18, brass, 0, 0, 0);
  ecliptic.rotation.x = 0.42;
  medRotor.add(ecliptic);

  // Земной глобус в центре армиллярной сферы
  medRotor.add(cyl(0.024, 0.024, 0.036, 12, 0x0284c7, 0, 0, 0));

  m.add(medRotor);

  // 6. Мраморные скамьи диспутов по бокам дворика и входные пилястры с факелами-фонарями
  for (const bx of [-0.14, 0.14]) {
    m.add(box(0.045, 0.035, 0.15, marbleWhite, bx, 0.062, 0.14));
  }
  for (const px of [-0.26, 0.26]) {
    m.add(box(0.048, 0.14, 0.048, travertine, px, 0.11, 0.34));
    m.add(box(0.032, 0.04, 0.032, 0xfef08a, px, 0.2, 0.34, 0xf59e0b));
  }

  return { group: m, rotor: medRotor };
}

function buildIndustrialUniversity() {
  const m = new THREE.Group();
  const stone = 0x475569;
  const lightStone = 0x94a3b8;
  const brick = 0x991b1b;
  const darkBrick = 0x7f1d1d;
  const roofSlate = 0x1e293b;
  const copperGreen = 0x0d9488;
  const brass = 0xd97706;

  m.add(box(0.9, 0.03, 0.9, stone, 0, 0.015, 0));
  m.add(box(0.84, 0.012, 0.84, lightStone, 0, 0.036, 0));

  m.add(box(0.78, 0.06, 0.44, stone, 0, 0.07, -0.14));
  m.add(box(0.74, 0.48, 0.4, brick, 0, 0.34, -0.14));
  m.add(pitchedRoof(0.8, 0.2, 0.46, roofSlate, 0, 0.58, -0.14));

  for (const dx of [-0.34, -0.16, 0.16, 0.34]) {
    m.add(box(0.042, 0.5, 0.43, darkBrick, dx, 0.34, -0.14));
  }

  for (const fy of [0.24, 0.44]) {
    for (const dx of [-0.25, 0.0, 0.25]) {
      m.add(box(0.11, 0.11, 0.025, 0xfef08a, dx, fy, 0.065, 0xf59e0b));
    }
  }

  m.add(box(0.24, 0.1, 0.12, lightStone, 0, 0.09, 0.1));
  m.add(box(0.2, 0.36, 0.08, darkBrick, 0, 0.3, 0.08));
  m.add(pitchedRoof(0.24, 0.12, 0.12, stone, 0, 0.48, 0.08));

  m.add(box(0.22, 0.28, 0.22, brick, 0, 0.86, -0.14));
  m.add(cyl(0.12, 0.13, 0.14, 16, lightStone, 0, 1.07, -0.14));
  m.add(cone(0.14, 0.14, 16, copperGreen, 0, 1.21, -0.14));
  m.add(cyl(0.008, 0.014, 0.1, 6, brass, 0, 1.32, -0.14));

  for (const [bx, bz] of [
    [-0.22, 0.26],
    [0.22, 0.26],
  ]) {
    m.add(box(0.18, 0.04, 0.07, lightStone, bx, 0.06, bz));
  }

  return m;
}

function buildModernUniversity() {
  const m = new THREE.Group();
  const concrete = 0x64748b;
  const deck = 0xcbd5e1;
  const wallWhite = 0xf8fafc;
  const accentBlue = 0x0284c7;
  const steel = 0x334155;
  const lawnGreen = 0x16a34a;

  m.add(box(0.9, 0.03, 0.9, concrete, 0, 0.015, 0));
  m.add(box(0.84, 0.012, 0.84, deck, 0, 0.036, 0));

  m.add(box(0.76, 0.56, 0.4, wallWhite, 0, 0.32, -0.16));
  m.add(box(0.78, 0.045, 0.42, accentBlue, 0, 0.58, -0.16));
  m.add(box(0.8, 0.03, 0.44, steel, 0, 0.615, -0.16));

  for (const fy of [0.26, 0.45]) {
    m.add(box(0.68, 0.11, 0.025, 0xbae6fd, 0, fy, 0.045, 0x38bdf8));
  }

  m.add(box(0.32, 0.16, 0.18, wallWhite, 0, 0.12, 0.12));
  m.add(box(0.28, 0.09, 0.025, 0xbae6fd, 0, 0.13, 0.215, 0x38bdf8));
  m.add(box(0.34, 0.025, 0.2, accentBlue, 0, 0.21, 0.12));

  m.add(cyl(0.13, 0.13, 0.14, 20, wallWhite, 0.22, 0.69, -0.16));
  m.add(cone(0.14, 0.13, 20, accentBlue, 0.22, 0.825, -0.16));

  for (const lx of [-0.26, 0.26]) {
    m.add(box(0.2, 0.022, 0.2, lawnGreen, lx, 0.052, 0.26));
  }

  return m;
}

export function buildUniversity(g) {
  const med = buildMedievalUniversity();
  const industrial = buildIndustrialUniversity();
  const modern = buildModernUniversity();
  industrial.visible = false;
  modern.visible = false;

  g.add(med.group, industrial, modern);
  g.userData.rotor = med.rotor;
  g.userData.rotorAxis = "y";
  g.userData.eraModels = {
    medieval: med.group,
    industrial,
    modern,
  };

  return 1.3;
}
