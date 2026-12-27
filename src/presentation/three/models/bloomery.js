import * as THREE from "three";
import {
  box,
  cyl,
  pitchedRoof,
  romanArch,
  solidArchGlow,
} from "../meshPrimitives.js";

/** Двускатная тёсовая крыша навеса с горизонтальными рядами досок */
function buildBloomeryShedRoof(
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
  roof.add(
    box(0.018, 0.015, lengthZ + 0.012, ridgeColor, 0, height + 0.004, 0),
  );

  const halfSpan = spanX / 2;
  const slopeLen = Math.hypot(halfSpan, height);
  const slopeAngle = Math.atan2(height, halfSpan);
  const nx = height / slopeLen;
  const ny = halfSpan / slopeLen;
  const normalOffset = 0.007;

  const rows = 3;
  for (let i = 1; i <= rows; i++) {
    const t = i / (rows + 1);
    const baseRx = halfSpan * t;
    const baseRy = height * (1 - t);

    for (const side of [-1, 1]) {
      const board = box(
        0.01,
        0.01,
        lengthZ + 0.006,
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

export function buildBloomery(g) {
  const darkWood = 0x451a03;
  const oakWood = 0x78350f;
  const warmTimber = 0x92400e;
  const roofShingle = 0x7c2d12;
  const clayBody = 0xb45309;
  const bakedClay = 0x9a3412;
  const stone = 0x64748b;
  const darkStone = 0x475569;
  const lightStone = 0x94a3b8;
  const leatherDark = 0x451a03;
  const leatherTan = 0x92400e;
  const fireOrange = 0xf97316;
  const fireGold = 0xfef08a;
  const iron = 0x1e293b;
  const oreRust = 0x7c2d12;
  const coalDark = 0x1e293b;

  // 1. Земляно-шлаковая площадка плавильного двора (верх на y = 0.03)
  g.add(box(0.88, 0.03, 0.88, 0x57534e, 0, 0.015, 0));
  g.add(box(0.82, 0.008, 0.82, 0x78716c, 0, 0.034, 0));

  // 2. Глинобитная шахтная сыродутная печь (домница) на каменном основании
  const fx = -0.06;
  const fz = -0.14;

  g.add(box(0.4, 0.065, 0.4, stone, fx, 0.068, fz));
  g.add(box(0.43, 0.018, 0.43, lightStone, fx, 0.106, fz));

  // Коническая глинобитная шахта печи с утолщёнными глиняными поясами
  g.add(cyl(0.115, 0.175, 0.48, 14, clayBody, fx, 0.355, fz));
  g.add(cyl(0.148, 0.162, 0.035, 14, bakedClay, fx, 0.24, fz));
  g.add(cyl(0.126, 0.138, 0.032, 14, bakedClay, fx, 0.42, fz));

  // Верхний колошник загрузки руды и угля с чёрным устьем
  g.add(cyl(0.132, 0.122, 0.055, 14, bakedClay, fx, 0.615, fz));
  g.add(cyl(0.088, 0.088, 0.01, 14, 0x0f172a, fx, 0.645, fz));

  // Арочное устье груди печи вынесено вперёд (mouthZ = fz + 0.176), чтобы стенка цилиндра не протыкала пламя
  const mouthZ = fz + 0.176;
  for (const px of [fx - 0.048, fx + 0.048]) {
    g.add(box(0.02, 0.058, 0.042, darkStone, px, 0.144, mouthZ));
  }
  g.add(
    romanArch(0.038, 0.02, 0.042, bakedClay, fx, 0.173, mouthZ, lightStone),
  );
  g.add(
    solidArchGlow(
      0.037,
      0.058,
      0.034,
      fireOrange,
      fireGold,
      fx,
      0.115,
      mouthZ + 0.002,
      0.55,
    ),
  );

  // Каменный жёлоб и застывшая лепёшка шлака перед грудью печи
  g.add(box(0.11, 0.016, 0.11, darkStone, fx, 0.044, mouthZ + 0.075));
  g.add(cyl(0.044, 0.054, 0.02, 10, 0x334155, fx, 0.056, mouthZ + 0.085));

  // 3. Клиновидные ручные дутьевые меха (вертикальное сжатие гармошки вверх-вниз)
  const bx = -0.33;
  const bz = fz;

  // Деревянная станина мехов и глиняное дутьевое сопло (фурма опущена на y = 0.128, верх на 0.148)
  g.add(box(0.18, 0.055, 0.14, oakWood, bx, 0.062, bz));
  const tuyere = cyl(0.014, 0.02, 0.14, 8, bakedClay, fx - 0.17, 0.128, bz);
  tuyere.rotation.z = Math.PI / 2;
  g.add(tuyere);

  // Нижняя неподвижная доска и кожаная гармошка мехов (верх гармошки на y = 0.144)
  g.add(box(0.17, 0.016, 0.13, darkWood, bx, 0.098, bz));
  g.add(box(0.15, 0.042, 0.115, leatherTan, bx, 0.123, bz));

  // Живая анимация: верхняя крышка мехов ходит от y = 0.156 до y = 0.176 (не цепляет ни гармошку, ни фурму)
  const rotor = new THREE.Group();
  rotor.position.set(bx, 0.166, bz);
  rotor.add(box(0.17, 0.016, 0.13, leatherDark, 0, 0, 0));
  rotor.add(box(0.08, 0.012, 0.014, warmTimber, -0.105, 0.006, 0));
  g.add(rotor);
  g.userData.rotor = rotor;
  g.userData.rotorAxis = "y";
  g.userData.rotorMode = "reciprocating";
  g.userData.rotorAmp = 0.01;

  // 4. Деревянный стул-колода для обжима раскалённой губчатой крицы и молот (по центру спереди)
  const cx = -0.04;
  const cz = 0.28;
  g.add(cyl(0.078, 0.088, 0.13, 10, oakWood, cx, 0.1, cz));
  g.add(cyl(0.082, 0.082, 0.012, 10, darkWood, cx, 0.155, cz));

  // Раскалённая крица на колоде и железный молот рядом
  g.add(box(0.075, 0.042, 0.068, fireOrange, cx - 0.01, 0.186, cz, fireGold));
  g.add(box(0.05, 0.025, 0.048, 0xfef08a, cx - 0.01, 0.21, cz, fireOrange));
  g.add(box(0.085, 0.011, 0.011, darkWood, cx + 0.03, 0.172, cz + 0.045));
  g.add(box(0.024, 0.022, 0.036, iron, cx + 0.062, 0.176, cz + 0.045));

  // Кадка с водой для закалки и охлаждения крицы
  g.add(cyl(0.046, 0.042, 0.105, 10, oakWood, 0.13, 0.088, 0.29));
  g.add(cyl(0.048, 0.048, 0.011, 10, iron, 0.13, 0.115, 0.29));
  g.add(cyl(0.039, 0.039, 0.008, 10, 0x0369a1, 0.13, 0.142, 0.29));

  // 5. Навес с тёсовой крышей для запаса железной руды и древесного угля (справа)
  const sx = 0.3;
  const sz = -0.04;
  for (const dx of [sx - 0.11, sx + 0.11]) {
    for (const dz of [sz - 0.24, sz + 0.24]) {
      g.add(box(0.024, 0.29, 0.024, darkWood, dx, 0.18, dz));
    }
  }
  g.add(
    buildBloomeryShedRoof(
      0.28,
      0.1,
      0.54,
      roofShingle,
      darkWood,
      darkWood,
      sx,
      0.325,
      sz,
    ),
  );

  // Закром с бурой железной рудой и мешки древесного угля под навесом
  g.add(box(0.18, 0.065, 0.2, oakWood, sx, 0.068, sz - 0.12));
  g.add(box(0.14, 0.048, 0.16, oreRust, sx, 0.112, sz - 0.12));
  g.add(box(0.09, 0.035, 0.1, 0x9a3412, sx, 0.145, sz - 0.12));

  g.add(box(0.18, 0.065, 0.2, darkWood, sx, 0.068, sz + 0.12));
  g.add(box(0.14, 0.048, 0.16, coalDark, sx, 0.112, sz + 0.12));

  // Куча обожжённой руды слева спереди
  g.add(box(0.18, 0.045, 0.16, oreRust, -0.28, 0.058, 0.26));
  g.add(box(0.11, 0.035, 0.1, 0x9a3412, -0.28, 0.092, 0.26));

  g.userData.chimneys = [{ x: fx, y: 0.67, z: fz, color: "dark" }];
  // Искры только от раскалённой крицы на колоде рядом с молотком
  g.userData.sparks = [
    { x: cx - 0.01, y: 0.22, z: cz, spread: 0.03, height: 0.18 },
  ];

  return 0.78;
}
