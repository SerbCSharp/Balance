import * as THREE from "three";
import { box, cyl, pitchedRoof, pedimentWindow } from "../meshPrimitives.js";
import {
  buildCornerQuoins,
  buildArcadeLoggia,
  buildCoppiRoof,
  buildDormerWindow,
  buildRenaissanceDoor,
  buildGuildSign,
} from "../prefabs/era2Prefabs.js";

function buildRenaissanceCottonMill() {
  const m = new THREE.Group();
  const darkStone = 0x475569;
  const lightStone = 0x94a3b8;
  const travertine = 0xcbd5e1;
  const marbleWhite = 0xf8fafc;
  const darkWood = 0x451a03;
  const oakWood = 0x78350f;
  const warmTimber = 0x92400e;
  const limePlaster = 0xfef3c7;
  const warmStucco = 0xfde68a;
  const terracotta = 0xc2410c;
  const coppiTile = 0x9a3412;
  const cottonWhite = 0xffffff;
  const cottonCream = 0xf8fafc;
  const baleRope = 0xb45309;
  const iron = 0x1e293b;
  const brass = 0xd97706;

  // 1. Булыжный двор мануфактуры с каменным поребриком
  m.add(box(0.9, 0.03, 0.9, darkStone, 0, 0.015, 0));
  m.add(box(0.84, 0.01, 0.84, lightStone, 0, 0.035, 0));

  // 2. Главный двухэтажный корпус мануфактуры с арочной лоджией (слева-сзади)
  const hx = -0.11;
  const hz = -0.18;

  m.add(box(0.56, 0.05, 0.38, darkStone, hx, 0.065, hz));
  m.add(box(0.52, 0.22, 0.04, limePlaster, hx, 0.2, hz - 0.14));
  for (const dx of Array.of(hx - 0.242, hx + 0.242)) {
    m.add(box(0.052, 0.22, 0.32, limePlaster, dx, 0.2, hz));
  }

  m.add(
    buildCornerQuoins({
      x: hx,
      z: hz,
      halfW: 0.272,
      halfD: 0.164,
      startY: 0.125,
      rows: 3,
      stepY: 0.062,
      longSize: 0.062,
      shortSize: 0.044,
      color: travertine,
    }),
  );

  m.add(
    buildArcadeLoggia({
      colXs: Array.of(hx - 0.216, hx - 0.072, hx + 0.072, hx + 0.216),
      baseY: 0.09,
      archY: 0.238,
      z: hz + 0.15,
      wallColor: limePlaster,
      columnColor: marbleWhite,
      trimColor: travertine,
    }),
  );

  // Дверь в глубине лоджии
  m.add(box(0.11, 0.175, 0.022, oakWood, hx, 0.175, hz - 0.115));

  // Межэтажный карниз и второй этаж
  m.add(box(0.57, 0.026, 0.4, travertine, hx, 0.313, hz));
  m.add(box(0.52, 0.199, 0.36, warmStucco, hx, 0.425, hz));
  for (const px of Array.of(hx - 0.248, hx, hx + 0.248)) {
    m.add(box(0.028, 0.199, 0.024, travertine, px, 0.425, hz + 0.179));
  }
  for (const wx of Array.of(hx - 0.135, hx + 0.135)) {
    m.add(pedimentWindow(0.07, 0.084, wx, 0.425, hz + 0.184));
  }
  m.add(box(0.57, 0.026, 0.4, travertine, hx, 0.538, hz));

  // Поперечная рельефная терракотовая кровля coppi с тимпанами по торцам, консолями и люкарной
  m.add(
    buildCoppiRoof({
      w: 0.41,
      h: 0.175,
      d: 0.56,
      x: hx,
      y: 0.551,
      z: hz,
      roofColor: terracotta,
      ridgeColor: coppiTile,
      gableColor: limePlaster,
      withGable: true,
      rotated: true,
      consolesZ: 0.19,
      consoleXs: Array.of(hx - 0.18, hx, hx + 0.18),
    }),
  );

  m.add(
    buildDormerWindow({
      x: hx,
      y: 0.635,
      z: hz + 0.15,
      w: 0.11,
      h: 0.095,
      d: 0.1,
      wallColor: limePlaster,
      roofColor: coppiTile,
      trimColor: travertine,
    }),
  );

  // 3. Правое пристроенное крыло (префаб buildRenaissanceDoor + окно с сандриком + кровля coppi)
  const sx = 0.27;
  const sz = -0.17;
  const wingFrontZ = sz + 0.16;

  m.add(box(0.24, 0.05, 0.34, darkStone, sx, 0.065, sz));
  m.add(box(0.22, 0.32, 0.32, limePlaster, sx, 0.25, sz));
  m.add(box(0.24, 0.024, 0.34, travertine, sx, 0.422, sz));

  m.add(
    buildRenaissanceDoor({
      x: sx,
      y: 0.18,
      z: wingFrontZ,
      w: 0.114,
      h: 0.156,
      frameColor: darkWood,
      leafColor: oakWood,
      ironColor: iron,
      surroundColor: travertine,
      withPediment: true,
      step: { w: 0.14, h: 0.02, d: 0.05, y: 0.095, z: wingFrontZ + 0.02 },
    }),
  );

  m.add(pedimentWindow(0.064, 0.072, sx, 0.352, wingFrontZ + 0.012));

  m.add(
    buildCoppiRoof({
      w: 0.25,
      h: 0.125,
      d: 0.35,
      x: sx,
      y: 0.434,
      z: sz,
      roofColor: coppiTile,
      ridgeColor: darkWood,
      gableColor: limePlaster,
      withGable: true,
    }),
  );

  // 4. Цеховая вывеска гильдии хлопкоткачей (префаб buildGuildSign)
  m.add(
    buildGuildSign({
      x: -0.4,
      y: 0.47,
      z: hz + 0.19,
      dir: -1,
      ironColor: iron,
      emblemColor: brass,
    }),
  );

  // 5. Живая анимация: открытый валковый станок-джин с двумя белыми валиками и маховиком (слева спереди)
  const ginX = -0.25;
  const ginZ = 0.23;

  m.add(box(0.22, 0.024, 0.15, darkWood, ginX, 0.052, ginZ));
  for (const px of Array.of(ginX - 0.085, ginX + 0.085)) {
    for (const pz of Array.of(ginZ - 0.055, ginZ + 0.055)) {
      m.add(box(0.02, 0.155, 0.02, oakWood, px, 0.138, pz));
    }
    m.add(box(0.022, 0.02, 0.135, darkWood, px, 0.215, ginZ));
  }
  const lowerRoller = cyl(
    0.022,
    0.022,
    0.15,
    12,
    cottonCream,
    ginX,
    0.125,
    ginZ + 0.016,
  );
  lowerRoller.rotation.z = Math.PI / 2;
  m.add(lowerRoller);

  const medRotor = new THREE.Group();
  medRotor.position.set(ginX, 0.175, ginZ - 0.01);
  const drum = cyl(0.032, 0.032, 0.15, 14, cottonWhite, 0, 0, 0);
  drum.rotation.z = Math.PI / 2;
  medRotor.add(drum);
  const spindle = cyl(0.011, 0.011, 0.215, 8, iron, 0, 0, 0);
  spindle.rotation.z = Math.PI / 2;
  medRotor.add(spindle);
  const flywheel = cyl(0.068, 0.068, 0.014, 14, darkWood, -0.105, 0, 0);
  flywheel.rotation.z = Math.PI / 2;
  medRotor.add(flywheel);
  medRotor.add(box(0.01, 0.125, 0.01, iron, -0.105, 0, 0));
  medRotor.add(box(0.01, 0.01, 0.125, iron, -0.105, 0, 0));
  m.add(medRotor);

  // Плетёная корзина с белым хлопком-сырцом рядом со станком
  const basketX = -0.05;
  const basketZ = 0.24;
  m.add(cyl(0.068, 0.054, 0.095, 10, warmTimber, basketX, 0.088, basketZ));
  m.add(cyl(0.072, 0.072, 0.012, 10, oakWood, basketX, 0.138, basketZ));
  for (const [cx, cy, cz, r] of Array.of(
    Array.of(basketX - 0.02, 0.152, basketZ - 0.01, 0.032),
    Array.of(basketX + 0.022, 0.15, basketZ + 0.012, 0.03),
    Array.of(basketX, 0.168, basketZ, 0.034),
  )) {
    m.add(cyl(r * 0.85, r, r * 0.9, 10, cottonWhite, cx, cy, cz));
  }

  // 6. Перевязанные кипы очищенного хлопка и рулоны бумазея на деревянном помосте (справа спереди)
  m.add(box(0.32, 0.022, 0.22, darkWood, 0.21, 0.051, 0.25));

  for (const [bx, by, bz, col] of Array.of(
    Array.of(0.14, 0.095, 0.22, cottonCream),
    Array.of(0.27, 0.095, 0.22, cottonWhite),
    Array.of(0.205, 0.162, 0.22, cottonCream),
  )) {
    m.add(box(0.115, 0.066, 0.095, col, bx, by, bz));
    for (const rx of Array.of(bx - 0.032, bx + 0.032)) {
      m.add(box(0.008, 0.07, 0.099, baleRope, rx, by, bz));
    }
  }

  for (const [rx, col] of Array.of(
    Array.of(0.13, cottonWhite),
    Array.of(0.2, 0x0284c7),
    Array.of(0.27, 0xd97706),
  )) {
    const roll = cyl(0.022, 0.022, 0.095, 10, col, rx, 0.084, 0.32);
    roll.rotation.x = Math.PI / 2;
    m.add(roll);
  }

  return { group: m, rotor: medRotor };
}

function buildIndustrialCottonMill() {
  const m = new THREE.Group();
  const stone = 0x475569;
  const brick = 0x991b1b;
  const darkBrick = 0x7f1d1d;
  const steel = 0x334155;
  const iron = 0x1e293b;
  const cottonWhite = 0xffffff;
  const cottonCream = 0xfef3c7;

  m.add(box(0.88, 0.03, 0.88, stone, 0, 0.015, 0));

  m.add(box(0.7, 0.56, 0.48, brick, -0.05, 0.3, -0.12));
  for (const dx of Array.of(-0.38, -0.16, 0.06, 0.28)) {
    m.add(box(0.045, 0.58, 0.51, darkBrick, dx, 0.3, -0.12));
  }
  m.add(pitchedRoof(0.76, 0.18, 0.54, steel, -0.05, 0.58, -0.12));

  for (const fy of Array.of(0.24, 0.44)) {
    for (const dx of Array.of(-0.27, -0.05, 0.17)) {
      m.add(box(0.12, 0.11, 0.025, 0xfef08a, dx, fy, 0.125, 0xf59e0b));
    }
  }

  m.add(box(0.16, 0.2, 0.16, darkBrick, 0.34, 0.12, -0.24));
  m.add(cyl(0.048, 0.065, 0.78, 12, brick, 0.34, 0.58, -0.24));
  m.add(cyl(0.068, 0.068, 0.025, 12, iron, 0.34, 0.96, -0.24));

  m.add(box(0.28, 0.14, 0.16, iron, -0.2, 0.1, 0.25));
  for (const rx of Array.of(-0.26, -0.14)) {
    const roller = cyl(0.038, 0.038, 0.14, 12, cottonWhite, rx, 0.19, 0.25);
    roller.rotation.x = Math.PI / 2;
    m.add(roller);
  }

  m.add(box(0.3, 0.04, 0.18, steel, 0.22, 0.05, 0.27));
  for (const [bx, by, col] of Array.of(
    Array.of(0.14, 0.11, cottonWhite),
    Array.of(0.29, 0.11, cottonCream),
    Array.of(0.215, 0.185, cottonWhite),
  )) {
    m.add(box(0.12, 0.075, 0.13, col, bx, by, 0.27));
  }

  return m;
}

function buildModernCottonMill() {
  const m = new THREE.Group();
  const concrete = 0x64748b;
  const wallLight = 0xf8fafc;
  const accentBlue = 0x0284c7;
  const steel = 0x334155;
  const cottonWhite = 0xffffff;
  const cottonSky = 0xe0f2fe;
  m.add(box(0.88, 0.03, 0.88, concrete, 0, 0.015, 0));
  m.add(box(0.74, 0.46, 0.5, wallLight, -0.03, 0.25, -0.12));
  m.add(box(0.76, 0.045, 0.52, accentBlue, -0.03, 0.46, -0.12));
  m.add(pitchedRoof(0.78, 0.14, 0.54, steel, -0.03, 0.485, -0.12));
  for (const dx of Array.of(-0.24, 0.18)) {
    m.add(box(0.2, 0.13, 0.025, 0xbae6fd, dx, 0.31, 0.135, 0x38bdf8));
  }
  m.add(box(0.32, 0.16, 0.16, steel, -0.18, 0.11, 0.26));
  for (const rx of Array.of(-0.26, -0.18, -0.1)) {
    const spool = cyl(0.032, 0.032, 0.15, 12, cottonWhite, rx, 0.22, 0.26);
    spool.rotation.x = Math.PI / 2;
    m.add(spool);
  }
  m.add(box(0.32, 0.03, 0.18, steel, 0.22, 0.045, 0.27));
  for (const [bx, by, col] of Array.of(
    Array.of(0.14, 0.1, cottonWhite),
    Array.of(0.29, 0.1, cottonSky),
    Array.of(0.215, 0.175, cottonWhite),
  )) {
    m.add(box(0.12, 0.075, 0.13, col, bx, by, 0.27));
  }
  return m;
}

export function buildCottonMill(g) {
  const med = buildRenaissanceCottonMill();
  const industrial = buildIndustrialCottonMill();
  const modern = buildModernCottonMill();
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
  return 1.04;
}
