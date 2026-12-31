import * as THREE from "three";
import { box, cyl, pedimentWindow } from "../../meshPrimitives.js";
import {
  buildCornerQuoins,
  buildArcadeLoggia,
  buildCoppiRoof,
  buildSteppedGable,
  buildRenaissanceDoor,
  buildDormerWindow,
  buildEra2Chimney,
  buildGuildSign,
} from "../../prefabs/era2Prefabs.js";

export function buildMedievalPrintingPress() {
  // Архитектура II эпохи (Ренессанс — Антверпенский печатный двор Плантена-Моретуса XVI века с аркадой печатного зала, наборным реалом и книжной лавкой)
  const m = new THREE.Group();
  const stone = 0x64748b;
  const darkStone = 0x475569;
  const lightStone = 0x94a3b8;
  const travertine = 0xcbd5e1;
  const marbleWhite = 0xf8fafc;
  const brick = 0x991b1b;
  const darkBrick = 0x7f1d1d;
  const darkWood = 0x451a03;
  const oakWood = 0x78350f;
  const warmTimber = 0x92400e;
  const limePlaster = 0xfef3c7;
  const stuccoGold = 0xfde68a;
  const coppiTile = 0x9a3412;
  const coppiDark = 0x7c2d12;
  const paperWhite = 0xffffff;
  const paperCream = 0xf8fafc;
  const bookCrimson = 0xb91c1c;
  const bookCobalt = 0x1d4ed8;
  const bookEmerald = 0x15803d;
  const brass = 0xd97706;
  const iron = 0x1e293b;

  // 1. Булыжный двор печатного дома с каменным поребриком
  m.add(box(0.9, 0.03, 0.9, darkStone, 0, 0.015, 0));
  m.add(box(0.84, 0.01, 0.84, lightStone, 0, 0.035, 0));

  // 2. Левое высокое крыло — кирпично-белокаменный печатный дом со светлой аркадой печатного зала и ступенчатым щипцом
  const lx = -0.17;
  const lz = -0.17;
  const lw = 0.4;
  const ld = 0.42;
  const frontZ = lz + ld / 2;

  m.add(box(lw + 0.02, 0.055, ld + 0.02, darkStone, lx, 0.068, lz));
  // Задняя стена и боковые устои аркады 1-го этажа (y = 0.095..0.335)
  m.add(box(lw, 0.24, 0.045, brick, lx, 0.215, lz - ld / 2 + 0.022));
  for (const sx of Array.of(lx - lw / 2 + 0.026, lx + lw / 2 - 0.026)) {
    m.add(box(0.052, 0.24, ld, brick, sx, 0.215, lz));
  }
  // Тёмный интерьер печатного зала в глубине аркады
  m.add(box(lw - 0.11, 0.22, 0.02, 0x1e293b, lx, 0.205, lz - ld / 2 + 0.052));

  // Двухарочная светлая лоджия печатного зала (префаб buildArcadeLoggia — для дневного света наборщикам)
  m.add(
    buildArcadeLoggia({
      colXs: Array.of(lx - 0.148, lx, lx + 0.148),
      baseY: 0.095,
      archY: 0.245,
      z: frontZ - 0.022,
      colRadius: 0.015,
      colHeight: 0.15,
      archThick: 0.018,
      archDepth: 0.036,
      wallColor: brick,
      columnColor: marbleWhite,
      trimColor: travertine,
    }),
  );

  // Второй этаж — корректорская и сушильня оттисков (y = 0.35..0.61)
  m.add(box(lw, 0.26, ld, brick, lx, 0.48, lz));
  for (const hy of Array.of(0.345, 0.618)) {
    m.add(box(lw + 0.026, 0.022, ld + 0.026, travertine, lx, hy, lz));
  }
  m.add(
    buildCornerQuoins({
      x: lx,
      z: lz,
      halfW: lw / 2,
      halfD: ld / 2,
      startY: 0.14,
      rows: 5,
      stepY: 0.092,
      longSize: 0.054,
      shortSize: 0.038,
      outset: 0.004,
      color: travertine,
    }),
  );

  for (const wx of Array.of(lx - 0.092, lx + 0.092)) {
    m.add(pedimentWindow(0.068, 0.092, wx, 0.48, frontZ + 0.004));
  }

  // Черепичная кровля coppi и двусторонний ступенчатый щипец с кран-балкой (префабы buildCoppiRoof, buildSteppedGable)
  m.add(
    buildCoppiRoof({
      w: lw + 0.04,
      h: 0.26,
      d: ld + 0.04,
      x: lx,
      y: 0.629,
      z: lz,
      roofColor: coppiTile,
      ridgeColor: coppiDark,
      withGable: false,
    }),
  );

  for (const sideZ of Array.of(1, -1)) {
    const gableZ = lz + sideZ * (ld / 2 + 0.022);
    m.add(
      buildSteppedGable({
        x: lx,
        z: gableZ,
        sideZ,
        wallColor: brick,
        trimColor: marbleWhite,
        finialColor: brass,
        depth: 0.03,
        tiers: Array.of(
          { w: 0.36, h: 0.085, y: 0.668 },
          { w: 0.25, h: 0.082, y: 0.752 },
          { w: 0.14, h: 0.078, y: 0.832 },
        ),
        obeliskX: 0.13,
        obeliskY: 0.818,
        winY: 0.74,
        winW: 0.062,
        winH: 0.074,
        withCraneBeam: true,
      }),
    );
  }

  // 3. Правое пристроенное крыло — книжная лавка и переплётная мастерская с поперечной кровлей coppi
  const rx = 0.21;
  const rz = -0.18;
  const rightFrontZ = rz + 0.18;

  m.add(box(0.36, 0.055, 0.38, darkStone, rx, 0.068, rz));
  m.add(box(0.34, 0.34, 0.36, limePlaster, rx, 0.265, rz));
  m.add(box(0.37, 0.026, 0.39, travertine, rx, 0.445, rz));
  m.add(box(0.36, 0.02, 0.38, travertine, rx, 0.275, rz));

  for (const wx of Array.of(rx - 0.082, rx + 0.082)) {
    m.add(pedimentWindow(0.064, 0.078, wx, 0.358, rightFrontZ + 0.004));
  }

  m.add(
    buildRenaissanceDoor({
      x: rx + 0.07,
      y: 0.18,
      z: rightFrontZ,
      w: 0.11,
      h: 0.165,
      frameColor: darkWood,
      leafColor: oakWood,
      ironColor: iron,
      surroundColor: travertine,
      withPediment: true,
    }),
  );

  // Витринное окно книжной лавки слева от двери
  m.add(
    box(0.11, 0.105, 0.02, travertine, rx - 0.075, 0.185, rightFrontZ + 0.002),
  );
  m.add(
    box(
      0.088,
      0.084,
      0.024,
      0xfef08a,
      rx - 0.075,
      0.185,
      rightFrontZ + 0.004,
      0xf59e0b,
    ),
  );

  m.add(
    buildCoppiRoof({
      w: 0.4,
      h: 0.17,
      d: 0.36,
      x: rx + 0.01,
      y: 0.458,
      z: rz,
      roofColor: coppiTile,
      ridgeColor: coppiDark,
      gableColor: limePlaster,
      consoleColor: darkWood,
      withGable: true,
      rotated: true,
      consolesZ: 0.195,
      consoleXs: Array.of(rx - 0.11, rx + 0.02, rx + 0.13),
    }),
  );

  m.add(
    buildDormerWindow({
      x: rx + 0.02,
      y: 0.515,
      z: rz + 0.115,
      w: 0.088,
      h: 0.075,
      d: 0.068,
      wallColor: stuccoGold,
      roofColor: coppiTile,
      trimColor: travertine,
    }),
  );

  // Кирпичная труба словолитни (отливки литер) на стыке корпусов (префаб buildEra2Chimney)
  m.add(
    buildEra2Chimney({
      x: 0.04,
      y: 0.72,
      z: -0.26,
      w: 0.1,
      h: 0.3,
      brickColor: darkBrick,
      trimColor: travertine,
    }),
  );

  // Цеховой знак гильдии печатников (латунный раскрытый фолиант, префаб buildGuildSign)
  m.add(
    buildGuildSign({
      x: lx - lw / 2 - 0.02,
      y: 0.48,
      z: frontZ + 0.01,
      dir: -1,
      ironColor: iron,
      emblemColor: brass,
      shape: "book",
    }),
  );

  // 4. Наборный реал с кассой литерного шрифта, слитками гарта (чугуна) и стопой чистой бумаги (слева спереди)
  const caseX = -0.32;
  const caseZ = 0.21;
  m.add(box(0.15, 0.14, 0.12, oakWood, caseX, 0.11, caseZ));
  const typeTray = box(0.16, 0.018, 0.14, warmTimber, caseX, 0.19, caseZ);
  typeTray.rotation.x = 0.28;
  m.add(typeTray);
  const leadFont = box(0.13, 0.01, 0.11, lightStone, caseX, 0.196, caseZ);
  leadFont.rotation.x = 0.28;
  m.add(leadFont);

  // Стопка чистой бумаги и чугунные чушки-литерный металл рядом с реалом
  m.add(box(0.085, 0.042, 0.1, paperCream, caseX - 0.03, 0.061, 0.34));
  for (let row = 0; row < 2; row++) {
    m.add(
      box(0.072, 0.016, 0.032, iron, caseX + 0.055, 0.048 + row * 0.018, 0.34),
    );
  }

  // 5. Деревянный винтовой печатный станок Гутенберга с талером, тимпаном и маца-подушками для краски (центр спереди)
  const prX = -0.04;
  const prZ = 0.24;

  m.add(box(0.18, 0.024, 0.15, darkWood, prX, 0.052, prZ));
  for (const sx of Array.of(prX - 0.07, prX + 0.07)) {
    m.add(box(0.024, 0.28, 0.028, oakWood, sx, 0.2, prZ));
  }
  m.add(box(0.18, 0.034, 0.04, darkWood, prX, 0.33, prZ));
  m.add(box(0.12, 0.02, 0.1, warmTimber, prX, 0.23, prZ));

  // Выдвижной талер с отпечатанным листом бумаги и откидной рамкой-тимпаном
  m.add(box(0.125, 0.024, 0.16, oakWood, prX, 0.15, prZ + 0.025));
  m.add(box(0.085, 0.012, 0.11, iron, prX, 0.166, prZ + 0.025));
  m.add(box(0.068, 0.008, 0.082, paperWhite, prX, 0.175, prZ + 0.025));

  const screwGroup = new THREE.Group();
  screwGroup.position.set(prX, 0.28, prZ);
  screwGroup.rotation.y = -Math.PI / 3;
  screwGroup.add(cyl(0.015, 0.015, 0.11, 10, iron, 0, 0, 0));
  screwGroup.add(box(0.085, 0.014, 0.014, oakWood, 0.032, 0.01, 0));
  screwGroup.add(cyl(0.012, 0.012, 0.034, 8, brass, 0.072, 0.01, 0));
  m.add(screwGroup);

  // 6. Переплётный стол с обжимным прессом и готовыми переплетёнными фолиантами (справа спереди)
  m.add(box(0.3, 0.08, 0.16, oakWood, 0.24, 0.078, 0.28));
  m.add(box(0.32, 0.018, 0.18, darkWood, 0.24, 0.125, 0.28));

  // Малый переплётный обжимной пресс на левом краю стола
  const bindX = 0.145;
  for (const dx of Array.of(bindX - 0.034, bindX + 0.034)) {
    m.add(box(0.012, 0.11, 0.014, darkWood, dx, 0.185, 0.28));
  }
  m.add(box(0.085, 0.016, 0.09, oakWood, bindX, 0.235, 0.28));
  m.add(box(0.068, 0.055, 0.082, bookCrimson, bindX, 0.162, 0.28));
  m.add(cyl(0.008, 0.008, 0.045, 8, iron, bindX, 0.258, 0.28));

  // Стопки готовых книг в кожаных переплётах с золотым обрезом
  for (const [bx, by, bw, bd, col] of Array.of(
    Array.of(0.255, 0.15, 0.082, 0.11, bookCrimson),
    Array.of(0.255, 0.18, 0.078, 0.105, bookCobalt),
    Array.of(0.255, 0.208, 0.072, 0.095, bookEmerald),
    Array.of(0.345, 0.15, 0.068, 0.095, bookCobalt),
    Array.of(0.345, 0.178, 0.064, 0.09, paperWhite),
  )) {
    m.add(box(bw, 0.024, bd, col, bx, by, 0.28));
    m.add(box(bw - 0.01, 0.016, bd - 0.01, paperCream, bx, by, 0.282));
  }

  return m;
}
