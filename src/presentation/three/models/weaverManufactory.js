import * as THREE from "three";
import { box, cyl, cone, pitchedRoof } from "../meshPrimitives.js";

function buildMedievalWeaverManufactory() {
  // Архитектура II эпохи (Ренессанс — Флорентийский цех ткачей Arte della Lana с лоджией и бельведером)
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
  const terracotta = 0xc2410c;
  const coppiTile = 0x9a3412;
  const clothCrimson = 0xb91c1c;
  const clothCobalt = 0x1d4ed8;
  const clothGold = 0xd97706;
  const clothCream = 0xf8fafc;
  const iron = 0x1e293b;
  const brass = 0xd97706;

  // 1. Булыжный двор с каменным поребриком
  m.add(box(0.9, 0.03, 0.9, darkStone, 0, 0.015, 0));
  m.add(box(0.84, 0.01, 0.84, lightStone, 0, 0.035, 0));

  // 2. Широкий корпус мануфактуры с открытой арочной лоджией на 1-м этаже (сзади, скат на зрителя)
  const hx = -0.06;
  const hz = -0.19;

  // Каменный стилобат (y = 0.04..0.09)
  m.add(box(0.62, 0.05, 0.36, darkStone, hx, 0.065, hz));

  // Задняя стена и боковые устои открытой лоджии (y = 0.09..0.28)
  m.add(box(0.58, 0.19, 0.04, limePlaster, hx, 0.185, hz - 0.14));
  for (const dx of [hx - 0.27, hx + 0.27]) {
    m.add(box(0.045, 0.19, 0.3, travertine, dx, 0.185, hz));
  }
  // Тосканские колонны с базами и капителями вдоль фасада лоджии
  for (const cx of [hx - 0.14, hx + 0.02, hx + 0.16]) {
    m.add(cyl(0.017, 0.021, 0.19, 10, marbleWhite, cx, 0.185, hz + 0.14));
    m.add(box(0.044, 0.014, 0.044, travertine, cx, 0.096, hz + 0.14));
    m.add(box(0.046, 0.015, 0.046, travertine, cx, 0.274, hz + 0.14));
  }
  // Арочные перемычки над колоннами и дверь в глубине галереи
  m.add(box(0.58, 0.028, 0.04, travertine, hx, 0.288, hz + 0.14));
  m.add(box(0.105, 0.175, 0.022, oakWood, hx + 0.09, 0.175, hz - 0.115));

  // Межэтажный карниз marcapiano (y = 0.295..0.32)
  m.add(box(0.63, 0.026, 0.38, travertine, hx, 0.308, hz));

  // Второй этаж: тёплая терракотово-охристая штукатурка с пилястрами (y = 0.32..0.50)
  m.add(box(0.58, 0.18, 0.34, 0xfde68a, hx, 0.41, hz));
  for (const px of [hx - 0.275, hx - 0.09, hx + 0.09, hx + 0.275]) {
    m.add(box(0.028, 0.18, 0.024, travertine, px, 0.41, hz + 0.168));
  }
  for (const wx of [hx - 0.18, hx, hx + 0.18]) {
    m.add(box(0.09, 0.1, 0.022, travertine, wx, 0.41, hz + 0.172));
    m.add(box(0.068, 0.078, 0.026, 0xfef08a, wx, 0.41, hz + 0.175, 0xf59e0b));
  }

  // 3. Характерный флорентийский сушильный этаж-бельведер (altana) с сукном на перекладинах (y = 0.50..0.64)
  m.add(box(0.61, 0.022, 0.37, travertine, hx, 0.511, hz));
  for (const px of [hx - 0.27, hx - 0.09, hx + 0.09, hx + 0.27]) {
    for (const pz of [hz - 0.15, hz + 0.15]) {
      m.add(box(0.024, 0.125, 0.024, darkWood, px, 0.58, pz));
    }
  }
  // Жерди и развешанные на просушке полотна цветного сукна
  m.add(box(0.56, 0.014, 0.014, warmTimber, hx, 0.615, hz + 0.15));
  for (const [cx, col] of [
    [hx - 0.18, clothCrimson],
    [hx, clothCobalt],
    [hx + 0.18, clothGold],
  ]) {
    m.add(box(0.11, 0.088, 0.01, col, cx, 0.568, hz + 0.152));
  }

  // Поперечная терракотовая кровля coppi с широким свесом на консолях
  const mainRoof = pitchedRoof(0.42, 0.16, 0.64, coppiTile, hx, 0.645, hz);
  mainRoof.rotation.y = Math.PI / 2;
  m.add(mainRoof);
  m.add(box(0.66, 0.026, 0.026, darkWood, hx, 0.805, hz));

  // 4. Угловая гильдейская башня с шатровой кровлей и шпилем (справа-сзади, создаёт асимметрию)
  const tx = 0.32;
  const tz = -0.22;
  m.add(box(0.18, 0.78, 0.24, limePlaster, tx, 0.43, tz));
  for (const dx of [tx - 0.082, tx + 0.082]) {
    for (const dz of [tz - 0.112, tz + 0.112]) {
      m.add(box(0.024, 0.78, 0.024, travertine, dx, 0.43, dz));
    }
  }
  m.add(box(0.2, 0.024, 0.26, travertine, tx, 0.83, tz));
  m.add(box(0.075, 0.095, 0.022, travertine, tx, 0.72, tz + 0.122));
  m.add(box(0.054, 0.074, 0.026, 0xfef08a, tx, 0.72, tz + 0.125, 0xf59e0b));

  const towerCap = cone(0.165, 0.19, 4, terracotta, tx, 0.935, tz);
  towerCap.rotation.y = Math.PI / 4;
  m.add(towerCap);
  m.add(cyl(0.008, 0.012, 0.08, 8, brass, tx, 1.06, tz));

  // Цеховая вывеска гильдии ткачей на кованом кронштейне
  m.add(box(0.1, 0.015, 0.015, iron, -0.39, 0.46, hz + 0.18));
  const guildSign = cyl(0.038, 0.038, 0.015, 12, brass, -0.42, 0.405, hz + 0.2);
  guildSign.rotation.z = Math.PI / 2;
  m.add(guildSign);

  // 5. Живая анимация: большое прядильно-мотальное колесо (medRotor) и ткацкий стан (слева спереди)
  const wheelX = -0.3;
  const wheelZ = 0.2;

  m.add(box(0.09, 0.024, 0.22, darkWood, wheelX, 0.052, wheelZ));
  for (const sx of [wheelX - 0.028, wheelX + 0.028]) {
    m.add(box(0.016, 0.17, 0.02, oakWood, sx, 0.145, wheelZ - 0.03));
  }
  m.add(box(0.018, 0.12, 0.018, oakWood, wheelX, 0.12, wheelZ + 0.085));
  m.add(cyl(0.018, 0.018, 0.045, 8, clothCream, wheelX, 0.175, wheelZ + 0.085));

  const medRotor = new THREE.Group();
  medRotor.position.set(wheelX, 0.2, wheelZ - 0.03);
  const rim = cyl(0.095, 0.095, 0.018, 16, oakWood, 0, 0, 0);
  rim.rotation.z = Math.PI / 2;
  medRotor.add(rim);
  medRotor.add(box(0.012, 0.18, 0.012, darkWood, 0, 0, 0));
  medRotor.add(box(0.012, 0.012, 0.18, darkWood, 0, 0, 0));
  m.add(medRotor);

  // Горизонтальный деревянный ткацкий станок
  const loomX = -0.11;
  const loomZ = 0.24;
  for (const dx of [loomX - 0.075, loomX + 0.075]) {
    for (const dz of [loomZ - 0.085, loomZ + 0.085]) {
      m.add(box(0.022, 0.24, 0.022, darkWood, dx, 0.16, dz));
    }
  }
  m.add(box(0.17, 0.02, 0.19, oakWood, loomX, 0.275, loomZ));
  m.add(box(0.13, 0.012, 0.15, clothCrimson, loomX, 0.165, loomZ));
  m.add(box(0.145, 0.028, 0.028, clothCream, loomX, 0.165, loomZ - 0.075));

  // 6. Красильные чаны и прилавок с рулонами ткани (справа спереди)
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
  return 1.1;
}
