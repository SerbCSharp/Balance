import * as THREE from "three";
import { box, cyl, pitchedRoof } from "../meshPrimitives.js";

function buildMedievalWeaverManufactory() {
  // Архитектура II эпохи (Ренессанс — Флорентийская гильдия ткачей и красильщиков XVI века)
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
  const clothCrimson = 0xb91c1c;
  const clothCobalt = 0x1d4ed8;
  const clothGold = 0xd97706;
  const clothCream = 0xf8fafc;
  const iron = 0x1e293b;
  const brass = 0xd97706;

  // 1. Булыжный двор гильдейской мануфактуры с поребриком (верх y = 0.04)
  m.add(box(0.9, 0.03, 0.9, darkStone, 0, 0.015, 0));
  m.add(box(0.84, 0.01, 0.84, lightStone, 0, 0.035, 0));

  // 2. Двухэтажный городской гильдейский дом ткачей с рустованным первым этажом (сзади)
  const hx = 0.02;
  const hz = -0.17;

  // Каменный цоколь и первый этаж с угловым рустом (y = 0.04..0.32)
  m.add(box(0.66, 0.055, 0.42, darkStone, hx, 0.068, hz));
  m.add(box(0.62, 0.22, 0.38, lightStone, hx, 0.205, hz));

  // Угловой каменный руст на всех 4 углах нижнего этажа
  for (let row = 0; row < 4; row++) {
    const ry = 0.12 + row * 0.05;
    const isLongX = row % 2 === 0;
    const qw = isLongX ? 0.088 : 0.056;
    const qd = isLongX ? 0.056 : 0.088;
    const ox = 0.314 - qw / 2;
    const oz = 0.194 - qd / 2;
    for (const sx of [-1, 1]) {
      for (const sz of [-1, 1]) {
        m.add(box(qw, 0.042, qd, travertine, hx + sx * ox, ry, hz + sz * oz));
      }
    }
  }

  // Межэтажный пояс marcapiano и светлый ткацкий этаж второго яруса (y = 0.32..0.54)
  m.add(box(0.65, 0.026, 0.41, travertine, hx, 0.328, hz));
  m.add(box(0.6, 0.19, 0.36, limePlaster, hx, 0.436, hz));
  m.add(box(0.64, 0.024, 0.4, travertine, hx, 0.542, hz));

  // Окованная дверь по центру (не перекрыта ткацким станком!) и два окна первого яруса
  m.add(box(0.115, 0.19, 0.024, oakWood, hx - 0.02, 0.19, hz + 0.192));
  for (const hy of [0.14, 0.24]) {
    m.add(box(0.1, 0.012, 0.028, iron, hx - 0.02, hy, hz + 0.194));
  }
  for (const wx of [hx - 0.2, hx + 0.18]) {
    m.add(box(0.095, 0.095, 0.022, travertine, wx, 0.21, hz + 0.192));
    m.add(box(0.072, 0.072, 0.026, 0xfef08a, wx, 0.21, hz + 0.195, 0xf59e0b));
  }

  // Три больших окна верхнего ткацкого зала для максимального освещения станков (без крестов)
  for (const wx of [hx - 0.18, hx, hx + 0.18]) {
    m.add(box(0.105, 0.11, 0.022, travertine, wx, 0.438, hz + 0.182));
    m.add(box(0.082, 0.088, 0.026, 0xfef08a, wx, 0.438, hz + 0.185, 0xf59e0b));
    m.add(box(0.118, 0.014, 0.03, stone, wx, 0.378, hz + 0.184));
  }

  // 3. Терракотовая кровля coppi с глубоким выносом на деревянных консолях и чердачной сушильней
  m.add(pitchedRoof(0.7, 0.22, 0.46, coppiTile, hx, 0.554, hz));
  m.add(box(0.034, 0.034, 0.48, darkWood, hx, 0.774, hz));
  for (const cx of [hx - 0.24, hx - 0.08, hx + 0.08, hx + 0.24]) {
    m.add(box(0.02, 0.028, 0.055, darkWood, cx, 0.54, hz + 0.2));
  }

  // Слуховой чердачный люк со шкивом и свисающим полотном сукна на проветривании
  m.add(box(0.11, 0.09, 0.09, stuccoGold, hx, 0.64, hz + 0.19));
  m.add(pitchedRoof(0.14, 0.055, 0.11, coppiTile, hx, 0.685, hz + 0.19));
  m.add(box(0.068, 0.08, 0.012, clothCrimson, hx, 0.59, hz + 0.238));

  // Цеховая вывеска гильдии ткачей на кованом кронштейне слева
  m.add(box(0.11, 0.016, 0.016, iron, hx - 0.34, 0.46, hz + 0.21));
  const guildSign = cyl(0.04, 0.04, 0.016, 12, brass, hx - 0.37, 0.405, hz + 0.23);
  guildSign.rotation.z = Math.PI / 2;
  m.add(guildSign);

  // 4. Живая анимация: большое прядильно-мотальное колесо (medRotor) и ткацкий стан (слева спереди)
  const wheelX = -0.3;
  const wheelZ = 0.2;

  // Станина прялки и стойки оси колеса
  m.add(box(0.09, 0.024, 0.22, darkWood, wheelX, 0.052, wheelZ));
  for (const sx of [wheelX - 0.028, wheelX + 0.028]) {
    m.add(box(0.016, 0.17, 0.02, oakWood, sx, 0.145, wheelZ - 0.03));
  }
  // Веретённый блок спереди
  m.add(box(0.018, 0.12, 0.018, oakWood, wheelX, 0.12, wheelZ + 0.085));
  m.add(cyl(0.018, 0.018, 0.045, 8, clothCream, wheelX, 0.175, wheelZ + 0.085));

  // Вращающееся прядильное колесо со спицами (medRotor, ось X)
  const medRotor = new THREE.Group();
  medRotor.position.set(wheelX, 0.2, wheelZ - 0.03);
  const rim = cyl(0.095, 0.095, 0.018, 16, oakWood, 0, 0, 0);
  rim.rotation.z = Math.PI / 2;
  medRotor.add(rim);
  medRotor.add(box(0.012, 0.18, 0.012, darkWood, 0, 0, 0));
  medRotor.add(box(0.012, 0.012, 0.18, darkWood, 0, 0, 0));
  m.add(medRotor);

  // Горизонтальный деревянный ткацкий станок рядом с прялкой (по центру-слева спереди)
  const loomX = -0.11;
  const loomZ = 0.24;
  for (const dx of [loomX - 0.075, loomX + 0.075]) {
    for (const dz of [loomZ - 0.085, loomZ + 0.085]) {
      m.add(box(0.022, 0.24, 0.022, darkWood, dx, 0.16, dz));
    }
  }
  m.add(box(0.17, 0.02, 0.19, oakWood, loomX, 0.275, loomZ));
  // Натянутая основа и вытканное красное полотно на стане
  m.add(box(0.13, 0.012, 0.15, clothCrimson, loomX, 0.165, loomZ));
  m.add(box(0.145, 0.028, 0.028, clothCream, loomX, 0.165, loomZ - 0.075));

  // 5. Красильные чаны с индиго и кошенилью + бракеражный прилавок с рулонами ткани (справа спереди)
  for (const [vx, vz, dyeCol] of [
    [0.14, 0.12, clothCobalt],
    [0.29, 0.12, clothCrimson],
  ]) {
    m.add(cyl(0.058, 0.052, 0.11, 12, oakWood, vx, 0.092, vz));
    for (const hy of [0.068, 0.125]) {
      m.add(cyl(0.06, 0.06, 0.011, 12, iron, vx, hy, vz));
    }
    m.add(cyl(0.048, 0.048, 0.008, 12, dyeCol, vx, 0.148, vz));
  }

  // Прилавок с готовыми рулонами шёлка и сукна (справа спереди)
  m.add(box(0.28, 0.08, 0.14, oakWood, 0.22, 0.078, 0.3));
  m.add(box(0.3, 0.018, 0.16, darkWood, 0.22, 0.125, 0.3));

  for (const [rx, ry, col] of [
    [0.15, 0.152, clothCrimson],
    [0.22, 0.152, clothCobalt],
    [0.29, 0.152, clothGold],
    [0.185, 0.186, clothCream],
    [0.255, 0.186, clothCrimson],
  ]) {
    const roll = cyl(0.022, 0.022, 0.13, 10, col, rx, ry, 0.3);
    roll.rotation.x = Math.PI / 2;
    m.add(roll);
  }

  return { group: m, rotor: medRotor };
}

function buildIndustrialWeaverManufactory() {
  const m = new THREE.Group();
  const stone = 0x475569;
  const brick = 0x991b1b;
  const darkBrick = 0x7f1d1d;
  const steel = 0x334155;
  const iron = 0x1e293b;
  const clothRed = 0xdc2626;
  const clothBlue = 0x1d4ed8;
  const clothCream = 0xfef3c7;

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

  for (const lx of [-0.22, 0.02]) {
    m.add(box(0.18, 0.11, 0.15, iron, lx, 0.085, 0.25));
    m.add(box(0.15, 0.02, 0.12, clothCream, lx, 0.145, 0.25));
  }

  m.add(box(0.24, 0.06, 0.16, steel, 0.26, 0.06, 0.27));
  for (const [rx, ry, col] of [
    [0.2, 0.115, clothRed],
    [0.31, 0.115, clothBlue],
    [0.255, 0.165, clothCream],
  ]) {
    const roll = cyl(0.026, 0.026, 0.14, 10, col, rx, ry, 0.27);
    roll.rotation.x = Math.PI / 2;
    m.add(roll);
  }

  return m;
}

function buildModernWeaverManufactory() {
  const m = new THREE.Group();
  const concrete = 0x64748b;
  const wallLight = 0xf8fafc;
  const accentBlue = 0x0284c7;
  const steel = 0x334155;
  const clothBlue = 0x0284c7;
  const clothGold = 0xf59e0b;
  const clothWhite = 0xf1f5f9;

  m.add(box(0.88, 0.03, 0.88, concrete, 0, 0.015, 0));

  m.add(box(0.74, 0.46, 0.5, wallLight, -0.03, 0.25, -0.12));
  m.add(box(0.76, 0.045, 0.52, accentBlue, -0.03, 0.46, -0.12));
  m.add(pitchedRoof(0.78, 0.14, 0.54, steel, -0.03, 0.485, -0.12));

  for (const dx of [-0.24, 0.18]) {
    m.add(box(0.2, 0.13, 0.025, 0xbae6fd, dx, 0.31, 0.135, 0x38bdf8));
  }

  for (const lx of [-0.24, -0.02]) {
    m.add(box(0.18, 0.13, 0.16, steel, lx, 0.095, 0.26));
    m.add(box(0.16, 0.025, 0.14, accentBlue, lx, 0.165, 0.26));
  }

  m.add(box(0.26, 0.03, 0.18, steel, 0.25, 0.045, 0.27));
  for (const [rx, ry, col] of [
    [0.19, 0.09, clothBlue],
    [0.31, 0.09, clothGold],
    [0.25, 0.145, clothWhite],
  ]) {
    const roll = cyl(0.028, 0.028, 0.15, 12, col, rx, ry, 0.27);
    roll.rotation.x = Math.PI / 2;
    m.add(roll);
  }

  return m;
}

export function buildWeaverManufactory(g) {
  const med = buildMedievalWeaverManufactory();
  const industrial = buildIndustrialWeaverManufactory();
  const modern = buildModernWeaverManufactory();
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
