import * as THREE from "three";
import {
  box,
  cyl,
  pitchedRoof,
  romanArch,
  solidArchGlow,
  tiledRoof,
} from "../meshPrimitives.js";

/** Двускатная тёсовая крыша с горизонтальными рядами досок параллельно земле (без z-fighting) */
function buildBakeryClapboardRoof(
  spanX,
  height,
  lengthZ,
  roofColor,
  boardTrimColor,
  ridgeColor,
  x,
  y,
  z,
) {
  const roof = new THREE.Group();
  roof.position.set(x, y, z);

  roof.add(pitchedRoof(spanX, height, lengthZ, roofColor, 0, 0, 0));
  roof.add(box(0.02, 0.018, lengthZ + 0.016, ridgeColor, 0, height + 0.005, 0));

  const halfSpan = spanX / 2;
  const slopeLen = Math.hypot(halfSpan, height);
  const slopeAngle = Math.atan2(height, halfSpan);
  const nx = height / slopeLen;
  const ny = halfSpan / slopeLen;
  const normalOffset = 0.008;

  const rows = 4;
  for (let i = 1; i <= rows; i++) {
    const t = i / (rows + 1);
    const baseRx = halfSpan * t;
    const baseRy = height * (1 - t);

    for (const side of [-1, 1]) {
      const board = box(
        0.011,
        0.011,
        lengthZ + 0.008,
        boardTrimColor,
        side * (baseRx + nx * normalOffset),
        baseRy + ny * normalOffset,
        0,
      );
      board.rotation.z = -side * slopeAngle;
      roof.add(board);
    }
  }

  return roof;
}

function buildMedievalBakery() {
  const m = new THREE.Group();
  const darkOak = 0x451a03;
  const weatheredOak = 0x78350f;
  const warmTimber = 0x92400e;
  const brightWood = 0xd97706;
  const clayWall = 0xe7d5b8;
  const roofShingle = 0x7c2d12;
  const roofDark = 0x451a03;
  const brickColor = 0x991b1b;
  const darkBrick = 0x7f1d1d;
  const stoneWall = 0x64748b;
  const stoneDark = 0x475569;
  const stoneLight = 0x94a3b8;
  const earthYard = 0x713f12;
  const fireOrange = 0xf97316;
  const fireGold = 0xfef08a;
  const iron = 0x1e293b;
  const breadGold = 0xd97706;
  const breadCrust = 0xf59e0b;

  // 1. Земляной двор пекарни с каменной отмосткой (верх y = 0.035)
  m.add(box(0.9, 0.03, 0.9, earthYard, 0, 0.015, 0));
  m.add(box(0.82, 0.01, 0.82, 0x78716c, 0, 0.035, 0));

  // 2. Одноэтажный корпус пекарни (слева-сзади)
  const bx = -0.15;
  const bz = -0.11;
  const bw = 0.48;
  const bd = 0.5;
  const frontZ = bz + bd / 2;

  // Каменный цоколь с контрфорсами (y = 0.04..0.14)
  m.add(box(bw + 0.02, 0.1, bd + 0.02, stoneWall, bx, 0.09, bz));
  for (const dx of [bx - bw / 2, bx + bw / 2]) {
    for (const dz of [bz - bd / 2, bz + bd / 2]) {
      m.add(box(0.044, 0.105, 0.05, stoneDark, dx, 0.092, dz));
    }
  }
  m.add(box(bw + 0.038, 0.02, bd + 0.038, stoneLight, bx, 0.15, bz));

  // Глинобитно-деревянные стены первого этажа (y = 0.16..0.41)
  m.add(box(bw, 0.25, bd, clayWall, bx, 0.285, bz));
  for (const dx of [bx - bw / 2 + 0.008, bx + bw / 2 - 0.008]) {
    for (const dz of [bz - bd / 2 + 0.008, bz + bd / 2 - 0.008]) {
      m.add(box(0.03, 0.252, 0.03, darkOak, dx, 0.286, dz));
    }
  }
  m.add(box(bw + 0.024, 0.022, bd + 0.024, darkOak, bx, 0.418, bz));

  // 3. Крутая тёсовая крыша с горизонтальными рядами досок и слуховым окошком (y = 0.43)
  m.add(
    buildBakeryClapboardRoof(
      bw + 0.1,
      0.29,
      bd + 0.08,
      roofShingle,
      roofDark,
      darkOak,
      bx,
      0.43,
      bz,
    ),
  );

  // Ветровые доски (причелины) на переднем фронтоне
  for (const [sx, rot] of [
    [-0.15, 0.78],
    [0.15, -0.78],
  ]) {
    const barge = box(
      0.4,
      0.022,
      0.024,
      darkOak,
      bx + sx,
      0.578,
      frontZ + 0.042,
    );
    barge.rotation.z = rot;
    m.add(barge);
  }

  // Чердачное окошко на фронтоне
  m.add(box(0.072, 0.072, 0.016, darkOak, bx, 0.535, frontZ + 0.042));
  m.add(box(0.05, 0.05, 0.014, warmTimber, bx, 0.535, frontZ + 0.047));

  // Дубовая дверь пекарни на кованых петлях и маленькое окошко со ставнями
  const doorX = bx - 0.1;
  m.add(box(0.115, 0.21, 0.016, darkOak, doorX, 0.255, frontZ + 0.02));
  m.add(box(0.095, 0.195, 0.014, brightWood, doorX, 0.255, frontZ + 0.025));
  for (const hy of [0.2, 0.31]) {
    m.add(box(0.086, 0.012, 0.014, iron, doorX, hy, frontZ + 0.03));
  }
  m.add(box(0.15, 0.036, 0.08, stoneLight, doorX, 0.053, frontZ + 0.045));

  const winX = bx + 0.11;
  m.add(box(0.088, 0.084, 0.016, darkOak, winX, 0.285, frontZ + 0.008));
  m.add(
    box(0.066, 0.062, 0.014, 0xfef08a, winX, 0.285, frontZ + 0.013, 0xf59e0b),
  );
  m.add(
    box(0.018, 0.074, 0.012, warmTimber, winX - 0.052, 0.285, frontZ + 0.013),
  );
  m.add(
    box(0.018, 0.074, 0.012, warmTimber, winX + 0.052, 0.285, frontZ + 0.013),
  );

  // 4. Сводчатая хлебопекарная печь с полуциркульным арочным устьем (romanArch + solidArchGlow)
  const ox = 0.26;
  const oz = -0.08;
  const ovenFrontZ = oz + 0.16;

  m.add(box(0.28, 0.08, 0.34, stoneWall, ox, 0.075, oz));
  m.add(box(0.26, 0.21, 0.32, brickColor, ox, 0.22, oz));
  const ovenVault = cyl(0.13, 0.13, 0.324, 14, darkBrick, ox, 0.325, oz);
  ovenVault.rotation.x = Math.PI / 2;
  m.add(ovenVault);

  // Каменная столешница-шесток перед устьем печи (верх на y = 0.16)
  m.add(box(0.27, 0.03, 0.105, stoneLight, ox, 0.145, oz + 0.18));

  // Арочное устье топки с полуциркульной аркой и единым бесшовным пламенем
  for (const px of [ox - 0.058, ox + 0.058]) {
    m.add(box(0.02, 0.062, 0.028, darkBrick, px, 0.191, ovenFrontZ + 0.012));
  }
  m.add(
    romanArch(
      0.048,
      0.02,
      0.028,
      brickColor,
      ox,
      0.222,
      ovenFrontZ + 0.012,
      stoneLight,
    ),
  );
  m.add(
    solidArchGlow(
      0.047,
      0.062,
      0.022,
      fireOrange,
      fireGold,
      ox,
      0.16,
      ovenFrontZ + 0.01,
      0.55,
    ),
  );

  // Деревянная хлебная лопата (сажалка), прислонённая к печи
  const peelHandle = box(0.013, 0.25, 0.013, weatheredOak, 0.135, 0.195, 0.12);
  peelHandle.rotation.z = -0.16;
  m.add(peelHandle);
  m.add(box(0.052, 0.06, 0.011, warmTimber, 0.115, 0.09, 0.12));

  // Каменно-кирпичная дымовая труба печи с устьем дымохода
  m.add(box(0.16, 0.24, 0.16, darkBrick, ox, 0.51, oz - 0.06));
  m.add(box(0.125, 0.21, 0.125, brickColor, ox, 0.735, oz - 0.06));
  m.add(box(0.16, 0.03, 0.16, stoneLight, ox, 0.85, oz - 0.06));
  m.add(box(0.09, 0.01, 0.09, 0x0f172a, ox, 0.868, oz - 0.06));

  // 5. Деревянный прилавок под односкатным козырьком со свежим хлебом (спереди)
  for (const dx of [-0.27, 0.01]) {
    m.add(box(0.022, 0.27, 0.022, darkOak, dx, 0.17, 0.22));
  }
  const awning = box(0.35, 0.02, 0.19, roofShingle, -0.13, 0.33, 0.26);
  awning.rotation.x = 0.22;
  m.add(awning);

  m.add(box(0.31, 0.105, 0.15, weatheredOak, -0.13, 0.088, 0.29));
  m.add(box(0.33, 0.016, 0.17, darkOak, -0.13, 0.148, 0.29));

  // Круглые караваи и плетёная корзина с буханками на прилавке
  for (const bxPos of [-0.215, -0.135]) {
    m.add(cyl(0.032, 0.036, 0.026, 10, breadGold, bxPos, 0.169, 0.27));
    m.add(cyl(0.024, 0.03, 0.016, 10, breadCrust, bxPos, 0.188, 0.27));
  }
  m.add(cyl(0.042, 0.032, 0.042, 8, warmTimber, -0.03, 0.177, 0.29));
  m.add(cyl(0.034, 0.034, 0.018, 8, breadCrust, -0.03, 0.203, 0.29));
  m.add(box(0.17, 0.024, 0.038, breadCrust, -0.17, 0.168, 0.335));

  // 6. Мешки с мукой, кадка с водой и поленница дров для топки печи
  for (const [sx, sz, h, col] of [
    [-0.35, 0.24, 0.11, 0xffffff],
    [-0.34, 0.35, 0.1, clayWall],
  ]) {
    m.add(cyl(0.042, 0.05, h, 8, col, sx, 0.035 + h * 0.5, sz));
    m.add(cyl(0.045, 0.045, 0.011, 8, weatheredOak, sx, 0.035 + h * 0.72, sz));
  }

  m.add(cyl(0.038, 0.036, 0.105, 10, weatheredOak, 0.09, 0.088, 0.33));
  m.add(cyl(0.041, 0.041, 0.011, 10, iron, 0.09, 0.065, 0.33));
  m.add(cyl(0.041, 0.041, 0.011, 10, iron, 0.09, 0.112, 0.33));

  // Поленница колотых дров справа спереди
  m.add(box(0.21, 0.016, 0.15, darkOak, 0.26, 0.043, 0.3));
  for (let row = 0; row < 2; row++) {
    for (let col = 0; col < 3; col++) {
      const log = cyl(
        0.02,
        0.02,
        0.14,
        6,
        warmTimber,
        0.2 + col * 0.056,
        0.072 + row * 0.04,
        0.3,
      );
      log.rotation.x = Math.PI / 2;
      m.add(log);
    }
  }

  return m;
}

function buildIndustrialBakery() {
  const m = new THREE.Group();
  const darkWood = 0x451a03;
  const oakWood = 0x78350f;
  const warmTimber = 0x92400e;
  const freshCut = 0xfde68a;
  const limePlaster = 0xfef3c7;
  const linenCloth = 0xf8fafc;
  const coppiTile = 0xb91c1c;
  const coppiDark = 0x991b1b;
  const brickColor = 0x991b1b;
  const darkBrick = 0x7f1d1d;
  const rustStone = 0x64748b;
  const lightStone = 0x94a3b8;
  const travertine = 0xcbd5e1;
  const iron = 0x1e293b;
  const brass = 0xd97706;
  const breadGold = 0xd97706;
  const breadCrust = 0xf59e0b;

  m.add(box(0.9, 0.03, 0.9, rustStone, 0, 0.015, 0));
  m.add(box(0.84, 0.01, 0.84, lightStone, 0, 0.035, 0));

  const bx = -0.08;
  const bz = -0.1;

  m.add(box(0.64, 0.055, 0.48, rustStone, bx, 0.068, bz));
  m.add(box(0.6, 0.27, 0.44, lightStone, bx, 0.23, bz));

  for (let row = 0; row < 4; row++) {
    const ry = 0.13 + row * 0.062;
    const isLongX = row % 2 === 0;
    const qw = isLongX ? 0.068 : 0.046;
    const qd = isLongX ? 0.046 : 0.068;
    const ox = 0.304 - qw / 2;
    const oz = 0.224 - qd / 2;

    for (const sx of [-1, 1]) {
      for (const sz of [-1, 1]) {
        m.add(box(qw, 0.048, qd, travertine, bx + sx * ox, ry, bz + sz * oz));
      }
    }
  }

  const archX = bx + 0.01;
  const frontZ = bz + 0.22;

  m.add(
    box(0.032, 0.12, 0.034, travertine, archX - 0.145, 0.155, frontZ + 0.01),
  );
  m.add(
    box(0.032, 0.12, 0.034, travertine, archX + 0.145, 0.155, frontZ + 0.01),
  );

  m.add(
    romanArch(
      0.129,
      0.032,
      0.034,
      lightStone,
      archX,
      0.215,
      frontZ + 0.01,
      travertine,
    ),
  );

  const tympanumGeo = new THREE.CylinderGeometry(
    0.127,
    0.127,
    0.014,
    18,
    1,
    false,
    0,
    Math.PI,
  );
  tympanumGeo.rotateZ(Math.PI / 2);
  tympanumGeo.rotateY(Math.PI / 2);
  const tympanum = new THREE.Mesh(
    tympanumGeo,
    new THREE.MeshStandardMaterial({ color: darkWood, roughness: 0.88 }),
  );
  tympanum.position.set(archX, 0.215, frontZ + 0.002);
  m.add(tympanum);
  m.add(box(0.258, 0.12, 0.016, 0x1e293b, archX, 0.155, frontZ + 0.002));
  const doorX = archX - 0.082;
  m.add(box(0.088, 0.165, 0.022, oakWood, doorX, 0.178, frontZ + 0.015));
  for (const hy of [0.135, 0.22]) {
    m.add(box(0.076, 0.011, 0.026, iron, doorX, hy, frontZ + 0.017));
  }
  m.add(
    box(0.02, 0.185, 0.034, travertine, archX - 0.028, 0.188, frontZ + 0.012),
  );
  const winX = archX + 0.056;
  const winW = 0.148;
  m.add(box(winW, 0.02, 0.055, warmTimber, winX, 0.162, frontZ + 0.012));
  m.add(box(winW + 0.008, 0.016, 0.088, oakWood, winX, 0.156, frontZ + 0.064));
  for (const ux of [winX - 0.052, winX + 0.052]) {
    const brace = box(0.013, 0.076, 0.013, darkWood, ux, 0.122, frontZ + 0.044);
    brace.rotation.x = 0.62;
    m.add(brace);
  }
  const flapTop = box(
    winW + 0.008,
    0.015,
    0.092,
    warmTimber,
    winX,
    0.258,
    frontZ + 0.054,
  );
  flapTop.rotation.x = 0.62;
  m.add(flapTop);
  for (const tx of [winX - 0.056, winX + 0.056]) {
    const tieRod = box(0.007, 0.082, 0.007, iron, tx, 0.292, frontZ + 0.056);
    tieRod.rotation.x = -0.68;
    m.add(tieRod);
  }
  m.add(box(0.63, 0.028, 0.47, travertine, bx, 0.378, bz));
  m.add(box(0.58, 0.195, 0.42, limePlaster, bx, 0.49, bz));
  m.add(box(0.61, 0.022, 0.45, travertine, bx, 0.598, bz));
  for (const wx of [bx - 0.13, bx + 0.14]) {
    m.add(box(0.088, 0.096, 0.022, travertine, wx, 0.49, bz + 0.212));
    m.add(box(0.066, 0.074, 0.026, 0xfef08a, wx, 0.49, bz + 0.215, 0xf59e0b));
    m.add(box(0.102, 0.013, 0.03, rustStone, wx, 0.438, bz + 0.214));
  }
  m.add(pitchedRoof(0.584, 0.2, 0.424, limePlaster, bx, 0.609, bz));
  m.add(tiledRoof(0.7, 0.24, 0.54, coppiTile, coppiDark, bx, 0.609, bz));
  for (const cx of [bx - 0.25, bx - 0.125, bx, bx + 0.125, bx + 0.25]) {
    m.add(box(0.02, 0.028, 0.06, darkWood, cx, 0.582, bz + 0.232));
  }
  const chX = 0.25;
  const chZ = -0.24;
  m.add(box(0.24, 0.42, 0.24, brickColor, chX, 0.25, chZ));
  m.add(box(0.2, 0.46, 0.2, darkBrick, chX, 0.68, chZ));
  m.add(box(0.25, 0.03, 0.25, travertine, chX, 0.91, chZ));
  m.add(box(0.23, 0.065, 0.23, brickColor, chX, 0.955, chZ));
  m.add(box(0.26, 0.026, 0.26, travertine, chX, 0.998, chZ));
  m.add(box(0.15, 0.01, 0.15, 0x0f172a, chX, 1.012, chZ));
  m.add(box(0.12, 0.016, 0.016, iron, bx - 0.31, 0.46, bz + 0.24));
  m.add(box(0.016, 0.055, 0.016, iron, bx - 0.27, 0.435, bz + 0.24));
  const guildSign = cyl(
    0.042,
    0.042,
    0.016,
    12,
    brass,
    bx - 0.34,
    0.405,
    bz + 0.27,
  );
  guildSign.rotation.z = Math.PI / 2;
  m.add(guildSign);
  m.add(
    box(0.095, 0.008, 0.07, linenCloth, winX - 0.024, 0.172, frontZ + 0.064),
  );
  for (const lx of [winX - 0.042, winX - 0.006]) {
    m.add(cyl(0.017, 0.02, 0.016, 10, breadGold, lx, 0.183, frontZ + 0.062));
    m.add(box(0.02, 0.005, 0.004, breadCrust, lx, 0.192, frontZ + 0.062));
  }
  m.add(
    cyl(0.028, 0.022, 0.03, 8, warmTimber, winX + 0.046, 0.183, frontZ + 0.068),
  );
  m.add(
    cyl(0.023, 0.023, 0.013, 8, breadCrust, winX + 0.046, 0.2, frontZ + 0.068),
  );
  const palaShaft = box(
    0.012,
    0.27,
    0.012,
    oakWood,
    doorX - 0.072,
    0.19,
    frontZ + 0.032,
  );
  palaShaft.rotation.z = 0.14;
  m.add(palaShaft);
  m.add(box(0.05, 0.058, 0.01, darkWood, doorX - 0.089, 0.075, frontZ + 0.032));
  const poker = box(
    0.009,
    0.23,
    0.009,
    iron,
    doorX - 0.112,
    0.165,
    frontZ + 0.032,
  );
  poker.rotation.z = 0.12;
  m.add(poker);
  for (const [sx, sz, h, col] of [
    [-0.34, 0.18, 0.11, limePlaster],
    [-0.33, 0.29, 0.1, linenCloth],
  ]) {
    m.add(cyl(0.044, 0.052, h, 8, col, sx, 0.04 + h * 0.5, sz));
    m.add(cyl(0.047, 0.047, 0.011, 8, oakWood, sx, 0.04 + h * 0.72, sz));
  }
  m.add(box(0.18, 0.016, 0.2, darkWood, 0.31, 0.05, 0.02));
  for (const dz of [-0.08, 0.12]) {
    m.add(box(0.02, 0.16, 0.02, darkWood, 0.39, 0.12, dz));
  }
  for (let row = 0; row < 3; row++) {
    for (let col = 0; col < 3; col++) {
      const lx = 0.26 + col * 0.05 + (row % 2) * 0.012;
      const ly = 0.08 + row * 0.042;
      const log = cyl(0.022, 0.022, 0.17, 8, warmTimber, lx, ly, 0.02);
      log.rotation.x = Math.PI / 2;
      m.add(log);
      const cut = cyl(0.017, 0.017, 0.174, 8, freshCut, lx, ly, 0.02);
      cut.rotation.x = Math.PI / 2;
      m.add(cut);
    }
  }
  const woodShelter = box(0.21, 0.018, 0.24, coppiDark, 0.31, 0.22, 0.02);
  woodShelter.rotation.z = -0.22;
  m.add(woodShelter);
  m.add(cyl(0.042, 0.044, 0.045, 10, darkWood, 0.135, 0.062, 0.23));
  m.add(cyl(0.043, 0.042, 0.075, 10, oakWood, 0.135, 0.122, 0.23));
  m.add(cyl(0.045, 0.045, 0.011, 10, iron, 0.135, 0.09, 0.23));
  m.add(cyl(0.045, 0.045, 0.011, 10, iron, 0.135, 0.145, 0.23));
  m.add(cyl(0.036, 0.036, 0.008, 10, 0x0ea5e9, 0.135, 0.162, 0.23));
  m.add(cyl(0.02, 0.026, 0.055, 8, coppiTile, 0.075, 0.068, 0.26));
  const mixX = 0.32;
  const mixZ = 0.3;
  m.add(cyl(0.075, 0.07, 0.1, 12, oakWood, mixX, 0.09, mixZ));
  m.add(cyl(0.078, 0.078, 0.012, 12, iron, mixX, 0.065, mixZ));
  m.add(cyl(0.066, 0.066, 0.01, 12, limePlaster, mixX, 0.142, mixZ));
  const indRotor = new THREE.Group();
  indRotor.position.set(mixX, 0.17, mixZ);
  indRotor.add(cyl(0.013, 0.015, 0.125, 8, darkWood, 0, -0.005, 0));
  indRotor.add(box(0.165, 0.015, 0.015, oakWood, 0.024, 0.05, 0));
  indRotor.add(box(0.013, 0.105, 0.013, warmTimber, 0.098, 0.002, 0));
  m.add(indRotor);
  return { group: m, rotor: indRotor };
}
function buildModernBakery() {
  const m = new THREE.Group();
  const asphalt = 0x64748b;
  const concrete = 0xcbd5e1;
  const wallWhite = 0xf8fafc;
  const accentOrange = 0xea580c;
  const steel = 0x334155;
  const breadGold = 0xd97706;
  const breadCrust = 0xf59e0b;
  m.add(box(0.88, 0.03, 0.88, asphalt, 0, 0.015, 0));
  m.add(box(0.62, 0.46, 0.5, wallWhite, -0.1, 0.25, -0.1));
  m.add(box(0.64, 0.045, 0.52, accentOrange, -0.1, 0.46, -0.1));
  m.add(box(0.66, 0.03, 0.54, steel, -0.1, 0.495, -0.1));
  for (const dx of [-0.25, 0.05]) {
    m.add(box(0.18, 0.14, 0.025, 0xfef08a, dx, 0.35, 0.155, 0xf59e0b));
  }
  m.add(box(0.28, 0.07, 0.2, concrete, -0.1, 0.545, -0.12));
  for (const [sx, sz] of [
    [0.31, -0.22],
    [0.31, -0.02],
  ]) {
    m.add(cyl(0.075, 0.075, 0.56, 14, concrete, sx, 0.3, sz));
    m.add(cyl(0.08, 0.08, 0.025, 14, accentOrange, sx, 0.58, sz));
  }
  m.add(box(0.56, 0.07, 0.2, concrete, -0.1, 0.065, 0.27));
  m.add(box(0.58, 0.024, 0.2, accentOrange, -0.1, 0.32, 0.27));
  for (const [lx, ly] of [
    [-0.24, 0.125],
    [-0.08, 0.125],
    [-0.16, 0.185],
    [0.12, 0.125],
  ]) {
    m.add(box(0.13, 0.042, 0.11, 0x0284c7, lx, ly, 0.29));
    m.add(box(0.1, 0.022, 0.08, breadGold, lx, ly + 0.032, 0.29));
    m.add(box(0.08, 0.014, 0.06, breadCrust, lx, ly + 0.048, 0.29));
  }
  return m;
}
export function buildBakery(g) {
  const medieval = buildMedievalBakery();
  const ind = buildIndustrialBakery();
  const modern = buildModernBakery();
  ind.group.visible = false;
  modern.visible = false;
  g.add(medieval, ind.group, modern);
  g.userData.rotor = ind.rotor;
  g.userData.rotorAxis = "y";
  g.userData.eraModels = {
    medieval,
    industrial: ind.group,
    modern,
  };
  g.userData.eraChimneys = {
    medieval: [{ x: 0.26, y: 0.89, z: -0.14, color: "light" }],
    industrial: [{ x: 0.25, y: 1.03, z: -0.24, color: "light" }],
    modern: Array.of(),
  };
  g.userData.eraSparks = {
    medieval: [{ x: 0.26, y: 0.21, z: 0.11, scale: 0.22 }],
    industrial: Array.of(),
    modern: Array.of(),
  };
  g.userData.chimneys = g.userData.eraChimneys.medieval;
  g.userData.sparks = g.userData.eraSparks.medieval;
  return 0.96;
}
