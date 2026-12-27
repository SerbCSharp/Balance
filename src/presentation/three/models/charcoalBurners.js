import * as THREE from "three";
import { box, cyl, cone, pitchedRoof } from "../meshPrimitives.js";

/** Двускатная тёсовая крыша дровяного навеса с горизонтальными рядами досок */
function buildCharcoalShedRoof(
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

/** Приставная лесенка с ортонормированным базисом — обе тетивы и все ступени строго над склоном */
function buildMoundLadder(
  x0,
  y0,
  z0,
  x1,
  y1,
  z1,
  outAngle,
  railColor,
  rungColor,
) {
  const group = new THREE.Group();
  const dx = x1 - x0;
  const dy = y1 - y0;
  const dz = z1 - z0;
  const len = Math.hypot(dx, dy, dz);

  group.position.set((x0 + x1) / 2, (y0 + y1) / 2, (z0 + z1) / 2);

  const yAxis = new THREE.Vector3(dx, dy, dz).normalize();
  const radialOut = new THREE.Vector3(
    Math.cos(outAngle),
    0,
    Math.sin(outAngle),
  );
  const xAxis = new THREE.Vector3().crossVectors(yAxis, radialOut).normalize();
  const zAxis = new THREE.Vector3().crossVectors(xAxis, yAxis).normalize();

  const basis = new THREE.Matrix4().makeBasis(xAxis, yAxis, zAxis);
  group.quaternion.setFromRotationMatrix(basis);

  for (const lx of [-0.026, 0.026]) {
    group.add(box(0.011, len, 0.013, railColor, lx, 0, 0));
  }
  const rungs = 5;
  for (let i = 1; i <= rungs; i++) {
    const t = i / (rungs + 1) - 0.5;
    group.add(box(0.052, 0.01, 0.01, rungColor, 0, t * len, 0));
  }
  return group;
}

export function buildCharcoalBurners(g) {
  const darkWood = 0x451a03;
  const oakWood = 0x78350f;
  const logBark = 0x92400e;
  const warmTimber = 0xb45309;
  const logCut = 0xfde68a;
  const roofShingle = 0x7c2d12;
  const ashGround = 0x64748b;
  const moundEarth = 0x57534e;
  const darkEarth = 0x44403c;
  const turfMoss = 0x4d7c0f;
  const coalAnthracite = 0x334155;
  const coalDark = 0x1e293b;
  const iron = 0x1e293b;

  // 1. Зольно-гравийная площадка углежогного тока (верх на y = 0.03)
  g.add(box(0.88, 0.03, 0.88, ashGround, 0, 0.015, 0));
  g.add(cyl(0.34, 0.36, 0.01, 20, darkEarth, -0.09, 0.035, -0.09));

  // 2. Углежогная куча — «майлер» (Meiler) с продухами, дёрном и лесенкой углежога
  const mx = -0.09;
  const mz = -0.09;

  g.add(cyl(0.32, 0.34, 0.03, 18, 0x94a3b8, mx, 0.05, mz));
  g.add(cyl(0.24, 0.27, 0.14, 16, logBark, mx, 0.13, mz));

  // Тлеющие нижние продухи (отдушины тяги) по периметру кучи
  for (const [ox, oz, w, d] of [
    [0, 0.255, 0.052, 0.032],
    [0.255, 0, 0.032, 0.052],
    [-0.255, 0, 0.032, 0.052],
  ]) {
    g.add(box(w, 0.036, d, 0xf97316, mx + ox, 0.092, mz + oz, 0xef4444));
  }

  // Купол земляной и дерновой шубы майлера
  g.add(cone(0.285, 0.44, 16, moundEarth, mx, 0.38, mz));
  g.add(cyl(0.192, 0.252, 0.11, 16, turfMoss, mx, 0.255, mz));
  g.add(cyl(0.118, 0.168, 0.085, 16, darkEarth, mx, 0.405, mz));

  // Деревянные распорки-колья, удерживающие земляную шубу кучи (пропускаем сектор лесенки)
  for (let i = 0; i < 6; i++) {
    if (i === 1) continue;
    const a = (i * Math.PI) / 3 + 0.3;
    const prop = box(
      0.018,
      0.175,
      0.018,
      darkWood,
      mx + Math.cos(a) * 0.28,
      0.128,
      mz + Math.sin(a) * 0.28,
    );
    prop.rotation.z = -Math.cos(a) * 0.35;
    prop.rotation.x = Math.sin(a) * 0.35;
    g.add(prop);
  }

  // Приставная лесенка (вынесена на rBot = 0.335, rTop = 0.098 — все 5 перекладин полностью над поверхностью!)
  const ladAngle = 2.15;
  const rBot = 0.335;
  const rTop = 0.098;
  g.add(
    buildMoundLadder(
      mx + Math.cos(ladAngle) * rBot,
      0.065,
      mz + Math.sin(ladAngle) * rBot,
      mx + Math.cos(ladAngle) * rTop,
      0.51,
      mz + Math.sin(ladAngle) * rTop,
      ladAngle,
      oakWood,
      darkWood,
    ),
  );

  // Центральная вытяжная шахта (Quandelschacht) с чёрным устьем выхода дыма
  g.add(cyl(0.044, 0.054, 0.21, 12, 0x475569, mx, 0.595, mz));
  g.add(cyl(0.06, 0.06, 0.022, 12, 0x94a3b8, mx, 0.705, mz));
  g.add(cyl(0.042, 0.042, 0.008, 12, 0x0f172a, mx, 0.717, mz));

  // 3. Островерхий лесной шалаш углежога (справа-сзади)
  const hx = 0.29;
  const hz = -0.25;
  g.add(cone(0.165, 0.36, 10, oakWood, hx, 0.21, hz));
  g.add(cone(0.145, 0.22, 10, turfMoss, hx, 0.16, hz));
  g.add(box(0.075, 0.13, 0.03, 0x0f172a, hx - 0.04, 0.095, hz + 0.12));

  // Дровяной навес с тёсовой крышей и штабелем просушенных поленьев (справа в центре)
  for (const dx of [0.22, 0.41]) {
    for (const dz of [-0.04, 0.16]) {
      g.add(box(0.024, 0.28, 0.024, darkWood, dx, 0.17, dz));
    }
  }
  g.add(
    buildCharcoalShedRoof(
      0.25,
      0.09,
      0.26,
      roofShingle,
      darkWood,
      darkWood,
      0.315,
      0.31,
      0.06,
    ),
  );

  for (let row = 0; row < 3; row++) {
    for (let col = 0; col < 2; col++) {
      const lx = 0.275 + col * 0.07 + (row % 2) * 0.01;
      const ly = 0.062 + row * 0.054;
      const log = cyl(0.028, 0.028, 0.21, 8, logBark, lx, ly, 0.06);
      log.rotation.x = Math.PI / 2;
      g.add(log);

      const cut = cyl(0.021, 0.021, 0.215, 8, logCut, lx, ly, 0.06);
      cut.rotation.x = Math.PI / 2;
      g.add(cut);
    }
  }

  // 4. Живая анимация: барабанный грохот на сквозном валу и деревянных обручах (справа спереди)
  const sifterX = 0.25;
  const sifterZ = 0.31;
  for (const dx of [-0.11, 0.11]) {
    g.add(box(0.022, 0.18, 0.022, darkWood, sifterX + dx, 0.12, sifterZ));
  }

  const rotor = new THREE.Group();
  rotor.position.set(sifterX, 0.18, sifterZ);
  const sifterAxle = cyl(0.011, 0.011, 0.24, 8, darkWood, 0, 0, 0);
  sifterAxle.rotation.z = Math.PI / 2;
  rotor.add(sifterAxle);

  const drum = cyl(0.06, 0.06, 0.17, 12, oakWood, 0, 0, 0);
  drum.rotation.z = Math.PI / 2;
  rotor.add(drum);
  for (const ox of [-0.062, 0, 0.062]) {
    const hoop = cyl(0.064, 0.064, 0.013, 12, darkWood, ox, 0, 0);
    hoop.rotation.z = Math.PI / 2;
    rotor.add(hoop);
  }
  rotor.add(box(0.012, 0.052, 0.012, iron, 0.122, 0.02, 0));
  rotor.add(box(0.036, 0.013, 0.013, warmTimber, 0.14, 0.042, 0));
  g.add(rotor);
  g.userData.rotor = rotor;
  g.userData.rotorAxis = "x";

  // Кучка просеянного угля под грохотом
  g.add(box(0.18, 0.035, 0.13, coalDark, sifterX, 0.048, sifterZ));
  g.add(box(0.11, 0.028, 0.09, coalAnthracite, sifterX, 0.072, sifterZ));

  // 5. Закром с готовым древесным углём и завязанные мешки (слева спереди)
  g.add(box(0.28, 0.085, 0.19, oakWood, -0.24, 0.072, 0.31));
  g.add(box(0.24, 0.065, 0.15, coalAnthracite, -0.24, 0.125, 0.31));
  g.add(box(0.16, 0.045, 0.1, 0x475569, -0.24, 0.168, 0.31));

  g.add(cyl(0.048, 0.054, 0.115, 8, 0x78716c, 0.01, 0.088, 0.33));
  g.add(cyl(0.048, 0.054, 0.105, 8, 0x57534e, 0.1, 0.082, 0.35));
  g.add(cyl(0.04, 0.04, 0.01, 8, coalDark, 0.01, 0.148, 0.33));

  const shovelHandle = box(0.016, 0.24, 0.016, oakWood, -0.07, 0.16, 0.31);
  shovelHandle.rotation.z = 0.24;
  g.add(shovelHandle);
  g.add(box(0.05, 0.065, 0.014, 0x94a3b8, -0.095, 0.062, 0.31));

  g.userData.chimneys = [{ x: mx, y: 0.74, z: mz, color: "dark" }];

  return 0.82;
}
