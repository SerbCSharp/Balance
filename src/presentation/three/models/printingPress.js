import * as THREE from "three";
import {
  box,
  cyl,
  cone,
  pitchedRoof,
  romanArch,
  pedimentWindow,
  tiledRoof,
} from "../meshPrimitives.js";

function buildMedievalPrintingPress() {
  // Архитектура II эпохи (Ренессанс — Антверпенский печатный дом Плантена-Моретуса XVI века)
  const m = new THREE.Group();
  const stone = 0x64748b;
  const darkStone = 0x475569;
  const lightStone = 0x94a3b8;
  const travertine = 0xcbd5e1;
  const marbleWhite = 0xf8fafc;
  const brick = 0x991b1b;
  const darkBrick = 0x7f1d1d;
  const darkWood = 0x451a03;
  const oakWood = 0x78350f;
  const warmTimber = 0x92400e;
  const limePlaster = 0xfef3c7;
  const stuccoGold = 0xfde68a;
  const coppiTile = 0x9a3412;
  const coppiDark = 0x7c2d12;
  const paperWhite = 0xffffff;
  const paperCream = 0xf8fafc;
  const bookCrimson = 0xb91c1c;
  const bookCobalt = 0x1d4ed8;
  const bookEmerald = 0x15803d;
  const brass = 0xd97706;
  const iron = 0x1e293b;

  // 1. Булыжный двор печатного дома с каменным поребриком
  m.add(box(0.9, 0.03, 0.9, darkStone, 0, 0.015, 0));
  m.add(box(0.84, 0.01, 0.84, lightStone, 0, 0.035, 0));

  // 2. Левое высокое крыло — кирпично-белокаменный купеческий дом со ступенчатым ренессансным щипцом
  const lx = -0.17;
  const lz = -0.17;

  m.add(box(0.38, 0.055, 0.42, darkStone, lx, 0.068, lz));
  m.add(box(0.36, 0.52, 0.4, brick, lx, 0.355, lz));

  // Белокаменные горизонтальные тяги и перевязанный угловой руст
  for (const hy of [0.22, 0.38, 0.56]) {
    m.add(box(0.385, 0.02, 0.425, travertine, lx, hy, lz));
  }
  for (let row = 0; row < 5; row++) {
    const ry = 0.14 + row * 0.09;
    const isLongX = row % 2 === 0;
    const qw = isLongX ? 0.052 : 0.036;
    const qd = isLongX ? 0.036 : 0.052;
    const ox = 0.184 - qw / 2;
    const oz = 0.204 - qd / 2;
    for (const sx of [-1, 1]) {
      for (const sz of [-1, 1]) {
        m.add(box(qw, 0.044, qd, travertine, lx + sx * ox, ry, lz + sz * oz));
      }
    }
  }

  // Рельефная черепичная кровля coppi и двусторонний ступенчатый щипец
  m.add(tiledRoof(0.42, 0.26, 0.44, coppiTile, coppiDark, lx, 0.615, lz));

  for (const sideZ of [1, -1]) {
    const gableZ = lz + sideZ * 0.232;
    m.add(box(0.35, 0.082, 0.03, brick, lx, 0.654, gableZ));
    m.add(box(0.25, 0.08, 0.03, brick, lx, 0.734, gableZ));
    m.add(box(0.15, 0.08, 0.03, brick, lx, 0.814, gableZ));
    m.add(box(0.085, 0.06, 0.03, brick, lx, 0.884, gableZ));

    m.add(box(0.38, 0.018, 0.038, marbleWhite, lx, 0.698, gableZ));
    m.add(box(0.28, 0.018, 0.038, marbleWhite, lx, 0.778, gableZ));
    m.add(box(0.18, 0.018, 0.038, marbleWhite, lx, 0.858, gableZ));
    m.add(cone(0.022, 0.058, 8, brass, lx, 0.942, gableZ));

    for (const px of [lx - 0.125, lx + 0.125]) {
      m.add(
        cone(0.014, 0.038, 6, travertine, px, 0.804, gableZ + sideZ * 0.012),
      );
    }

    const atticZ = gableZ + sideZ * 0.014;
    m.add(box(0.084, 0.094, 0.018, travertine, lx, 0.725, atticZ));
    m.add(
      box(
        0.062,
        0.072,
        0.022,
        0xfef08a,
        lx,
        0.725,
        atticZ + sideZ * 0.002,
        0xf59e0b,
      ),
    );
  }

  // Окна наборного зала на высоком крыле с контрастными сандриками
  for (const [wx, wy, ww, wh] of [
    [lx - 0.088, 0.47, 0.064, 0.086],
    [lx + 0.088, 0.47, 0.064, 0.086],
    [lx - 0.088, 0.3, 0.064, 0.078],
    [lx + 0.088, 0.3, 0.064, 0.078],
  ]) {
    m.add(pedimentWindow(ww, wh, wx, wy, lz + 0.204));
  }

  // Парадный арочный портал печатного дома
  const portalZ = lz + 0.2;
  m.add(box(0.19, 0.03, 0.08, travertine, lx, 0.055, portalZ + 0.04));
  for (const px of [lx - 0.056, lx + 0.056]) {
    m.add(box(0.026, 0.145, 0.03, travertine, px, 0.142, portalZ + 0.012));
  }
  m.add(
    romanArch(
      0.043,
      0.026,
      0.03,
      travertine,
      lx,
      0.215,
      portalZ + 0.012,
      marbleWhite,
    ),
  );
  m.add(box(0.088, 0.145, 0.024, oakWood, lx, 0.142, portalZ + 0.01));

  // 3. Правое пристроенное крыло — светлая книжная лавка и переплётная с поперечной черепичной кровлей
  const rx = 0.2;
  const rz = -0.18;

  m.add(box(0.36, 0.055, 0.38, darkStone, rx, 0.068, rz));
  m.add(box(0.34, 0.34, 0.36, limePlaster, rx, 0.265, rz));
  m.add(box(0.37, 0.026, 0.39, travertine, rx, 0.445, rz));
  m.add(box(0.36, 0.02, 0.38, travertine, rx, 0.275, rz));

  // Окна переплётной мастерской с треугольными сандриками
  for (const wx of [rx - 0.082, rx + 0.082]) {
    m.add(pedimentWindow(0.064, 0.078, wx, 0.358, rz + 0.184));
  }
  // Дверь книжной лавки в каменном наличнике
  m.add(box(0.125, 0.175, 0.022, travertine, rx + 0.07, 0.183, rz + 0.181));
  m.add(box(0.1, 0.165, 0.026, oakWood, rx + 0.07, 0.178, rz + 0.183));

  // Поперечная рельефная черепичная кровля coppi с консолями и люкарной с окошком
  const rightRoof = tiledRoof(
    0.4,
    0.17,
    0.38,
    coppiTile,
    coppiDark,
    rx,
    0.458,
    rz,
  );
  rightRoof.rotation.y = Math.PI / 2;
  m.add(rightRoof);
  for (const cx of [rx - 0.11, rx + 0.02, rx + 0.13]) {
    m.add(box(0.02, 0.026, 0.05, darkWood, cx, 0.432, rz + 0.195));
  }

  m.add(box(0.095, 0.085, 0.09, stuccoGold, rx - 0.04, 0.535, rz + 0.15));
  m.add(
    pitchedRoof(0.125, 0.052, 0.11, coppiTile, rx - 0.04, 0.578, rz + 0.15),
  );
  m.add(box(0.058, 0.058, 0.018, travertine, rx - 0.04, 0.535, rz + 0.196));
  m.add(
    box(0.04, 0.04, 0.022, 0xfef08a, rx - 0.04, 0.535, rz + 0.198, 0xf59e0b),
  );

  // Кирпичная труба на стыке корпусов с чёрным устьем дымохода
  m.add(box(0.1, 0.3, 0.1, darkBrick, 0.03, 0.72, -0.26));
  m.add(box(0.13, 0.022, 0.13, travertine, 0.03, 0.87, -0.26));
  m.add(box(0.072, 0.01, 0.072, 0x0f172a, 0.03, 0.882, -0.26));

  // Цеховой знак гильдии печатников (латунный раскрытый фолиант на кованом кронштейне, без Z-fighting)
  m.add(box(0.11, 0.016, 0.016, iron, lx - 0.21, 0.48, lz + 0.22));
  m.add(box(0.055, 0.068, 0.016, brass, lx - 0.24, 0.43, lz + 0.22));
  m.add(box(0.042, 0.054, 0.024, paperWhite, lx - 0.24, 0.43, lz + 0.22));

  // 4. Наборная касса-реал со шрифтами и стопка чистой бумаги (слева спереди)
  const caseX = -0.32;
  const caseZ = 0.22;
  m.add(box(0.15, 0.14, 0.12, oakWood, caseX, 0.11, caseZ));
  const typeTray = box(0.16, 0.018, 0.14, warmTimber, caseX, 0.19, caseZ);
  typeTray.rotation.x = 0.28;
  m.add(typeTray);
  const leadFont = box(0.13, 0.01, 0.11, lightStone, caseX, 0.196, caseZ);
  leadFont.rotation.x = 0.28;
  m.add(leadFont);
  m.add(box(0.09, 0.045, 0.11, paperCream, caseX, 0.062, 0.34));

  // 5. Деревянный винтовой печатный станок Гутенберга (рукоять винта отведена вперёд под 60°)
  const prX = -0.035;
  const prZ = 0.25;

  m.add(box(0.18, 0.024, 0.15, darkWood, prX, 0.052, prZ));
  for (const sx of [prX - 0.07, prX + 0.07]) {
    m.add(box(0.024, 0.28, 0.028, oakWood, sx, 0.2, prZ));
  }
  m.add(box(0.18, 0.034, 0.04, darkWood, prX, 0.33, prZ));
  m.add(box(0.12, 0.02, 0.1, warmTimber, prX, 0.23, prZ));

  m.add(box(0.125, 0.024, 0.16, oakWood, prX, 0.15, prZ + 0.02));
  m.add(box(0.085, 0.012, 0.11, iron, prX, 0.166, prZ + 0.02));
  m.add(box(0.066, 0.008, 0.078, paperWhite, prX, 0.175, prZ + 0.02));

  const screwGroup = new THREE.Group();
  screwGroup.position.set(prX, 0.28, prZ);
  screwGroup.rotation.y = -Math.PI / 3;
  screwGroup.add(cyl(0.015, 0.015, 0.11, 10, iron, 0, 0, 0));
  screwGroup.add(box(0.085, 0.014, 0.014, oakWood, 0.032, 0.01, 0));
  screwGroup.add(cyl(0.012, 0.012, 0.034, 8, brass, 0.072, 0.01, 0));
  m.add(screwGroup);

  // 6. Книжный прилавок с переплетёнными фолиантами (справа спереди)
  m.add(box(0.29, 0.08, 0.15, oakWood, 0.245, 0.078, 0.285));
  m.add(box(0.31, 0.018, 0.17, darkWood, 0.245, 0.125, 0.285));

  for (const [bx, by, bw, bd, col] of [
    [0.155, 0.15, 0.08, 0.105, bookCrimson],
    [0.155, 0.18, 0.075, 0.1, bookCobalt],
    [0.155, 0.208, 0.07, 0.09, bookEmerald],
    [0.265, 0.15, 0.085, 0.11, bookCobalt],
    [0.265, 0.18, 0.08, 0.1, bookCrimson],
    [0.345, 0.15, 0.06, 0.085, paperWhite],
  ]) {
    m.add(box(bw, 0.024, bd, col, bx, by, 0.285));
    m.add(box(bw - 0.01, 0.016, bd - 0.01, paperCream, bx, by, 0.287));
  }

  return m;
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
  g.add(med, industrial, modern);
  g.userData.eraModels = {
    medieval: med,
    industrial,
    modern,
  };
  g.userData.eraChimneys = {
    medieval: [{ x: 0.03, y: 0.9, z: -0.26, color: "light", scale: 0.65 }],
    industrial: [{ x: 0.34, y: 1.0, z: -0.24, color: "dark" }],
    modern: Array.of(),
  };
  g.userData.chimneys = g.userData.eraChimneys.medieval;
  return 1.04;
}
