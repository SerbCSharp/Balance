import * as THREE from "three";
import { box, cyl, pitchedRoof } from "../meshPrimitives.js";
import {
  buildMillWaterSystem,
  buildCoppiRoof,
  buildArchedFirebox,
  buildEra2Chimney,
} from "../prefabs/era2Prefabs.js";

function buildMedievalFineryForge() {
  // Архитектура II эпохи (Ренессанс — Кричный горн и вододействующий хвостовой молот ferriera XVI века)
  const m = new THREE.Group();
  const darkGround = 0x44403c;
  const darkWood = 0x451a03;
  const oakWood = 0x78350f;
  const warmTimber = 0x92400e;
  const stone = 0x64748b;
  const darkStone = 0x475569;
  const travertine = 0xcbd5e1;
  const brick = 0x991b1b;
  const darkBrick = 0x7f1d1d;
  const limePlaster = 0xfef3c7;
  const coppiTile = 0x9a3412;
  const coppiDark = 0x7c2d12;
  const leatherTan = 0x7a5638;
  const waterBlue = 0x0284c7;
  const fireOrange = 0xf97316;
  const fireGold = 0xfef08a;
  const iron = 0x1e293b;
  const castIron = 0x334155;
  const steelBar = 0x94a3b8;
  const charcoalBlack = 0x0f172a;

  // 1. Загородная площадка кричного двора
  m.add(box(0.88, 0.03, 0.88, darkGround, 0, 0.015, 0));

  // 2. Водовод-акведук, верхнебойное колесо и длинный кулачковый вал внутрь цеха (z = -0.10)
  const wheelX = -0.32;
  const shaftZ = -0.1;
  const shaftY = 0.19;

  const waterSys = buildMillWaterSystem({
    wheelX,
    wheelZ: shaftZ,
    wheelRadius: 0.145,
    wheelWidth: 0.088,
    wheelY: shaftY,
    axleLen: 0.44,
    axleCenterX: -0.16,
    flumeY: 0.36,
    stoneColor: stone,
    oakColor: oakWood,
    darkWood,
    timberColor: warmTimber,
  });
  m.add(waterSys.group);

  // Каменный подшипниковый устой в месте входа кулачкового вала в цех и железные кулачки на валу
  m.add(box(0.06, 0.16, 0.09, travertine, -0.17, 0.11, shaftZ));
  const hammerX = -0.03;
  const camCollar = cyl(0.044, 0.044, 0.048, 12, iron, hammerX, shaftY, shaftZ);
  camCollar.rotation.z = Math.PI / 2;
  m.add(camCollar);

  // 3. Открытый спереди каменно-бревенчатый корпус кричного цеха под черепичной кровлей coppi
  const hx = 0.1;
  const hz = -0.14;
  const hw = 0.56;
  const hd = 0.44;
  const frontZ = hz + hd / 2;
  const backZ = hz - hd / 2;

  // Каменный фундамент цеха
  m.add(box(hw + 0.03, 0.045, hd + 0.03, darkStone, hx, 0.052, hz));

  // Задняя и правая глухие каменные стены с контрфорсами + невысокая левая стенка под валом
  m.add(box(hw, 0.31, 0.048, stone, hx, 0.215, backZ + 0.024));
  m.add(box(0.048, 0.31, hd, stone, hx + hw / 2 - 0.024, 0.215, hz));
  m.add(box(0.048, 0.13, hd, stone, hx - hw / 2 + 0.024, 0.125, hz));

  for (const bx of Array.of(hx - hw / 2 + 0.024, hx + hw / 2 - 0.024)) {
    m.add(box(0.058, 0.31, 0.058, darkStone, bx, 0.215, backZ + 0.024));
  }

  // Передние дубовые опорные столбы на каменных базах и мощный прогон (весь передний пролёт открыт!)
  for (const px of Array.of(hx - hw / 2 + 0.028, hx + hw / 2 - 0.028)) {
    m.add(box(0.056, 0.05, 0.056, travertine, px, 0.085, frontZ - 0.028));
    m.add(box(0.034, 0.26, 0.034, darkWood, px, 0.23, frontZ - 0.028));
    const brace = box(
      0.022,
      0.095,
      0.022,
      oakWood,
      px + (px < hx ? 0.032 : -0.032),
      0.325,
      frontZ - 0.028,
    );
    brace.rotation.z = px < hx ? -0.72 : 0.72;
    m.add(brace);
  }
  m.add(box(hw + 0.02, 0.03, 0.042, darkWood, hx, 0.37, frontZ - 0.028));
  m.add(box(hw + 0.02, 0.024, hd + 0.02, darkWood, hx, 0.375, hz));

  // Черепичная кровля coppi со светлым тимпаном и консолями
  m.add(
    buildCoppiRoof({
      w: hw + 0.08,
      h: 0.21,
      d: hd + 0.08,
      x: hx,
      y: 0.387,
      z: hz,
      roofColor: coppiTile,
      ridgeColor: coppiDark,
      gableColor: limePlaster,
      consoleColor: darkWood,
      withGable: true,
      consolesZ: hd / 2 + 0.015,
      consoleXs: Array.of(hx - 0.21, hx - 0.07, hx + 0.07, hx + 0.21),
    }),
  );

  // 4. Кричный горн с вытяжным зонтом, дутьевыми мехами и кирпичной трубой внутри цеха (справа, fx = 0.21)
  const fx = 0.21;
  const fz = -0.19;

  m.add(box(0.22, 0.16, 0.22, brick, fx, 0.125, fz));
  m.add(box(0.24, 0.02, 0.24, travertine, fx, 0.212, fz));
  m.add(
    buildArchedFirebox({
      x: fx,
      z: fz + 0.104,
      baseY: 0.085,
      legH: 0.06,
      innerR: 0.038,
      archThick: 0.016,
      depth: 0.032,
      wallColor: brick,
      keystoneColor: travertine,
      pillarColor: brick,
      fireColor: fireOrange,
      fireEmissive: fireGold,
      emissiveIntensity: 0.5,
    }),
  );

  // Вытяжной зонт над кричным горном и труба через кровлю
  m.add(box(0.21, 0.16, 0.2, darkBrick, fx, 0.302, fz));
  m.add(
    buildEra2Chimney({
      x: fx,
      y: 0.6,
      z: fz,
      w: 0.13,
      h: 0.44,
      brickColor: darkBrick,
      trimColor: travertine,
    }),
  );

  // Клиновые дутьевые меха у боковой стенки горна
  m.add(box(0.11, 0.045, 0.12, oakWood, 0.07, 0.11, -0.24));
  m.add(box(0.095, 0.028, 0.1, leatherTan, 0.07, 0.145, -0.24));
  m.add(box(0.11, 0.014, 0.12, darkWood, 0.07, 0.164, -0.24));

  // 5. Вододействующий хвостовой (кричный) молот на оси кулачкового вала и наковальня с крицей (слева, x = -0.03)
  const pivotZ = -0.015;
  const anvilZ = 0.065;

  // Две массивные дубовые стойки станины молота с верхней перекладиной и цапфами
  for (const sx of Array.of(hammerX - 0.042, hammerX + 0.042)) {
    m.add(box(0.024, 0.23, 0.028, darkWood, sx, 0.175, pivotZ));
  }
  m.add(box(0.12, 0.024, 0.032, darkWood, hammerX, 0.285, pivotZ));
  const trunnion = cyl(0.012, 0.012, 0.11, 8, iron, hammerX, 0.205, pivotZ);
  trunnion.rotation.z = Math.PI / 2;
  m.add(trunnion);

  // Дубовое рычажное топорище молота (хвостовик под кулачком вала z = -0.10, боёк над наковальней z = +0.065)
  const helve = box(0.026, 0.028, 0.21, warmTimber, hammerX, 0.212, -0.02);
  helve.rotation.x = -0.14;
  m.add(helve);
  m.add(box(0.048, 0.062, 0.048, iron, hammerX, 0.205, anvilZ));

  // Наковальня на окованной дубовой колоде с раскалённой крицей и клещами
  m.add(cyl(0.056, 0.064, 0.088, 10, oakWood, hammerX, 0.088, anvilZ));
  m.add(cyl(0.062, 0.062, 0.011, 10, iron, hammerX, 0.115, anvilZ));
  m.add(box(0.095, 0.044, 0.054, iron, hammerX, 0.152, anvilZ));
  m.add(box(0.052, 0.02, 0.034, fireOrange, hammerX, 0.182, anvilZ, fireGold));

  // 6. Двор кричного передела: каменное корыто закалки, чугунные чушки, уголь и готовые железные полосы
  // Каменная закалочная ванна слева спереди
  m.add(box(0.18, 0.068, 0.12, stone, -0.24, 0.064, 0.22));
  m.add(box(0.195, 0.014, 0.135, travertine, -0.24, 0.102, 0.22));
  m.add(box(0.145, 0.01, 0.088, waterBlue, -0.24, 0.1, 0.22));

  // Стопа кованых железных полос (готовая продукция) слева спереди
  m.add(box(0.22, 0.016, 0.14, darkWood, -0.19, 0.038, 0.35));
  for (let row = 0; row < 3; row++) {
    for (let col = 0; col < 2; col++) {
      m.add(
        box(
          0.16,
          0.016,
          0.034,
          row === 2 ? steelBar : iron,
          -0.19,
          0.054 + row * 0.019,
          0.325 + col * 0.048,
        ),
      );
    }
  }

  // Ларь с древесным углём по центру спереди
  m.add(box(0.15, 0.072, 0.13, oakWood, 0.04, 0.066, 0.29));
  m.add(box(0.125, 0.035, 0.105, charcoalBlack, 0.04, 0.106, 0.29));

  // Штабель сырых чугунных чушек (входное сырьё) справа спереди
  m.add(box(0.2, 0.016, 0.16, darkWood, 0.27, 0.038, 0.25));
  for (let row = 0; row < 3; row++) {
    for (let col = 0; col < 2; col++) {
      m.add(
        box(
          0.14,
          0.02,
          0.038,
          castIron,
          0.27,
          0.056 + row * 0.022,
          0.22 + col * 0.058,
        ),
      );
    }
  }

  return { group: m, rotor: waterSys.rotor };
}

function buildIndustrialFineryForge() {
  const m = new THREE.Group();
  const stone = 0x475569;
  const brick = 0x991b1b;
  const darkBrick = 0x7f1d1d;
  const steel = 0x334155;
  const iron = 0x1e293b;
  const waterBlue = 0x0284c7;
  const fireOrange = 0xf97316;
  const fireGold = 0xfef08a;

  m.add(box(0.88, 0.03, 0.88, stone, 0, 0.015, 0));
  m.add(box(0.22, 0.022, 0.86, waterBlue, -0.3, 0.032, 0));

  m.add(box(0.56, 0.5, 0.48, brick, 0.08, 0.27, -0.12));
  for (const dx of Array.of(-0.18, 0.0, 0.18, 0.34)) {
    m.add(box(0.04, 0.52, 0.51, darkBrick, dx, 0.27, -0.12));
  }
  m.add(pitchedRoof(0.62, 0.18, 0.54, steel, 0.08, 0.52, -0.12));

  for (const dx of Array.of(-0.08, 0.18)) {
    m.add(box(0.12, 0.12, 0.025, fireOrange, dx, 0.16, 0.125, fireGold));
  }

  m.add(box(0.16, 0.2, 0.16, darkBrick, 0.34, 0.12, -0.24));
  m.add(cyl(0.048, 0.065, 0.78, 12, brick, 0.34, 0.58, -0.24));
  m.add(cyl(0.068, 0.068, 0.025, 12, iron, 0.34, 0.96, -0.24));

  const wheel = cyl(0.15, 0.15, 0.1, 16, iron, -0.3, 0.2, -0.12);
  wheel.rotation.z = Math.PI / 2;
  m.add(wheel);

  m.add(box(0.24, 0.04, 0.18, steel, 0.24, 0.05, 0.27));
  for (let row = 0; row < 3; row++) {
    m.add(box(0.18, 0.022, 0.13, iron, 0.24, 0.082 + row * 0.026, 0.27));
  }

  return m;
}

function buildModernFineryForge() {
  const m = new THREE.Group();
  const concrete = 0x64748b;
  const wallLight = 0xf8fafc;
  const accentBlue = 0x0284c7;
  const steel = 0x334155;
  const iron = 0x1e293b;
  const fireOrange = 0xf97316;

  m.add(box(0.88, 0.03, 0.88, concrete, 0, 0.015, 0));

  m.add(box(0.74, 0.46, 0.5, wallLight, -0.03, 0.25, -0.12));
  m.add(box(0.76, 0.045, 0.52, accentBlue, -0.03, 0.46, -0.12));
  m.add(pitchedRoof(0.78, 0.14, 0.54, steel, -0.03, 0.485, -0.12));

  m.add(box(0.22, 0.13, 0.025, fireOrange, -0.2, 0.18, 0.135, 0xfef08a));

  m.add(box(0.32, 0.03, 0.18, steel, 0.22, 0.045, 0.27));
  for (let row = 0; row < 3; row++) {
    m.add(box(0.24, 0.025, 0.14, iron, 0.22, 0.075 + row * 0.028, 0.27));
  }

  return m;
}

export function buildFineryForge(g) {
  const med = buildMedievalFineryForge();
  const industrial = buildIndustrialFineryForge();
  const modern = buildModernFineryForge();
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
    medieval: Array.of({ x: 0.21, y: 0.86, z: -0.19, color: "dark" }),
    industrial: Array.of({ x: 0.34, y: 1.0, z: -0.24, color: "dark" }),
    modern: Array.of(),
  };
  g.userData.eraSparks = {
    medieval: Array.of(
      { x: -0.03, y: 0.19, z: 0.065, spread: 0.035, height: 0.2 },
      { x: 0.21, y: 0.14, z: -0.07, spread: 0.03, height: 0.18 },
    ),
    industrial: Array.of(),
    modern: Array.of(),
  };
  g.userData.chimneys = g.userData.eraChimneys.medieval;
  g.userData.sparks = g.userData.eraSparks.medieval;
  return 1.04;
}
