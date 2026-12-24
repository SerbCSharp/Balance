import * as THREE from "three";
import { box, cyl, pitchedRoof } from "../meshPrimitives.js";

function buildMedievalPrintingPress() {
  // Архитектура II эпохи (Ренессанс — Типография и книжный дом Плантена-Мануция XVI века)
  const m = new THREE.Group();
  const stone = 0x64748b;
  const darkStone = 0x475569;
  const lightStone = 0x94a3b8;
  const travertine = 0xcbd5e1;
  const darkWood = 0x451a03;
  const oakWood = 0x78350f;
  const warmTimber = 0x92400e;
  const limePlaster = 0xfef3c7;
  const stuccoGold = 0xfde68a;
  const coppiTile = 0x9a3412;
  const paperWhite = 0xffffff;
  const paperCream = 0xf8fafc;
  const bookCrimson = 0xb91c1c;
  const bookCobalt = 0x1d4ed8;
  const bookEmerald = 0x15803d;
  const brass = 0xd97706;
  const iron = 0x1e293b;

  // 1. Булыжный двор печатного дома с каменным поребриком (верх y = 0.04)
  m.add(box(0.9, 0.03, 0.9, darkStone, 0, 0.015, 0));
  m.add(box(0.84, 0.01, 0.84, lightStone, 0, 0.035, 0));

  // 2. Двухэтажный ренессансный дом печатников с угловым рустом и ступенчатым фронтоном (сзади)
  const hx = 0.02;
  const hz = -0.17;

  // Каменный цоколь и первый этаж с угловым рустом (y = 0.04..0.32)
  m.add(box(0.64, 0.055, 0.42, darkStone, hx, 0.068, hz));
  m.add(box(0.6, 0.22, 0.38, lightStone, hx, 0.205, hz));

  // Угловой каменный руст на всех 4 углах нижнего этажа
  for (let row = 0; row < 4; row++) {
    const ry = 0.12 + row * 0.05;
    const isLongX = row % 2 === 0;
    const qw = isLongX ? 0.088 : 0.056;
    const qd = isLongX ? 0.056 : 0.088;
    const ox = 0.304 - qw / 2;
    const oz = 0.194 - qd / 2;
    for (const sx of [-1, 1]) {
      for (const sz of [-1, 1]) {
        m.add(box(qw, 0.042, qd, travertine, hx + sx * ox, ry, hz + sz * oz));
      }
    }
  }

  // Межэтажный пояс marcapiano и светлый наборно-корректорский второй этаж (y = 0.32..0.54)
  m.add(box(0.63, 0.026, 0.41, travertine, hx, 0.328, hz));
  m.add(box(0.58, 0.19, 0.36, limePlaster, hx, 0.436, hz));
  m.add(box(0.62, 0.024, 0.4, travertine, hx, 0.542, hz));

  // Окованная дверь книжной лавки и два окна первого яруса (без крестов)
  m.add(box(0.115, 0.19, 0.024, oakWood, hx - 0.17, 0.19, hz + 0.192));
  for (const hy of [0.14, 0.24]) {
    m.add(box(0.1, 0.012, 0.028, iron, hx - 0.17, hy, hz + 0.194));
  }
  for (const wx of [hx + 0.02, hx + 0.18]) {
    m.add(box(0.095, 0.095, 0.022, travertine, wx, 0.21, hz + 0.192));
    m.add(box(0.072, 0.072, 0.026, 0xfef08a, wx, 0.21, hz + 0.195, 0xf59e0b));
  }

  // Три больших светлых окна верхнего наборного зала (без крестов)
  for (const wx of [hx - 0.17, hx, hx + 0.17]) {
    m.add(box(0.1, 0.11, 0.022, travertine, wx, 0.438, hz + 0.182));
    m.add(box(0.078, 0.088, 0.026, 0xfef08a, wx, 0.438, hz + 0.185, 0xf59e0b));
    m.add(box(0.114, 0.014, 0.03, stone, wx, 0.378, hz + 0.184));
  }

  // 3. Терракотовая кровля coppi на консолях и ренессансный ступенчатый щипец с чердачным люком
  m.add(pitchedRoof(0.68, 0.24, 0.46, coppiTile, hx, 0.554, hz));
  m.add(box(0.034, 0.034, 0.48, darkWood, hx, 0.794, hz));
  for (const cx of [hx - 0.23, hx - 0.08, hx + 0.08, hx + 0.23]) {
    m.add(box(0.02, 0.028, 0.055, darkWood, cx, 0.54, hz + 0.2));
  }

  // Ступенчатый ренессансный щипец-фронтон по центру фасада
  m.add(box(0.24, 0.075, 0.03, stuccoGold, hx, 0.59, hz + 0.2));
  m.add(box(0.15, 0.075, 0.03, stuccoGold, hx, 0.665, hz + 0.2));
  m.add(box(0.265, 0.018, 0.038, travertine, hx, 0.632, hz + 0.2));
  m.add(box(0.175, 0.018, 0.038, travertine, hx, 0.707, hz + 0.2));
  m.add(box(0.075, 0.08, 0.024, oakWood, hx, 0.61, hz + 0.206));

  // Цеховой знак гильдии печатников (латунный раскрытый фолиант на кованом кронштейне)
  m.add(box(0.11, 0.016, 0.016, iron, hx - 0.33, 0.46, hz + 0.21));
  m.add(box(0.055, 0.068, 0.018, brass, hx - 0.36, 0.41, hz + 0.22));
  m.add(box(0.042, 0.054, 0.022, paperWhite, hx - 0.36, 0.41, hz + 0.222));

  // 4. Живая анимация: деревянный винтовой печатный станок Гутенберга (medRotor, слева спереди)
  const prX = -0.27;
  const prZ = 0.21;

  // Дубовые лапы и две массивные вертикальные стойки станка
  m.add(box(0.22, 0.024, 0.16, darkWood, prX, 0.052, prZ));
  for (const sx of [prX - 0.085, prX + 0.085]) {
    m.add(box(0.028, 0.3, 0.032, oakWood, sx, 0.21, prZ));
  }
  // Верхняя перекладина (голова станка) и пиама (прижимная плита)
  m.add(box(0.22, 0.038, 0.045, darkWood, prX, 0.35, prZ));
  m.add(box(0.14, 0.022, 0.11, warmTimber, prX, 0.24, prZ));

  // Талер (печатный стол) с набранной шрифтовой формой и свежим белым оттиском
  m.add(box(0.15, 0.026, 0.18, oakWood, prX, 0.155, prZ + 0.02));
  m.add(box(0.1, 0.012, 0.12, iron, prX, 0.172, prZ + 0.02));
  m.add(box(0.085, 0.008, 0.1, paperWhite, prX, 0.179, prZ + 0.03));

  // Вращающийся винтовой шпиндель и длинный рычаг-кука (medRotor, ось Y)
  const medRotor = new THREE.Group();
  medRotor.position.set(prX, 0.295, prZ);
  medRotor.add(cyl(0.016, 0.016, 0.12, 10, iron, 0, 0, 0));
  medRotor.add(box(0.18, 0.016, 0.016, oakWood, 0.065, 0.01, 0));
  medRotor.add(cyl(0.014, 0.014, 0.04, 8, brass, 0.15, 0.01, 0));
  m.add(medRotor);

  // 5. Наборная касса-реал со шрифтами и вешалка со свежеотпечатанными листами (в центре спереди)
  const caseX = -0.05;
  const caseZ = 0.22;
  m.add(box(0.16, 0.14, 0.12, oakWood, caseX, 0.11, caseZ));
  const typeTray = box(0.17, 0.018, 0.14, warmTimber, caseX, 0.19, caseZ);
  typeTray.rotation.x = 0.28;
  m.add(typeTray);
  // Ячейки со свинцовыми литерами в наборной кассе
  const leadFont = box(0.14, 0.01, 0.11, lightStone, caseX, 0.196, caseZ);
  leadFont.rotation.x = 0.28;
  m.add(leadFont);

  // Стопка чистой бумаги для печати рядом с кассой
  m.add(box(0.09, 0.045, 0.11, paperCream, caseX, 0.062, 0.34));

  // 6. Книжный прилавок с переплетёнными фолиантами и золотыми застёжками (справа спереди)
  m.add(box(0.32, 0.08, 0.16, oakWood, 0.22, 0.078, 0.28));
  m.add(box(0.34, 0.018, 0.18, darkWood, 0.22, 0.125, 0.28));

  // Стопки переплетённых ренессансных фолиантов (красный, синий, изумрудный сафьян + белые обрезы страниц)
  for (const [bx, by, bw, bd, col] of [
    [0.12, 0.15, 0.085, 0.11, bookCrimson],
    [0.12, 0.18, 0.08, 0.105, bookCobalt],
    [0.12, 0.208, 0.075, 0.095, bookEmerald],
    [0.24, 0.15, 0.09, 0.115, bookCobalt],
    [0.24, 0.18, 0.085, 0.105, bookCrimson],
    [0.33, 0.15, 0.065, 0.09, paperWhite],
  ]) {
    m.add(box(bw, 0.024, bd, col, bx, by, 0.28));
    m.add(box(bw - 0.01, 0.016, bd - 0.01, paperCream, bx, by, 0.282));
  }

  return { group: m, rotor: medRotor };
}

function buildIndustrialPrintingPress() {
  const m = new THREE.Group();
  const stone = 0x475569;
  const brick = 0x991b1b;
  const darkBrick = 0x7f1d1d;
  const steel = 0x334155;
  const iron = 0x1e293b;
  const brass = 0xd97706;
  const paperWhite = 0xffffff;
  const bookBlue = 0x1d4ed8;
  const bookRed = 0xdc2626;

  m.add(box(0.88, 0.03, 0.88, stone, 0, 0.015, 0));

  m.add(box(0.68, 0.52, 0.48, brick, -0.05, 0.28, -0.12));
  for (const dx of [-0.37, -0.16, 0.06, 0.27]) {
    m.add(box(0.045, 0.54, 0.51, darkBrick, dx, 0.28, -0.12));
  }
  m.add(pitchedRoof(0.74, 0.18, 0.54, steel, -0.05, 0.54, -0.12));

  for (const fy of [0.22, 0.42]) {
    for (const dx of [-0.26, -0.05, 0.16]) {
      m.add(box(0.12, 0.11, 0.025, 0xfef08a, dx, fy, 0.125, 0xf59e0b));
    }
  }

  m.add(box(0.16, 0.2, 0.16, darkBrick, 0.34, 0.12, -0.24));
  m.add(cyl(0.048, 0.065, 0.78, 12, brick, 0.34, 0.58, -0.24));
  m.add(cyl(0.068, 0.068, 0.025, 12, iron, 0.34, 0.96, -0.24));

  m.add(box(0.28, 0.14, 0.16, iron, -0.22, 0.1, 0.25));
  for (const [rx, ry] of [
    [-0.29, 0.19],
    [-0.15, 0.19],
  ]) {
    const roll = cyl(0.045, 0.045, 0.13, 12, paperWhite, rx, ry, 0.25);
    roll.rotation.x = Math.PI / 2;
    m.add(roll);
    const gear = cyl(0.036, 0.036, 0.015, 12, brass, rx, ry, 0.325);
    gear.rotation.x = Math.PI / 2;
    m.add(gear);
  }

  m.add(box(0.32, 0.06, 0.18, steel, 0.18, 0.06, 0.27));
  for (const [bx, by, col] of [
    [0.09, 0.115, bookRed],
    [0.09, 0.15, bookBlue],
    [0.24, 0.115, bookBlue],
    [0.24, 0.15, bookRed],
  ]) {
    m.add(box(0.11, 0.032, 0.13, col, bx, by, 0.27));
  }

  return m;
}

function buildModernPrintingPress() {
  const m = new THREE.Group();
  const concrete = 0x64748b;
  const wallLight = 0xf8fafc;
  const accentBlue = 0x0284c7;
  const steel = 0x334155;
  const paperWhite = 0xffffff;
  const bookCyan = 0x0ea5e9;
  const bookOrange = 0xf97316;

  m.add(box(0.88, 0.03, 0.88, concrete, 0, 0.015, 0));

  m.add(box(0.74, 0.48, 0.48, wallLight, -0.03, 0.26, -0.12));
  m.add(box(0.76, 0.045, 0.5, accentBlue, -0.03, 0.48, -0.12));
  m.add(pitchedRoof(0.78, 0.14, 0.52, steel, -0.03, 0.505, -0.12));

  for (const dx of [-0.24, 0.18]) {
    m.add(box(0.2, 0.13, 0.025, 0xbae6fd, dx, 0.32, 0.125, 0x38bdf8));
  }

  m.add(box(0.36, 0.18, 0.16, steel, -0.18, 0.12, 0.25));
  for (const rx of [-0.27, -0.18, -0.09]) {
    const cylUnit = cyl(0.035, 0.035, 0.18, 12, accentBlue, rx, 0.22, 0.25);
    cylUnit.rotation.x = Math.PI / 2;
    m.add(cylUnit);
  }

  m.add(box(0.32, 0.03, 0.18, steel, 0.22, 0.045, 0.27));
  for (const [bx, by, col] of [
    [0.14, 0.085, bookCyan],
    [0.14, 0.125, paperWhite],
    [0.29, 0.085, bookOrange],
    [0.29, 0.125, bookCyan],
  ]) {
    m.add(box(0.11, 0.035, 0.13, col, bx, by, 0.27));
  }

  return m;
}

export function buildPrintingPress(g) {
  const med = buildMedievalPrintingPress();
  const industrial = buildIndustrialPrintingPress();
  const modern = buildModernPrintingPress();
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
  g.userData.eraChimneys = {
    medieval: Array.of(),
    industrial: [{ x: 0.34, y: 1.0, z: -0.24, color: "dark" }],
    modern: Array.of(),
  };
  g.userData.chimneys = g.userData.eraChimneys.medieval;
  return 0.98;
}
