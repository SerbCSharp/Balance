import * as THREE from "three";
import { box, cyl, getGlassDomeMaterial } from "../meshPrimitives.js";

const BIO_PALETTES = [
  {
    wall: 0xf8fafc,
    wallAlt: 0xf1f5f9,
    trim: 0x14b8a6,
    trimDark: 0x0f766e,
    glow: 0x38bdf8,
    dir: -1,
  },
  {
    wall: 0xf1f5f9,
    wallAlt: 0xe2e8f0,
    trim: 0x0284c7,
    trimDark: 0x0369a1,
    glow: 0x38bdf8,
    dir: 1,
  },
  {
    wall: 0xfefce8,
    wallAlt: 0xf8fafc,
    trim: 0x10b981,
    trimDark: 0x047857,
    glow: 0x34d399,
    dir: 0,
  },
];

let roundCrownGeo = null;
const crownMaterials = new Map();

function getRoundCrownGeo() {
  if (!roundCrownGeo) {
    roundCrownGeo = new THREE.IcosahedronGeometry(0.055, 1);
    roundCrownGeo.userData.shared = true;
  }
  return roundCrownGeo;
}

function getCrownMat(color) {
  let mat = crownMaterials.get(color);
  if (!mat) {
    mat = new THREE.MeshStandardMaterial({ color, roughness: 0.88 });
    mat.userData.shared = true;
    crownMaterials.set(color, mat);
  }
  return mat;
}

function addLeafyTree(g, x, baseY, z, scale = 1.0, color = 0x16a34a, withTrunk = true) {
  if (withTrunk) {
    g.add(
      cyl(
        0.008 * scale,
        0.012 * scale,
        0.036 * scale,
        6,
        0x78350f,
        x,
        baseY + 0.018 * scale,
        z,
      ),
    );
  }
  const crown = new THREE.Mesh(getRoundCrownGeo(), getCrownMat(color));
  crown.position.set(x, baseY + (withTrunk ? 0.068 : 0.036) * scale, z);
  crown.scale.set(scale, scale * 0.86, scale);
  g.add(crown);
}

function addRoofWindTurbine(g, x, baseY, z, accentColor, darkColor) {
  g.add(cyl(0.022, 0.028, 0.024, 10, 0x334155, x, baseY + 0.012, z));
  g.add(cyl(0.008, 0.01, 0.14, 8, 0x475569, x, baseY + 0.09, z));

  const rotor = new THREE.Group();
  rotor.position.set(x, baseY + 0.115, z);
  rotor.add(cyl(0.012, 0.012, 0.085, 8, 0xf8fafc, 0, 0, 0));
  rotor.add(box(0.072, 0.065, 0.008, accentColor, 0, 0, 0, darkColor));
  rotor.add(box(0.008, 0.065, 0.072, 0xf8fafc, 0, 0, 0));
  g.add(rotor);

  g.userData.rotor = rotor;
  g.userData.rotorAxis = "y";
}

export function buildBioResidence(g, seed = 0) {
  const variant = seed % 3;
  const pal = BIO_PALETTES[variant];
  const dir = pal.dir;

  const concrete = 0x94a3b8;
  const deckStone = 0xcbd5e1;
  const woodTrim = 0x92400e;
  const parkGreen = 0x16a34a;
  const treeDark = 0x15803d;
  const lawnLight = 0x4ade80;
  const glassWin = 0xbae6fd;
  const warmLight = 0xfef08a;
  const steel = 0x334155;
  const solarBlue = 0x1e3a8a;

  // 1. Благоустроенный двор, зелёный газон, дорожка и декоративный био-пруд
  g.add(box(0.9, 0.03, 0.9, concrete, 0, 0.015, 0));
  g.add(box(0.82, 0.016, 0.82, lawnLight, 0, 0.032, 0));

  const doorX = dir === 1 ? 0.12 : -0.12;
  g.add(box(0.18, 0.02, 0.24, deckStone, doorX, 0.035, 0.34));

  // Декоративный водный био-бассейн у входа (со стороны, противоположной двери)
  const pondX = -doorX * 1.6;
  g.add(box(0.22, 0.022, 0.16, deckStone, pondX, 0.036, 0.33));
  g.add(box(0.17, 0.024, 0.11, pal.glow, pondX, 0.038, 0.33, pal.trimDark));

  // Раскидистые деревья и кусты во дворе
  addLeafyTree(g, 0.32, 0.038, 0.31, 0.95, treeDark, true);
  addLeafyTree(g, -0.32, 0.038, 0.31, 0.88, parkGreen, true);
  addLeafyTree(g, dir === 1 ? -0.33 : 0.33, 0.038, -0.32, 0.82, treeDark, true);

  // 2. Первый этаж: стеклянный вестибюль с деревянными пилонами и живой зелёной стеной
  g.add(box(0.58, 0.2, 0.56, pal.wallAlt, 0, 0.135, -0.03));
  for (const px of [-0.29, 0, 0.29]) {
    g.add(box(0.03, 0.21, 0.58, woodTrim, px, 0.135, -0.03));
  }
  // Входной стеклянный портал с козырьком
  g.add(box(0.16, 0.15, 0.024, glassWin, doorX, 0.115, 0.255, pal.glow));
  g.add(box(0.2, 0.022, 0.09, pal.trim, doorX, 0.2, 0.28, pal.trimDark));
  g.add(box(0.16, 0.12, 0.022, warmLight, -doorX, 0.135, 0.255, 0xf59e0b));

  // Вертикальная «зелёная стена» на одном из боковых фасадов
  const greenWallX = dir === 1 ? -0.296 : 0.296;
  g.add(box(0.016, 0.16, 0.36, parkGreen, greenWallX, 0.135, -0.03));

  // 3. Второй этаж: основной жилой объём с панорамным эркером и балконом-террасой
  g.add(box(0.68, 0.25, 0.62, pal.wall, 0, 0.36, -0.02));
  g.add(box(0.71, 0.028, 0.65, pal.trim, 0, 0.499, -0.02, pal.trimDark));

  // Выступающий угловой панорамный эркер (меняет сторону в зависимости от варианта)
  const bayX = variant === 1 ? -0.21 : 0.21;
  g.add(box(0.22, 0.22, 0.08, pal.wallAlt, bayX, 0.36, 0.315));
  g.add(box(0.17, 0.15, 0.02, glassWin, bayX, 0.36, 0.358, pal.glow));

  // Стеклянное ограждение балкона 2-го этажа
  g.add(box(0.68, 0.04, 0.014, glassWin, 0, 0.533, 0.295, pal.glow));

  // Окна 2-го этажа
  for (const wx of [-0.21, -0.07, 0.07, 0.21]) {
    if (Math.abs(wx - bayX) < 0.05) continue;
    const isLit = (wx === -0.07 && variant !== 1) || (wx === 0.07 && variant === 1);
    g.add(
      box(
        0.095,
        0.14,
        0.02,
        isLit ? warmLight : glassWin,
        wx,
        0.36,
        0.295,
        isLit ? 0xf59e0b : pal.glow,
      ),
    );
  }
  for (const wx of [-0.21, -0.07, 0.07, 0.21]) {
    g.add(box(0.095, 0.14, 0.02, glassWin, wx, 0.36, -0.335, pal.glow));
  }
  for (const wz of [-0.16, 0.1]) {
    g.add(box(0.02, 0.14, 0.12, glassWin, -0.345, 0.36, wz, pal.glow));
    g.add(box(0.02, 0.14, 0.12, warmLight, 0.345, 0.36, wz, 0xf59e0b));
  }

  // Садовые кашпо и округлые кусты на террасе 2-го этажа
  g.add(box(0.66, 0.024, 0.065, parkGreen, 0, 0.525, 0.26));
  addLeafyTree(g, -0.26, 0.528, 0.25, 0.72, treeDark, false);
  addLeafyTree(g, -0.14, 0.528, 0.26, 0.58, lawnLight, false);
  addLeafyTree(g, 0.16, 0.528, 0.25, 0.68, parkGreen, false);
  addLeafyTree(g, 0.27, 0.528, 0.24, 0.74, treeDark, false);

  // 4. Третий этаж: асимметричный пентхаус (сдвиг влево, вправо или по центру)
  const topShiftX = dir * 0.06;
  const topWidth = variant === 2 ? 0.56 : 0.52;
  g.add(box(topWidth, 0.25, 0.5, pal.wallAlt, topShiftX, 0.635, -0.04));

  // Деревянный архитектурный акцент с противоположной стороны сдвига
  const woodWingX = dir === 1 ? -0.24 : 0.24;
  if (variant !== 2) {
    g.add(box(0.11, 0.24, 0.48, woodTrim, woodWingX, 0.634, -0.04));
    g.add(box(0.055, 0.16, 0.02, warmLight, woodWingX, 0.635, 0.205, 0xf59e0b));
  }

  // Выступающий карниз-козырёк крыши (без Z-fighting)
  const roofCenterX = variant === 2 ? 0 : dir * 0.01;
  g.add(box(0.68, 0.028, 0.55, pal.trim, roofCenterX, 0.774, -0.04, pal.trimDark));

  // Окна 3-го этажа
  const topWinXs =
    variant === 1
      ? [-0.08, 0.06, 0.2]
      : variant === 2
        ? [-0.16, 0, 0.16]
        : [-0.2, -0.06, 0.08];
  for (let i = 0; i < topWinXs.length; i++) {
    const wx = topWinXs[i];
    const isLit = i === variant;
    g.add(
      box(
        0.095,
        0.14,
        0.02,
        isLit ? warmLight : glassWin,
        wx,
        0.635,
        0.215,
        isLit ? 0xf59e0b : pal.glow,
      ),
    );
  }

  // Сад на террасе 3-го этажа
  g.add(box(0.6, 0.022, 0.065, parkGreen, roofCenterX, 0.799, 0.2));
  addLeafyTree(g, roofCenterX - 0.22, 0.802, 0.19, 0.64, treeDark, false);
  addLeafyTree(g, roofCenterX, 0.802, 0.2, 0.54, lawnLight, false);
  addLeafyTree(g, roofCenterX + 0.22, 0.802, 0.19, 0.66, parkGreen, false);

  // 5. Кровля: купол-оранжерея (в вариантах 0 и 2) или парковый амфитеатр (в варианте 1) + солнечная пергола + ветротурбина
  const domeX = variant === 1 ? 0.13 : -0.13;
  if (variant !== 1) {
    const domeMat = getGlassDomeMaterial(0xbae6fd, pal.trimDark);
    const domeGeo = new THREE.SphereGeometry(
      0.145,
      18,
      10,
      0,
      Math.PI * 2,
      0,
      Math.PI * 0.5,
    );
    const domeMesh = new THREE.Mesh(domeGeo, domeMat);
    domeMesh.position.set(domeX, 0.79, -0.04);
    g.add(domeMesh);

    g.add(cyl(0.13, 0.135, 0.02, 16, parkGreen, domeX, 0.798, -0.04));
    addLeafyTree(g, domeX, 0.805, -0.04, 0.85, treeDark, true);
  } else {
    g.add(cyl(0.15, 0.16, 0.025, 18, deckStone, domeX, 0.8, -0.04));
    g.add(cyl(0.13, 0.13, 0.028, 18, lawnLight, domeX, 0.802, -0.04));
    addLeafyTree(g, domeX - 0.04, 0.812, -0.05, 0.82, treeDark, true);
    addLeafyTree(g, domeX + 0.05, 0.812, -0.02, 0.68, parkGreen, true);
  }

  // Солнечная пергола со стороны, противоположной куполу
  const pergolaX = -domeX * 1.45;
  const tiltSign = pergolaX > 0 ? -1 : 1;
  const highX = pergolaX + tiltSign * 0.08;
  const lowX = pergolaX - tiltSign * 0.08;

  for (const [px, pz, postH] of [
    [highX, -0.16, 0.145],
    [lowX, -0.16, 0.102],
    [highX, 0.08, 0.145],
    [lowX, 0.08, 0.102],
  ]) {
    g.add(box(0.016, postH, 0.016, steel, px, 0.788 + postH * 0.5, pz));
  }
  const solarPanel = box(
    0.21,
    0.015,
    0.27,
    solarBlue,
    pergolaX,
    0.905,
    -0.04,
    0x2563eb,
  );
  solarPanel.rotation.z = tiltSign * 0.22;
  g.add(solarPanel);

  // Живой вертикально-осевой ветрогенератор на крыше
  const turbineX = variant === 1 ? -0.25 : 0.25;
  addRoofWindTurbine(g, turbineX, 0.788, -0.22, pal.trim, pal.trimDark);

  return 1.04;
}
