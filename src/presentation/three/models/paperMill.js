import * as THREE from "three";
import { box, cyl, pitchedRoof } from "../meshPrimitives.js";
import {
  buildMillWaterSystem,
  buildArchedPortal,
  buildTimberLouvreWindow,
  buildCoppiRoof,
} from "../prefabs/era2Prefabs.js";

function buildMedievalPaperMill() {
  // Архитектура II эпохи (Ренессанс — Водяная бумажная мельница Фабриано XVI века с высокой сушильной башней с жалюзи)
  const m = new THREE.Group();
  const darkWood = 0x451a03;
  const oakWood = 0x78350f;
  const warmTimber = 0x92400e;
  const stone = 0x64748b;
  const darkStone = 0x475569;
  const lightStone = 0x94a3b8;
  const travertine = 0xcbd5e1;
  const limePlaster = 0xfef3c7;
  const warmStucco = 0xfde68a;
  const coppiTile = 0xb91c1c;
  const coppiDark = 0x991b1b;
  const paperWhite = 0xffffff;
  const paperCream = 0xf8fafc;
  const iron = 0x1e293b;
  const brass = 0xd97706;

  // 1. Береговая площадка мельницы
  m.add(box(0.88, 0.03, 0.88, darkStone, 0, 0.015, 0));

  // 2. Водовод-акведук, каменный канал и верхнебойное водяное колесо (префаб buildMillWaterSystem)
  const waterSys = buildMillWaterSystem({
    wheelX: -0.33,
    wheelZ: -0.14,
    wheelRadius: 0.142,
    wheelWidth: 0.088,
    wheelY: 0.185,
    axleLen: 0.28,
    axleCenterX: -0.24,
    flumeY: 0.35,
    stoneColor: stone,
    oakColor: oakWood,
    darkWood,
    timberColor: warmTimber,
  });
  m.add(waterSys.group);

  // 3. Левое крыло — каменный толчейный и черпальный цех (низкий корпус, y = 0.03..0.34)
  const lx = -0.08;
  const lz = -0.17;
  const frontZ = lz + 0.18;

  m.add(box(0.34, 0.05, 0.4, darkStone, lx, 0.055, lz));
  m.add(box(0.32, 0.23, 0.36, stone, lx, 0.195, lz));
  m.add(box(0.34, 0.022, 0.38, travertine, lx, 0.32, lz));

  // Арочный входной портал в толчейный цех (префаб buildArchedPortal) и окно мастерской
  m.add(
    buildArchedPortal({
      x: lx - 0.03,
      z: frontZ,
      baseY: 0.04,
      innerR: 0.04,
      pillarW: 0.02,
      doorH: 0.145,
      stoneColor: lightStone,
      keystoneColor: travertine,
      doorColor: oakWood,
    }),
  );

  m.add(box(0.082, 0.086, 0.02, lightStone, lx + 0.095, 0.185, frontZ + 0.006));
  m.add(
    box(
      0.062,
      0.066,
      0.024,
      0xfef08a,
      lx + 0.095,
      0.185,
      frontZ + 0.009,
      0xf59e0b,
    ),
  );

  // Рельефная терракотовая кровля coppi над низким цехом (префаб buildCoppiRoof)
  m.add(
    buildCoppiRoof({
      w: 0.37,
      h: 0.16,
      d: 0.41,
      x: lx,
      y: 0.331,
      z: lz,
      roofColor: coppiTile,
      ridgeColor: coppiDark,
      gableColor: warmStucco,
      withGable: true,
    }),
  );

  // 4. Правое высокое крыло — сушильная башня с деревянными жалюзи для проветривания бумаги (y = 0.03..0.66)
  const rx = 0.23;
  const rz = -0.17;

  // Каменный первый этаж склада бумаги (y = 0.03..0.28)
  m.add(box(0.3, 0.05, 0.42, darkStone, rx, 0.055, rz));
  m.add(box(0.28, 0.2, 0.38, stone, rx, 0.18, rz));
  m.add(box(0.3, 0.022, 0.4, travertine, rx, 0.29, rz));

  // Окно склада на первом этаже
  m.add(box(0.084, 0.088, 0.02, lightStone, rx, 0.18, rz + 0.192));
  m.add(box(0.064, 0.068, 0.024, 0xfef08a, rx, 0.18, rz + 0.194, 0xf59e0b));

  // Высокий двухъярусный деревянно-штукатурный сушильный амбар с жалюзийными ставнями (y = 0.30..0.64)
  m.add(box(0.28, 0.34, 0.38, limePlaster, rx, 0.47, rz));
  for (const dx of Array.of(rx - 0.132, rx + 0.132)) {
    for (const dz of Array.of(rz - 0.182, rz + 0.182)) {
      m.add(box(0.024, 0.34, 0.024, darkWood, dx, 0.47, dz));
    }
  }
  m.add(box(0.3, 0.018, 0.4, darkWood, rx, 0.47, rz));

  // Деревянные жалюзийные окна-продухи сушильни на 2-м и 3-м ярусах (префаб buildTimberLouvreWindow)
  for (const wy of Array.of(0.385, 0.555)) {
    for (const wx of Array.of(rx - 0.062, rx + 0.062)) {
      m.add(
        buildTimberLouvreWindow({
          x: wx,
          y: wy,
          z: rz + 0.192,
          w: 0.084,
          h: 0.11,
          slatCount: 5,
          frameColor: darkWood,
          slatColor: warmTimber,
        }),
      );
    }
  }

  // Поперечная рельефная черепичная кровля высокой сушильной башни (префаб buildCoppiRoof)
  m.add(
    buildCoppiRoof({
      w: 0.42,
      h: 0.17,
      d: 0.33,
      x: rx,
      y: 0.645,
      z: rz,
      roofColor: coppiTile,
      ridgeColor: coppiDark,
      consoleColor: darkWood,
      withGable: false,
      rotated: true,
      consolesZ: 0.195,
      consoleXs: Array.of(rx - 0.09, rx, rx + 0.09),
    }),
  );

  // 5. Двор бумажного мастера: черпальный чан с пульпой, винтовой пресс и стол со стопами бумаги
  const vatX = -0.17;
  const vatZ = 0.28;
  m.add(cyl(0.068, 0.06, 0.105, 14, oakWood, vatX, 0.082, vatZ));
  for (const hy of Array.of(0.06, 0.114)) {
    m.add(cyl(0.07, 0.07, 0.011, 14, iron, vatX, hy, vatZ));
  }
  m.add(cyl(0.058, 0.058, 0.008, 14, paperCream, vatX, 0.137, vatZ));
  m.add(box(0.105, 0.012, 0.08, warmTimber, vatX + 0.018, 0.147, vatZ + 0.018));
  m.add(box(0.084, 0.016, 0.06, paperWhite, vatX + 0.018, 0.147, vatZ + 0.018));

  const pressX = 0.04;
  const pressZ = 0.27;
  m.add(box(0.15, 0.022, 0.125, darkWood, pressX, 0.041, pressZ));
  for (const sx of Array.of(pressX - 0.058, pressX + 0.058)) {
    m.add(box(0.02, 0.22, 0.022, oakWood, sx, 0.16, pressZ));
  }
  m.add(box(0.15, 0.028, 0.034, darkWood, pressX, 0.265, pressZ));
  m.add(box(0.09, 0.04, 0.075, paperCream, pressX, 0.072, pressZ));
  m.add(box(0.105, 0.016, 0.09, warmTimber, pressX, 0.102, pressZ));

  const screwGroup = new THREE.Group();
  screwGroup.position.set(pressX, 0.2, pressZ);
  screwGroup.rotation.y = -Math.PI / 3;
  screwGroup.add(cyl(0.012, 0.012, 0.105, 10, iron, 0, 0, 0));
  screwGroup.add(box(0.074, 0.012, 0.012, oakWood, 0.026, 0.01, 0));
  screwGroup.add(cyl(0.01, 0.01, 0.028, 8, brass, 0.06, 0.01, 0));
  m.add(screwGroup);

  m.add(box(0.24, 0.075, 0.15, oakWood, 0.26, 0.068, 0.27));
  m.add(box(0.26, 0.016, 0.17, darkWood, 0.26, 0.112, 0.27));

  for (const [sx, sh, col] of Array.of(
    Array.of(0.2, 0.055, paperWhite),
    Array.of(0.31, 0.045, paperCream),
  )) {
    m.add(box(0.088, sh, 0.115, col, sx, 0.12 + sh * 0.5, 0.27));
    m.add(box(0.092, 0.008, 0.119, warmTimber, sx, 0.12 + sh * 0.5, 0.27));
  }

  return { group: m, rotor: waterSys.rotor };
}

function buildIndustrialPaperMill() {
  const m = new THREE.Group();
  const stone = 0x475569;
  const brick = 0x991b1b;
  const darkBrick = 0x7f1d1d;
  const steel = 0x334155;
  const iron = 0x1e293b;
  const waterBlue = 0x0284c7;
  const paperWhite = 0xffffff;
  const paperCream = 0xfef3c7;

  m.add(box(0.88, 0.03, 0.88, stone, 0, 0.015, 0));
  m.add(box(0.22, 0.022, 0.86, waterBlue, -0.3, 0.032, 0));

  m.add(box(0.56, 0.52, 0.48, brick, 0.08, 0.28, -0.12));
  for (const dx of Array.of(-0.18, 0.0, 0.18, 0.34)) {
    m.add(box(0.04, 0.54, 0.51, darkBrick, dx, 0.28, -0.12));
  }
  m.add(pitchedRoof(0.62, 0.18, 0.54, steel, 0.08, 0.54, -0.12));

  for (const fy of Array.of(0.22, 0.42)) {
    for (const dx of Array.of(-0.08, 0.1, 0.26)) {
      m.add(box(0.11, 0.1, 0.025, 0xfef08a, dx, fy, 0.125, 0xf59e0b));
    }
  }

  m.add(box(0.16, 0.2, 0.16, darkBrick, 0.34, 0.12, -0.24));
  m.add(cyl(0.048, 0.065, 0.78, 12, brick, 0.34, 0.58, -0.24));
  m.add(cyl(0.068, 0.068, 0.025, 12, iron, 0.34, 0.96, -0.24));

  const wheel = cyl(0.15, 0.15, 0.1, 16, iron, -0.3, 0.2, -0.12);
  wheel.rotation.z = Math.PI / 2;
  m.add(wheel);

  m.add(box(0.28, 0.14, 0.16, iron, -0.06, 0.1, 0.25));
  for (const rx of Array.of(-0.13, 0.01)) {
    const roll = cyl(0.042, 0.042, 0.14, 12, paperWhite, rx, 0.19, 0.25);
    roll.rotation.x = Math.PI / 2;
    m.add(roll);
  }

  m.add(box(0.24, 0.06, 0.16, steel, 0.26, 0.06, 0.27));
  for (const [rx, ry, col] of Array.of(
    Array.of(0.2, 0.12, paperWhite),
    Array.of(0.31, 0.12, paperCream),
  )) {
    const roll = cyl(0.032, 0.032, 0.14, 12, col, rx, ry, 0.27);
    roll.rotation.x = Math.PI / 2;
    m.add(roll);
  }

  return m;
}

function buildModernPaperMill() {
  const m = new THREE.Group();
  const concrete = 0x64748b;
  const wallLight = 0xf8fafc;
  const accentBlue = 0x0284c7;
  const steel = 0x334155;
  const paperWhite = 0xffffff;
  const paperSky = 0xe0f2fe;

  m.add(box(0.88, 0.03, 0.88, concrete, 0, 0.015, 0));

  m.add(box(0.74, 0.46, 0.5, wallLight, -0.03, 0.25, -0.12));
  m.add(box(0.76, 0.045, 0.52, accentBlue, -0.03, 0.46, -0.12));
  m.add(pitchedRoof(0.78, 0.14, 0.54, steel, -0.03, 0.485, -0.12));

  for (const dx of Array.of(-0.24, 0.18)) {
    m.add(box(0.2, 0.13, 0.025, 0xbae6fd, dx, 0.31, 0.135, 0x38bdf8));
  }

  m.add(box(0.36, 0.16, 0.16, steel, -0.14, 0.11, 0.26));
  for (const rx of Array.of(-0.22, -0.14, -0.06)) {
    const cylUnit = cyl(0.032, 0.032, 0.15, 12, paperWhite, rx, 0.21, 0.26);
    cylUnit.rotation.x = Math.PI / 2;
    m.add(cylUnit);
  }

  m.add(box(0.26, 0.03, 0.18, steel, 0.25, 0.045, 0.27));
  for (const [rx, col] of Array.of(
    Array.of(0.19, paperWhite),
    Array.of(0.31, paperSky),
  )) {
    const roll = cyl(0.036, 0.036, 0.15, 12, col, rx, 0.095, 0.27);
    roll.rotation.x = Math.PI / 2;
    m.add(roll);
  }

  return m;
}

export function buildPaperMill(g) {
  const med = buildMedievalPaperMill();
  const industrial = buildIndustrialPaperMill();
  const modern = buildModernPaperMill();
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
    industrial: Array.of({ x: 0.34, y: 1.0, z: -0.24, color: "dark" }),
    modern: Array.of(),
  };
  g.userData.chimneys = g.userData.eraChimneys.medieval;
  return 1.08;
}
