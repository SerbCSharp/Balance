import * as THREE from "three";
import {
  box,
  cyl,
  cone,
  pitchedRoof,
  romanArch,
  renaissanceColumn,
  pedimentWindow,
  balustrade,
  tiledRoof,
} from "../meshPrimitives.js";

function addCornerQuoins(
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
    const qw = isLongX ? 0.064 : 0.042;
    const qd = isLongX ? 0.042 : 0.064;
    const cx = cornerX - dirX * (qw / 2 - 0.004);
    const cz = cornerZ - dirZ * (qd / 2 - 0.004);
    parent.add(box(qw, stepY * 0.68, qd, color, cx, ry, cz));
  }
}

function buildMedievalUniversity() {
  const m = new THREE.Group();
  const stone = 0x64748b;
  const darkStone = 0x475569;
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

  // 1. Парадный мощёный двор университета со стилобатом
  m.add(box(0.92, 0.03, 0.92, darkStone, 0, 0.015, 0));
  m.add(box(0.86, 0.012, 0.86, travertine, 0, 0.036, 0));
  m.add(box(0.46, 0.008, 0.44, marbleWhite, 0, 0.044, 0.14));

  // 2. Главный корпус палаццо с монолитной арочной лоджией (сзади, z = -0.22)
  const cz = -0.22;
  m.add(box(0.82, 0.055, 0.34, darkStone, 0, 0.068, cz));
  m.add(box(0.78, 0.252, 0.04, limePlaster, 0, 0.216, cz - 0.13));

  // Боковые устои лоджии с угловым рустом строго на углах (спереди и сзади)
  for (const sx of [-0.355, 0.355]) {
    m.add(box(0.068, 0.252, 0.28, limePlaster, sx, 0.216, cz));
  }

  addCornerQuoins(m, -0.389, cz - 0.148, -1, -1, 0.13, 3, 0.072, travertine);
  addCornerQuoins(m, 0.389, cz - 0.148, 1, -1, 0.13, 3, 0.072, travertine);
  addCornerQuoins(m, -0.389, cz + 0.14, -1, 1, 0.13, 3, 0.072, travertine);
  addCornerQuoins(m, 0.389, cz + 0.14, 1, 1, 0.13, 3, 0.072, travertine);

  // Классические колонны и монолитные полуциркульные арки до самого карниза
  const colXs = [-0.26, -0.086, 0.086, 0.26];
  for (const cx of colXs) {
    m.add(
      renaissanceColumn(
        0.019,
        0.16,
        marbleWhite,
        cx,
        0.095,
        cz + 0.13,
        travertine,
      ),
    );
  }
  for (let i = 0; i < colXs.length - 1; i++) {
    const midX = (colXs[i] + colXs[i + 1]) / 2;
    m.add(
      romanArch(
        0.066,
        0.022,
        0.038,
        limePlaster,
        midX,
        0.255,
        cz + 0.13,
        marbleWhite,
      ),
    );
  }

  // Парадные двери в глубине галереи
  m.add(box(0.13, 0.18, 0.024, oakWood, 0, 0.18, cz - 0.105));
  m.add(box(0.014, 0.18, 0.028, darkWood, 0, 0.18, cz - 0.103));

  // Межэтажный карниз marcapiano и второй этаж
  m.add(box(0.83, 0.026, 0.35, travertine, 0, 0.354, cz));
  m.add(box(0.78, 0.21, 0.3, warmStucco, 0, 0.472, cz));
  m.add(box(0.83, 0.026, 0.35, travertine, 0, 0.588, cz));

  // Окна второго этажа подняты выше коньков флигелей — никакого пересечения с крышами
  for (const wx of [-0.173, 0, 0.173]) {
    m.add(pedimentWindow(0.06, 0.082, wx, 0.482, cz + 0.152));
  }

  // Рельефная терракотовая кровля coppi
  const mainRoof = tiledRoof(
    0.36,
    0.15,
    0.84,
    coppiTile,
    coppiDark,
    0,
    0.601,
    cz,
  );
  mainRoof.rotation.y = Math.PI / 2;
  m.add(mainRoof);

  // 3. Два боковых крыла коллегиума с угловым рустом и более пологой кровлей (не задевает окна 2-го этажа)
  for (const sx of [-0.3, 0.3]) {
    const wz = 0.06;
    m.add(box(0.22, 0.05, 0.3, darkStone, sx, 0.065, wz));
    m.add(box(0.2, 0.25, 0.28, limePlaster, sx, 0.21, wz));
    m.add(box(0.225, 0.024, 0.305, travertine, sx, 0.345, wz));

    addCornerQuoins(m, sx - 0.1, wz - 0.14, -1, -1, 0.13, 3, 0.068, travertine);
    addCornerQuoins(m, sx + 0.1, wz - 0.14, 1, -1, 0.13, 3, 0.068, travertine);
    addCornerQuoins(m, sx - 0.1, wz + 0.14, -1, 1, 0.13, 3, 0.068, travertine);
    addCornerQuoins(m, sx + 0.1, wz + 0.14, 1, 1, 0.13, 3, 0.068, travertine);

    m.add(pedimentWindow(0.058, 0.082, sx, 0.215, wz + 0.142));

    // Светлый треугольный тимпан и кровля (не врезаются в карниз marcapiano и не выходят за устой)
    const wingRoofZ = 0.075;
    m.add(pitchedRoof(0.198, 0.078, 0.275, limePlaster, sx, 0.357, wingRoofZ));
    m.add(
      tiledRoof(0.216, 0.088, 0.305, coppiDark, darkWood, sx, 0.357, wingRoofZ),
    );
  }

  // 4. Восьмигранный купол Брунеллески с ажурной мраморной лантерной и шпилем
  m.add(box(0.22, 0.32, 0.22, limePlaster, 0, 0.748, cz));
  m.add(box(0.24, 0.024, 0.24, travertine, 0, 0.918, cz));

  const clockFrame = cyl(0.058, 0.058, 0.016, 16, brass, 0, 0.798, cz + 0.108);
  clockFrame.rotation.x = Math.PI / 2;
  m.add(clockFrame);
  const clockDial = cyl(
    0.046,
    0.046,
    0.02,
    16,
    marbleWhite,
    0,
    0.798,
    cz + 0.11,
  );
  clockDial.rotation.x = Math.PI / 2;
  m.add(clockDial);
  m.add(box(0.007, 0.032, 0.024, iron, 0, 0.81, cz + 0.111));
  m.add(box(0.026, 0.007, 0.024, iron, 0.011, 0.798, cz + 0.111));

  // Барабан купола (тибуриум) и свод с 8 мраморными нервюрами
  m.add(cyl(0.105, 0.11, 0.1, 8, marbleWhite, 0, 0.978, cz));
  m.add(cyl(0.118, 0.118, 0.018, 8, travertine, 0, 1.033, cz));
  m.add(cone(0.115, 0.16, 8, coppiTile, 0, 1.118, cz));
  for (let i = 0; i < 8; i++) {
    const a = (i * Math.PI) / 4;
    const rib = box(
      0.012,
      0.175,
      0.014,
      marbleWhite,
      Math.cos(a) * 0.058,
      1.118,
      cz + Math.sin(a) * 0.058,
    );
    rib.rotation.y = -a;
    rib.rotation.z = 0.62;
    m.add(rib);
  }

  // Изящный ажурный световой фонарь (лантерна) с 8 тонкими колонками, конусом и золотым шаром
  m.add(cyl(0.036, 0.04, 0.012, 8, travertine, 0, 1.196, cz));
  m.add(cyl(0.014, 0.014, 0.044, 8, 0xfef08a, 0, 1.222, cz));
  for (let i = 0; i < 8; i++) {
    const a = (i * Math.PI) / 4;
    m.add(
      box(
        0.006,
        0.044,
        0.006,
        marbleWhite,
        Math.cos(a) * 0.026,
        1.222,
        cz + Math.sin(a) * 0.026,
      ),
    );
  }
  m.add(cyl(0.034, 0.034, 0.01, 8, travertine, 0, 1.248, cz));
  m.add(cone(0.03, 0.048, 8, marbleWhite, 0, 1.277, cz));
  m.add(cyl(0.004, 0.006, 0.042, 6, goldAccent, 0, 1.318, cz));
  m.add(cyl(0.011, 0.011, 0.012, 8, goldAccent, 0, 1.304, cz));

  // 5. Вращающаяся армиллярная сфера на мраморном постаменте во дворике
  const spX = 0;
  const spZ = 0.14;
  m.add(box(0.14, 0.024, 0.14, travertine, spX, 0.056, spZ));
  m.add(box(0.095, 0.085, 0.095, marbleWhite, spX, 0.11, spZ));
  m.add(box(0.115, 0.018, 0.115, travertine, spX, 0.16, spZ));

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
  medRotor.add(cyl(0.024, 0.024, 0.036, 12, 0x0284c7, 0, 0, 0));
  m.add(medRotor);

  // 6. Мраморная балюстрада переднего двора и входные обелиски с фонарями
  m.add(balustrade(0.22, -0.16, 0.044, 0.34, 0, travertine, marbleWhite));
  m.add(balustrade(0.22, 0.16, 0.044, 0.34, 0, travertine, marbleWhite));
  for (const px of [-0.28, 0.28]) {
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
