import * as THREE from "three";
import { box, cyl, cone, pedimentWindow } from "../../meshPrimitives.js";
import {
  buildCornerQuoins,
  buildArcadeLoggia,
  buildCoppiRoof,
  buildGuildSign,
} from "../../prefabs/era2Prefabs.js";

export function buildMedievalWeaverManufactory() {
  // Архитектура II эпохи (Ренессанс — Флорентийский цех ткачей Arte della Lana с арочной лоджией и бельведером)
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
  const warmStucco = 0xfde68a;
  const terracotta = 0xc2410c;
  const coppiTile = 0x9a3412;
  const clothCrimson = 0xb91c1c;
  const clothCobalt = 0x1d4ed8;
  const clothGold = 0xd97706;
  const clothCream = 0xf8fafc;
  const iron = 0x1e293b;
  const brass = 0xd97706;

  // 1. Булыжный двор мануфактуры с каменным поребриком
  m.add(box(0.9, 0.03, 0.9, darkStone, 0, 0.015, 0));
  m.add(box(0.84, 0.01, 0.84, lightStone, 0, 0.035, 0));

  // 2. Главный корпус мануфактуры с монолитной арочной лоджией на 1-м этаже (сзади)
  const hx = -0.07;
  const hz = -0.19;

  // Каменный стилобат (y = 0.04..0.09)
  m.add(box(0.62, 0.05, 0.36, darkStone, hx, 0.065, hz));

  // Задняя стена и боковые устои лоджии
  m.add(box(0.58, 0.22, 0.04, limePlaster, hx, 0.2, hz - 0.13));
  for (const dx of Array.of(hx - 0.27, hx + 0.27)) {
    m.add(box(0.052, 0.22, 0.3, limePlaster, dx, 0.2, hz));
  }

  // Перевязанный угловой руст на углах 1-го этажа (префаб buildCornerQuoins)
  m.add(
    buildCornerQuoins({
      x: hx,
      z: hz,
      halfW: 0.296,
      halfD: 0.15,
      startY: 0.125,
      rows: 3,
      stepY: 0.062,
      longSize: 0.062,
      shortSize: 0.044,
      outset: 0.008,
      color: travertine,
    }),
  );

  // Арочная лоджия с 4 полуциркульными арками (префаб buildArcadeLoggia)
  m.add(
    buildArcadeLoggia({
      colXs: Array.of(hx - 0.244, hx - 0.122, hx, hx + 0.122, hx + 0.244),
      baseY: 0.09,
      archY: 0.238,
      z: hz + 0.14,
      wallColor: limePlaster,
      columnColor: marbleWhite,
      trimColor: travertine,
    }),
  );

  // Дверь мастерской в глубине галереи
  m.add(box(0.105, 0.175, 0.022, oakWood, hx + 0.08, 0.175, hz - 0.105));

  // Межэтажный карниз marcapiano (y = 0.30..0.326)
  m.add(box(0.63, 0.026, 0.38, travertine, hx, 0.313, hz));

  // Второй этаж: тёплая штукатурка с пилястрами и окнами с треугольными сандриками (y = 0.326..0.51)
  m.add(box(0.58, 0.184, 0.34, warmStucco, hx, 0.418, hz));
  for (const px of Array.of(hx - 0.275, hx - 0.09, hx + 0.09, hx + 0.275)) {
    m.add(box(0.026, 0.184, 0.024, travertine, px, 0.418, hz + 0.168));
  }
  for (const wx of Array.of(hx - 0.18, hx, hx + 0.18)) {
    m.add(pedimentWindow(0.064, 0.08, wx, 0.418, hz + 0.174));
  }

  // 3. Флорентийский сушильный этаж-бельведер (altana) с сукном под перекладиной
  m.add(box(0.61, 0.022, 0.37, travertine, hx, 0.521, hz));
  for (const px of Array.of(hx - 0.27, hx - 0.09, hx + 0.09, hx + 0.27)) {
    for (const pz of Array.of(hz - 0.15, hz + 0.15)) {
      m.add(box(0.024, 0.125, 0.024, darkWood, px, 0.59, pz));
    }
  }
  m.add(box(0.56, 0.014, 0.014, warmTimber, hx, 0.625, hz + 0.15));
  for (const [cx, col] of Array.of(
    Array.of(hx - 0.18, clothCrimson),
    Array.of(hx, clothCobalt),
    Array.of(hx + 0.18, clothGold),
  )) {
    m.add(box(0.11, 0.084, 0.01, col, cx, 0.574, hz + 0.15));
  }

  // Поперечная рельефная терракотовая кровля coppi (префаб buildCoppiRoof)
  m.add(
    buildCoppiRoof({
      w: 0.41,
      h: 0.15,
      d: 0.61,
      x: hx,
      y: 0.652,
      z: hz,
      roofColor: terracotta,
      ridgeColor: coppiTile,
      withGable: false,
      rotated: true,
    }),
  );

  // 4. Угловая гильдейская башня с гладкой штукатуркой, межэтажным поясом и окнами
  const tx = 0.32;
  const tz = -0.21;
  m.add(box(0.21, 0.05, 0.27, darkStone, tx, 0.065, tz));
  m.add(box(0.19, 0.75, 0.25, limePlaster, tx, 0.465, tz));
  m.add(box(0.205, 0.022, 0.265, travertine, tx, 0.313, tz));
  m.add(box(0.205, 0.022, 0.265, travertine, tx, 0.58, tz));
  m.add(box(0.215, 0.026, 0.275, travertine, tx, 0.845, tz));

  m.add(pedimentWindow(0.056, 0.078, tx, 0.73, tz + 0.128));
  m.add(box(0.058, 0.076, 0.02, travertine, tx, 0.73, tz - 0.126));
  m.add(box(0.04, 0.058, 0.024, 0xfef08a, tx, 0.73, tz - 0.128, 0xf59e0b));

  for (const wy of Array.of(0.45, 0.73)) {
    m.add(box(0.02, 0.076, 0.062, travertine, tx + 0.096, wy, tz));
    m.add(box(0.024, 0.058, 0.044, 0xfef08a, tx + 0.098, wy, tz, 0xf59e0b));
  }

  const towerCap = cone(0.17, 0.19, 4, terracotta, tx, 0.948, tz);
  towerCap.rotation.y = Math.PI / 4;
  m.add(towerCap);
  m.add(cyl(0.008, 0.012, 0.08, 8, brass, tx, 1.073, tz));

  // Цеховая вывеска гильдии ткачей на кованом кронштейне (префаб buildGuildSign)
  m.add(
    buildGuildSign({
      x: -0.39,
      y: 0.47,
      z: hz + 0.18,
      dir: -1,
      ironColor: iron,
      emblemColor: brass,
    }),
  );

  // 5. Живая анимация: большое прядильно-мотальное колесо (medRotor) и ткацкий стан (слева спереди)
  const wheelX = -0.3;
  const wheelZ = 0.2;

  m.add(box(0.09, 0.024, 0.22, darkWood, wheelX, 0.052, wheelZ));
  for (const sx of Array.of(wheelX - 0.032, wheelX + 0.032)) {
    m.add(box(0.016, 0.17, 0.02, oakWood, sx, 0.145, wheelZ - 0.03));
  }
  m.add(box(0.018, 0.12, 0.018, oakWood, wheelX, 0.12, wheelZ + 0.085));
  m.add(cyl(0.018, 0.018, 0.045, 8, clothCream, wheelX, 0.175, wheelZ + 0.085));

  const medRotor = new THREE.Group();
  medRotor.position.set(wheelX, 0.2, wheelZ - 0.03);
  const wheelAxle = cyl(0.01, 0.01, 0.08, 8, iron, 0, 0, 0);
  wheelAxle.rotation.z = Math.PI / 2;
  medRotor.add(wheelAxle);
  const rim = cyl(0.095, 0.095, 0.018, 16, oakWood, 0, 0, 0);
  rim.rotation.z = Math.PI / 2;
  medRotor.add(rim);
  medRotor.add(box(0.012, 0.18, 0.012, darkWood, 0, 0, 0));
  medRotor.add(box(0.012, 0.012, 0.18, darkWood, 0, 0, 0));
  m.add(medRotor);

  // Горизонтальный деревянный ткацкий стан
  const loomX = -0.11;
  const loomZ = 0.24;
  for (const dx of Array.of(loomX - 0.075, loomX + 0.075)) {
    for (const dz of Array.of(loomZ - 0.085, loomZ + 0.085)) {
      m.add(box(0.022, 0.24, 0.022, darkWood, dx, 0.16, dz));
    }
  }
  m.add(box(0.17, 0.02, 0.19, oakWood, loomX, 0.275, loomZ));
  m.add(box(0.13, 0.012, 0.15, clothCrimson, loomX, 0.165, loomZ));
  m.add(box(0.145, 0.028, 0.028, clothCream, loomX, 0.165, loomZ - 0.075));

  // 6. Красильные чаны и прилавок с рулонами ткани (справа спереди)
  for (const [vx, vz, dyeCol] of Array.of(
    Array.of(0.14, 0.12, clothCobalt),
    Array.of(0.29, 0.12, clothCrimson),
  )) {
    m.add(cyl(0.058, 0.052, 0.11, 12, oakWood, vx, 0.092, vz));
    for (const hy of Array.of(0.068, 0.125)) {
      m.add(cyl(0.06, 0.06, 0.011, 12, iron, vx, hy, vz));
    }
    m.add(cyl(0.048, 0.048, 0.008, 12, dyeCol, vx, 0.148, vz));
  }

  m.add(box(0.28, 0.08, 0.14, oakWood, 0.22, 0.078, 0.3));
  m.add(box(0.3, 0.018, 0.16, darkWood, 0.22, 0.125, 0.3));

  for (const [rx, ry, col] of Array.of(
    Array.of(0.15, 0.152, clothCrimson),
    Array.of(0.22, 0.152, clothCobalt),
    Array.of(0.29, 0.152, clothGold),
    Array.of(0.185, 0.186, clothCream),
    Array.of(0.255, 0.186, clothCrimson),
  )) {
    const roll = cyl(0.022, 0.022, 0.13, 10, col, rx, ry, 0.3);
    roll.rotation.x = Math.PI / 2;
    m.add(roll);
  }

  return { group: m, rotor: medRotor };
}
