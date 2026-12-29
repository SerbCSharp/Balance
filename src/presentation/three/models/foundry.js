import * as THREE from "three";
import { box, cyl, cone, pitchedRoof } from "../meshPrimitives.js";
import {
  buildCoppiRoof,
  buildArchedFirebox,
  buildEra2Chimney,
  buildTimberLouvreWindow,
  buildArchedPortal,
} from "../prefabs/era2Prefabs.js";

function buildMedievalFoundry() {
  // Архитектура II эпохи (Ренессанс — Чугунолитейный и пушечный двор fonderia XVI века с пламенной печью, литейной ямой и краном-лебёдкой)
  const m = new THREE.Group();
  const darkGround = 0x44403c;
  const darkWood = 0x451a03;
  const oakWood = 0x78350f;
  const warmTimber = 0x92400e;
  const stone = 0x64748b;
  const darkStone = 0x475569;
  const lightStone = 0x94a3b8;
  const travertine = 0xcbd5e1;
  const brick = 0x991b1b;
  const darkBrick = 0x7f1d1d;
  const limePlaster = 0xfef3c7;
  const coppiTile = 0x9a3412;
  const coppiDark = 0x7c2d12;
  const clayMold = 0xb45309;
  const castIron = 0x334155;
  const bronzeGun = 0xb45309;
  const bellBrass = 0xd97706;
  const fireOrange = 0xf97316;
  const fireGold = 0xfef08a;
  const iron = 0x1e293b;
  const charcoalBlack = 0x0f172a;

  // 1. Утрамбованная литейная площадка с земляно-формовочным полом
  m.add(box(0.9, 0.03, 0.9, darkGround, 0, 0.015, 0));
  m.add(box(0.82, 0.008, 0.82, 0x57534e, 0, 0.034, 0));

  // 2. Главный корпус литейного цеха с встроенной пламенной печью и открытым пролётом спереди (сзади)
  const hx = 0.04;
  const hz = -0.19;
  const hw = 0.72;
  const hd = 0.4;
  const frontZ = hz + hd / 2;
  const backZ = hz - hd / 2;

  // Каменный цоколь, задняя и боковые стены с контрфорсами
  m.add(box(hw + 0.03, 0.05, hd + 0.03, darkStone, hx, 0.055, hz));
  m.add(box(hw, 0.27, 0.048, stone, hx, 0.215, backZ + 0.024));
  for (const sx of Array.of(hx - hw / 2 + 0.024, hx + hw / 2 - 0.024)) {
    m.add(box(0.048, 0.27, hd, stone, sx, 0.215, hz));
  }
  for (const bx of Array.of(hx - hw / 2 + 0.024, hx + hw / 2 - 0.024)) {
    for (const bz of Array.of(backZ + 0.024, frontZ - 0.024)) {
      m.add(box(0.058, 0.27, 0.058, darkStone, bx, 0.215, bz));
    }
  }

  // Правая закрытая половина фасада (формовочная мастерская с арочным входом) и левый открытый пролёт печи
  m.add(box(0.32, 0.27, 0.048, stone, hx + 0.18, 0.215, frontZ - 0.024));
  m.add(
    buildArchedPortal({
      x: hx + 0.19,
      z: frontZ,
      baseY: 0.04,
      innerR: 0.038,
      pillarW: 0.022,
      doorH: 0.15,
      stoneColor: lightStone,
      keystoneColor: travertine,
      doorColor: oakWood,
    }),
  );

  // Опорный столб и прогон над открытым печным залом слева
  m.add(box(0.032, 0.27, 0.032, darkWood, hx - 0.01, 0.215, frontZ - 0.024));
  m.add(box(hw + 0.02, 0.024, hd + 0.02, darkWood, hx, 0.362, hz));

  // Верхний фахверковый вытяжной ярус с деревянными жалюзийными продухами (y = 0.37..0.51)
  m.add(box(hw - 0.01, 0.135, hd - 0.01, limePlaster, hx, 0.44, hz));
  for (const dx of Array.of(hx - hw / 2 + 0.012, hx, hx + hw / 2 - 0.012)) {
    for (const dz of Array.of(backZ + 0.012, frontZ - 0.012)) {
      m.add(box(0.024, 0.135, 0.024, darkWood, dx, 0.44, dz));
    }
  }
  for (const wx of Array.of(hx - 0.19, hx + 0.19)) {
    m.add(
      buildTimberLouvreWindow({
        x: wx,
        y: 0.44,
        z: frontZ + 0.002,
        w: 0.095,
        h: 0.078,
        slatCount: 3,
        frameColor: darkWood,
        slatColor: warmTimber,
      }),
    );
  }

  // Черепичная кровля coppi со светлым тимпаном и консолями
  m.add(
    buildCoppiRoof({
      w: hw + 0.08,
      h: 0.21,
      d: hd + 0.08,
      x: hx,
      y: 0.508,
      z: hz,
      roofColor: coppiTile,
      ridgeColor: coppiDark,
      gableColor: limePlaster,
      consoleColor: darkWood,
      withGable: true,
      consolesZ: hd / 2 + 0.015,
      consoleXs: Array.of(hx - 0.26, hx - 0.09, hx + 0.09, hx + 0.26),
    }),
  );

  // 3. Отражательная пламенная печь (forno a riverbero) в левом пролёте цеха и высокая кирпичная труба
  const fx = -0.17;
  const fz = -0.15;

  m.add(box(0.26, 0.24, 0.26, brick, fx, 0.16, fz));
  m.add(box(0.28, 0.022, 0.28, travertine, fx, 0.288, fz));
  for (const hy of Array.of(0.14, 0.24)) {
    m.add(box(0.268, 0.012, 0.268, iron, fx, hy, fz));
  }

  // Выпускной чугунный лёток печи спереди (сводчатая топка buildArchedFirebox)
  m.add(
    buildArchedFirebox({
      x: fx,
      z: fz + 0.125,
      baseY: 0.07,
      legH: 0.07,
      innerR: 0.04,
      archThick: 0.018,
      depth: 0.032,
      wallColor: brick,
      keystoneColor: travertine,
      pillarColor: brick,
      fireColor: fireOrange,
      fireEmissive: fireGold,
      emissiveIntensity: 0.55,
    }),
  );

  // Высокая кирпичная дымовая труба пламенной печи с травертиновым оголовком
  m.add(
    buildEra2Chimney({
      x: fx,
      y: 0.62,
      z: fz - 0.06,
      w: 0.13,
      h: 0.52,
      brickColor: darkBrick,
      trimColor: travertine,
    }),
  );

  // 4. Углублённая литейная яма с вертикальной глиняной опокой в железных обручах и огненным литником (слева спереди)
  const pitX = -0.17;
  const pitZ = 0.23;

  // Каменный оклад литейной ямы
  m.add(box(0.24, 0.028, 0.24, stone, pitX, 0.044, pitZ));
  m.add(box(0.26, 0.014, 0.26, travertine, pitX, 0.062, pitZ));
  m.add(box(0.19, 0.01, 0.19, 0x1c1917, pitX, 0.065, pitZ));

  // Вертикальная глиняная литейная форма-опока (для ствола или колокола), стянутая обручами и продольными шинами
  m.add(cyl(0.066, 0.076, 0.135, 14, clayMold, pitX, 0.125, pitZ));
  for (const hy of Array.of(0.088, 0.132, 0.176)) {
    m.add(cyl(0.078, 0.078, 0.01, 14, iron, pitX, hy, pitZ));
  }
  for (const sx of Array.of(pitX - 0.072, pitX + 0.072)) {
    m.add(box(0.012, 0.135, 0.014, iron, sx, 0.125, pitZ));
  }

  // Литниковая чаша на вершине опоки и глиняный жёлоб-литник от лётка печи
  m.add(cyl(0.048, 0.048, 0.012, 14, fireOrange, pitX, 0.196, pitZ, fireGold));
  m.add(box(0.042, 0.024, 0.2, clayMold, pitX, 0.125, 0.07));
  m.add(box(0.02, 0.012, 0.2, fireOrange, pitX, 0.141, 0.07, fireGold));

  // 5. Поворотный литейный кран-укосина с лебёдкой и воротом (rotor) над литейной ямой
  const craneX = -0.34;
  const craneZ = 0.23;

  m.add(box(0.08, 0.04, 0.08, travertine, craneX, 0.055, craneZ));
  m.add(box(0.036, 0.37, 0.036, darkWood, craneX, 0.24, craneZ));
  m.add(box(0.21, 0.026, 0.026, oakWood, craneX + 0.085, 0.41, craneZ));
  const jibBrace = box(
    0.13,
    0.02,
    0.02,
    warmTimber,
    craneX + 0.052,
    0.345,
    craneZ,
  );
  jibBrace.rotation.z = 0.72;
  m.add(jibBrace);

  // Живая анимация: ворот лебёдки крана (medRotor) на стойке
  const medRotor = new THREE.Group();
  medRotor.position.set(craneX, 0.18, craneZ + 0.032);
  const drum = cyl(0.02, 0.02, 0.06, 10, oakWood, 0, 0, 0);
  drum.rotation.z = Math.PI / 2;
  medRotor.add(drum);
  medRotor.add(box(0.014, 0.11, 0.012, iron, 0.035, 0, 0));
  medRotor.add(box(0.014, 0.012, 0.11, iron, 0.035, 0, 0));
  m.add(medRotor);

  // Железная цепь-таль и траверса от стрелы крана к форме в яме
  m.add(cyl(0.004, 0.004, 0.21, 6, iron, pitX, 0.3, pitZ));
  m.add(box(0.11, 0.012, 0.012, iron, pitX, 0.205, pitZ));

  // 6. Сырьё и готовое литьё на дворе (чугунные чушки, уголь, литая пушка на козлах и чугунный колокол)
  // Сырые чугунные чушки и ларь с древесным углём в центре двора
  m.add(box(0.15, 0.014, 0.12, darkWood, 0.04, 0.043, 0.11));
  for (let row = 0; row < 2; row++) {
    m.add(box(0.11, 0.018, 0.034, castIron, 0.04, 0.058 + row * 0.02, 0.09));
    m.add(box(0.11, 0.018, 0.034, castIron, 0.04, 0.058 + row * 0.02, 0.135));
  }
  m.add(box(0.12, 0.058, 0.1, oakWood, 0.04, 0.066, 0.24));
  m.add(box(0.098, 0.026, 0.08, charcoalBlack, 0.04, 0.098, 0.24));

  // Готовая литая кулеврина на дубовых козлах спереди
  const gunX = 0.04;
  const gunZ = 0.36;
  for (const gx of Array.of(gunX - 0.05, gunX + 0.05)) {
    m.add(box(0.018, 0.052, 0.065, darkWood, gx, 0.062, gunZ));
  }
  const cannonBarrel = cyl(
    0.018,
    0.028,
    0.19,
    12,
    bronzeGun,
    gunX,
    0.098,
    gunZ,
  );
  cannonBarrel.rotation.z = Math.PI / 2;
  m.add(cannonBarrel);
  const cascabel = cyl(
    0.012,
    0.012,
    0.024,
    10,
    bronzeGun,
    gunX - 0.1,
    0.098,
    gunZ,
  );
  cascabel.rotation.z = Math.PI / 2;
  m.add(cascabel);

  // Поддон готовой продукции справа спереди: литой колокол, чугунное зубчатое колесо и ядра
  m.add(box(0.24, 0.016, 0.22, darkWood, 0.27, 0.044, 0.25));

  // Литой колокол с короной
  m.add(cone(0.048, 0.088, 14, bellBrass, 0.22, 0.102, 0.22));
  m.add(cyl(0.053, 0.053, 0.014, 14, bellBrass, 0.22, 0.058, 0.22));
  m.add(cyl(0.014, 0.014, 0.02, 10, iron, 0.22, 0.15, 0.22));

  // Чугунное зубчатое колесо и горка пушечных ядер рядом с колоколом
  const castGear = cyl(0.042, 0.042, 0.018, 14, castIron, 0.33, 0.061, 0.21);
  m.add(castGear);
  m.add(cyl(0.014, 0.014, 0.024, 10, iron, 0.33, 0.061, 0.21));

  for (const [bx, bz] of Array.of(
    Array.of(0.23, 0.31),
    Array.of(0.28, 0.31),
    Array.of(0.33, 0.31),
  )) {
    m.add(cyl(0.018, 0.018, 0.024, 10, iron, bx, 0.064, bz));
  }

  return { group: m, rotor: medRotor };
}

function buildIndustrialFoundry() {
  const m = new THREE.Group();
  const stone = 0x475569;
  const brick = 0x991b1b;
  const darkBrick = 0x7f1d1d;
  const steel = 0x334155;
  const iron = 0x1e293b;
  const fireOrange = 0xf97316;
  const fireGold = 0xfef08a;

  m.add(box(0.88, 0.03, 0.88, stone, 0, 0.015, 0));

  m.add(box(0.68, 0.5, 0.46, brick, -0.04, 0.27, -0.13));
  for (const dx of Array.of(-0.36, -0.14, 0.08, 0.28)) {
    m.add(box(0.045, 0.52, 0.49, darkBrick, dx, 0.27, -0.13));
  }
  m.add(pitchedRoof(0.74, 0.18, 0.52, steel, -0.04, 0.52, -0.13));

  for (const dx of Array.of(-0.22, 0.08)) {
    m.add(box(0.13, 0.13, 0.025, fireOrange, dx, 0.16, 0.105, fireGold));
  }

  m.add(box(0.16, 0.2, 0.16, darkBrick, 0.34, 0.12, -0.24));
  m.add(cyl(0.048, 0.065, 0.78, 12, brick, 0.34, 0.58, -0.24));
  m.add(cyl(0.068, 0.068, 0.025, 12, iron, 0.34, 0.96, -0.24));
  m.add(cyl(0.085, 0.065, 0.14, 14, iron, -0.18, 0.16, 0.25));
  m.add(cyl(0.072, 0.072, 0.012, 14, fireOrange, -0.18, 0.232, 0.25, fireGold));
  m.add(box(0.28, 0.04, 0.18, steel, 0.24, 0.05, 0.26));
  for (const [mx, mz] of Array.of(
    Array.of(0.17, 0.22),
    Array.of(0.3, 0.22),
    Array.of(0.17, 0.3),
    Array.of(0.3, 0.3),
  )) {
    m.add(box(0.09, 0.07, 0.065, iron, mx, 0.105, mz));
  }
  return m;
}
function buildModernFoundry() {
  const m = new THREE.Group();
  const concrete = 0x64748b;
  const wallLight = 0xf8fafc;
  const accentBlue = 0x0284c7;
  const steel = 0x334155;
  const darkSteel = 0x1e293b;
  const fireOrange = 0xf97316;
  m.add(box(0.88, 0.03, 0.88, concrete, 0, 0.015, 0));
  m.add(box(0.74, 0.46, 0.48, wallLight, -0.03, 0.25, -0.12));
  m.add(box(0.76, 0.045, 0.5, accentBlue, -0.03, 0.46, -0.12));
  m.add(pitchedRoof(0.78, 0.14, 0.52, steel, -0.03, 0.485, -0.12));
  m.add(box(0.22, 0.13, 0.025, fireOrange, -0.2, 0.18, 0.125, 0xfef08a));
  m.add(cyl(0.095, 0.08, 0.16, 16, steel, -0.18, 0.13, 0.26));
  m.add(cyl(0.082, 0.082, 0.014, 16, fireOrange, -0.18, 0.212, 0.26, 0xfef08a));
  m.add(box(0.32, 0.03, 0.18, steel, 0.22, 0.045, 0.26));
  for (let row = 0; row < 2; row++) {
    m.add(box(0.24, 0.055, 0.14, darkSteel, 0.22, 0.088 + row * 0.06, 0.26));
  }
  return m;
}
export function buildFoundry(g) {
  const med = buildMedievalFoundry();
  const industrial = buildIndustrialFoundry();
  const modern = buildModernFoundry();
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
    medieval: Array.of({ x: -0.17, y: 0.91, z: -0.21, color: "dark" }),
    industrial: Array.of({ x: 0.34, y: 1.0, z: -0.24, color: "dark" }),
    modern: Array.of(),
  };
  g.userData.eraSparks = {
    medieval: Array.of(
      { x: -0.17, y: 0.12, z: -0.02, spread: 0.035, height: 0.2 },
      { x: -0.17, y: 0.2, z: 0.23, spread: 0.03, height: 0.18 },
    ),
    industrial: Array.of({
      x: -0.18,
      y: 0.24,
      z: 0.25,
      spread: 0.04,
      height: 0.22,
    }),
    modern: Array.of(),
  };
  g.userData.chimneys = g.userData.eraChimneys.medieval;
  g.userData.sparks = g.userData.eraSparks.medieval;
  return 1.06;
}
