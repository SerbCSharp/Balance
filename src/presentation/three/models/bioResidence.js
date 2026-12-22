import * as THREE from "three";
import { box, cyl, cone, getGlassDomeMaterial } from "../meshPrimitives.js";

export function buildBioResidence(g) {
  const concrete = 0x94a3b8;
  const deckStone = 0xcbd5e1;
  const wallWhite = 0xf8fafc;
  const wallWarm = 0xf1f5f9;
  const woodTrim = 0x92400e;
  const ecoTeal = 0x14b8a6;
  const darkTeal = 0x0f766e;
  const parkGreen = 0x16a34a;
  const treeDark = 0x15803d;
  const lawnLight = 0x4ade80;
  const glassWin = 0xbae6fd;
  const warmLight = 0xfef08a;
  const cyanGlow = 0x38bdf8;
  const steel = 0x334155;
  const solarBlue = 0x1e3a8a;

  // 1. Благоустроенный двор с каменной отмосткой, газоном и входной дорожкой
  g.add(box(0.9, 0.03, 0.9, concrete, 0, 0.015, 0));
  g.add(box(0.82, 0.016, 0.82, lawnLight, 0, 0.032, 0));
  g.add(box(0.18, 0.02, 0.24, deckStone, -0.1, 0.035, 0.34));

  // Декоративные деревья и кустарники в саду у входа
  for (const [tx, tz, r, h, col] of [
    [0.31, 0.31, 0.055, 0.13, treeDark],
    [0.24, 0.35, 0.042, 0.095, parkGreen],
    [-0.32, 0.31, 0.048, 0.11, parkGreen],
  ]) {
    g.add(cyl(0.01, 0.014, 0.04, 6, woodTrim, tx, 0.055, tz));
    g.add(cone(r, h, 8, col, tx, 0.075 + h * 0.45, tz));
  }

  // 2. Первый этаж: стеклянный вестибюль-атриум с деревянными пилонами
  g.add(box(0.58, 0.2, 0.56, wallWarm, -0.02, 0.135, -0.03));
  for (const px of [-0.29, -0.02, 0.25]) {
    g.add(box(0.032, 0.21, 0.58, woodTrim, px, 0.135, -0.03));
  }
  // Входной портал и панорамные окна холла
  g.add(box(0.16, 0.15, 0.024, glassWin, -0.14, 0.115, 0.255, cyanGlow));
  g.add(box(0.2, 0.02, 0.09, ecoTeal, -0.14, 0.2, 0.28, darkTeal));
  g.add(box(0.16, 0.12, 0.022, warmLight, 0.12, 0.135, 0.255, 0xf59e0b));

  // 3. Второй этаж: широкий жилой объём со сдвигом и террасой-садом
  g.add(box(0.68, 0.25, 0.62, wallWhite, 0, 0.36, -0.02));
  g.add(box(0.71, 0.028, 0.65, ecoTeal, 0, 0.499, -0.02, darkTeal));
  // Стеклянное ограждение балкона спереди
  g.add(box(0.68, 0.04, 0.014, glassWin, 0, 0.533, 0.295, cyanGlow));

  // Ритм жилых окон 2-го этажа (спереди и сзади)
  for (const wx of [-0.21, -0.07, 0.07, 0.21]) {
    const isLit = wx === -0.07 || wx === 0.21;
    g.add(
      box(
        0.095,
        0.14,
        0.02,
        isLit ? warmLight : glassWin,
        wx,
        0.36,
        0.295,
        isLit ? 0xf59e0b : cyanGlow,
      ),
    );
    g.add(box(0.095, 0.14, 0.02, glassWin, wx, 0.36, -0.335, cyanGlow));
  }
  // Боковые окна 2-го этажа
  for (const wz of [-0.16, 0.1]) {
    g.add(box(0.02, 0.14, 0.12, glassWin, -0.345, 0.36, wz, cyanGlow));
    g.add(box(0.02, 0.14, 0.12, warmLight, 0.345, 0.36, wz, 0xf59e0b));
  }

  // Пышные кашпо и деревья на террасе 2-го этажа
  g.add(box(0.66, 0.024, 0.07, parkGreen, 0, 0.525, 0.26));
  for (const [tx, tz, r, h, col] of [
    [-0.26, 0.25, 0.044, 0.095, treeDark],
    [-0.14, 0.26, 0.034, 0.07, lawnLight],
    [0.16, 0.25, 0.04, 0.085, parkGreen],
    [0.27, 0.24, 0.045, 0.1, treeDark],
    [-0.27, -0.25, 0.042, 0.09, parkGreen],
    [0.27, -0.25, 0.042, 0.09, treeDark],
  ]) {
    g.add(cone(r, h, 7, col, tx, 0.53 + h * 0.45, tz));
  }

  // 4. Третий этаж: асимметричный верхний ярус со сдвигом влево и боковой консольной лоджией
  g.add(box(0.52, 0.25, 0.5, wallWarm, -0.05, 0.635, -0.04));
  // Деревянный акцентный простенок справа (y = 0.514..0.754, строго ниже карниза)
  g.add(box(0.11, 0.24, 0.48, woodTrim, 0.24, 0.634, -0.04));
  // Карниз-козырёк крыши выступает за обе боковые стены (-0.35..+0.33), без z-fighting
  g.add(box(0.68, 0.028, 0.55, ecoTeal, -0.01, 0.774, -0.04, darkTeal));

  // Окна 3-го этажа
  for (const wx of [-0.2, -0.06, 0.08]) {
    const isLit = wx === -0.2;
    g.add(
      box(
        0.095,
        0.14,
        0.02,
        isLit ? warmLight : glassWin,
        wx,
        0.635,
        0.215,
        isLit ? 0xf59e0b : cyanGlow,
      ),
    );
  }
  // Вертикальное витражное окно в деревянном крыле
  g.add(box(0.055, 0.16, 0.02, warmLight, 0.24, 0.635, 0.205, 0xf59e0b));

  // Сад на террасе 3-го этажа
  g.add(box(0.6, 0.022, 0.065, parkGreen, -0.01, 0.799, 0.2));
  for (const [tx, tz, r, h, col] of [
    [-0.23, 0.19, 0.038, 0.082, treeDark],
    [-0.08, 0.2, 0.03, 0.062, lawnLight],
    [0.24, 0.19, 0.04, 0.088, parkGreen],
  ]) {
    g.add(cone(r, h, 7, col, tx, 0.805 + h * 0.45, tz));
  }

  // 5. Кровля: полупрозрачный купол-оранжерея биосферы и солнечная пергола
  const domeMat = getGlassDomeMaterial(0xbae6fd, 0x0284c7);
  const domeGeo = new THREE.SphereGeometry(
    0.15,
    18,
    10,
    0,
    Math.PI * 2,
    0,
    Math.PI * 0.5,
  );
  const domeMesh = new THREE.Mesh(domeGeo, domeMat);
  domeMesh.position.set(-0.12, 0.79, -0.04);
  g.add(domeMesh);

  // Зелень внутри купола оранжереи
  g.add(cyl(0.135, 0.14, 0.02, 16, parkGreen, -0.12, 0.798, -0.04));
  g.add(cone(0.055, 0.1, 8, treeDark, -0.12, 0.846, -0.04));

  // Солнечная пергола справа на крыше (левые стойки выше под наклон панели)
  for (const [px, pz, postH] of [
    [0.11, -0.16, 0.15],
    [0.27, -0.16, 0.105],
    [0.11, 0.08, 0.15],
    [0.27, 0.08, 0.105],
  ]) {
    g.add(box(0.018, postH, 0.018, steel, px, 0.788 + postH * 0.5, pz));
  }
  const solarPanel = box(
    0.22,
    0.015,
    0.28,
    solarBlue,
    0.19,
    0.908,
    -0.04,
    0x2563eb,
  );
  solarPanel.rotation.z = -0.22;
  g.add(solarPanel);

  return 1.03;
}
