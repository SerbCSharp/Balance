import * as THREE from "three";
import { box, cyl, cone, pitchedRoof } from "../meshPrimitives.js";

function buildCharcoalShedTimberRoof(
  spanX,
  height,
  lengthZ,
  roofTint,
  gableTint,
  ridgeColor,
  x,
  y,
  z,
) {
  const roof = new THREE.Group();
  roof.position.set(x, y, z);

  const innerW = spanX - 0.04;
  const innerD = lengthZ - 0.04;
  const gableH = height * (innerW / spanX);
  roof.add(pitchedRoof(innerW, gableH, innerD, gableTint, 0, 0, 0, "wood"));
  roof.add(pitchedRoof(spanX, height, lengthZ, roofTint, 0, 0.005, 0, "wood"));

  const ridgeLog = cyl(
    0.014,
    0.014,
    lengthZ + 0.016,
    8,
    ridgeColor,
    0,
    height + 0.007,
    0,
  );
  ridgeLog.rotation.x = Math.PI / 2;
  roof.add(ridgeLog);

  const slopeAngle = Math.atan2(height, spanX / 2);
  const slopeLen = Math.hypot(spanX / 2, height);
  for (const endZ of Array.of(-lengthZ / 2 + 0.007, lengthZ / 2 - 0.007)) {
    for (const side of Array.of(-1, 1)) {
      const barge = box(
        slopeLen,
        0.015,
        0.013,
        ridgeColor,
        side * (spanX / 4),
        height / 2 + 0.003,
        endZ,
      );
      barge.rotation.z = -side * slopeAngle;
      roof.add(barge);
    }
  }

  return roof;
}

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

  for (const lx of Array.of(-0.026, 0.026)) {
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
  const darkWood = 0x3d3126;
  const agedWood = 0x5c4a38;
  const weatheredTimber = 0x7a6248;
  const boardTint = 0x9c8770;
  const roofTint = 0x8c6d4f;
  const logCut = 0xe8dec8;
  const ashGround = 0x6e5c49;
  const moundEarth = 0x6b5d4d;
  const moundUpper = 0x594d3f;
  const darkEarth = 0x4a3f34;
  const stoneRing = 0x8f877b;
  const sackCloth = 0xc9beab;
  const sackDark = 0xb5a893;
  const coalAnthracite = 0x383633;
  const coalDark = 0x22201e;
  const iron = 0x262626;

  // 1. Зольно-земляная площадка углежогного тока в тон соседним дворам (верх на y = 0.03)
  g.add(box(0.88, 0.03, 0.88, ashGround, 0, 0.015, 0, 0, "soil"));
  g.add(cyl(0.34, 0.36, 0.01, 20, darkEarth, -0.09, 0.035, -0.09));

  // 2. Углежогная куча — «майлер» (Meiler) с продухами и лесенкой углежога
  const mx = -0.09;
  const mz = -0.09;

  g.add(cyl(0.32, 0.34, 0.03, 18, stoneRing, mx, 0.05, mz));
  g.add(cyl(0.24, 0.27, 0.14, 16, weatheredTimber, mx, 0.13, mz));

  // Тлеющие нижние продухи (отдушины тяги) по периметру кучи
  for (const [ox, oz, w, d] of Array.of(
    Array.of(0, 0.255, 0.052, 0.032),
    Array.of(0.255, 0, 0.032, 0.052),
    Array.of(-0.255, 0, 0.032, 0.052),
  )) {
    g.add(box(w, 0.036, d, 0xd97706, mx + ox, 0.092, mz + oz, 0xb45309));
  }

  // Однородный земляно-зольный купол майлера без зелёной полосы
  g.add(cone(0.285, 0.44, 16, moundEarth, mx, 0.38, mz));
  g.add(cyl(0.192, 0.252, 0.11, 16, moundUpper, mx, 0.255, mz));
  g.add(cyl(0.118, 0.168, 0.085, 16, darkEarth, mx, 0.405, mz));

  // Деревянные распорки-колья, удерживающие земляную шубу кучи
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

  // Приставная лесенка углежога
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
      boardTint,
      darkWood,
    ),
  );

  // Центральная вытяжная шахта (Quandelschacht) с чёрным устьем выхода дыма
  g.add(cyl(0.044, 0.054, 0.21, 12, 0x787066, mx, 0.595, mz));
  g.add(cyl(0.06, 0.06, 0.022, 12, stoneRing, mx, 0.705, mz));
  g.add(cyl(0.042, 0.042, 0.008, 12, 0x0f172a, mx, 0.717, mz));

  // 3. Островерхий лесной шалаш углежога (справа-сзади)
  const hx = 0.29;
  const hz = -0.25;
  g.add(cone(0.165, 0.36, 10, weatheredTimber, hx, 0.21, hz));
  g.add(cone(0.145, 0.22, 10, moundEarth, hx, 0.16, hz));
  g.add(box(0.075, 0.13, 0.03, 0x0f172a, hx - 0.04, 0.095, hz + 0.12));

  // Дровяной навес с тёсовой крышей и штабелем просушенных поленьев (справа в центре)
  for (const dx of Array.of(0.22, 0.41)) {
    for (const dz of Array.of(-0.04, 0.16)) {
      g.add(box(0.024, 0.28, 0.024, darkWood, dx, 0.17, dz));
    }
  }
  g.add(
    buildCharcoalShedTimberRoof(
      0.25,
      0.09,
      0.26,
      roofTint,
      boardTint,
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
      const log = cyl(0.028, 0.028, 0.21, 8, weatheredTimber, lx, ly, 0.06);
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
  for (const dx of Array.of(-0.11, 0.11)) {
    g.add(box(0.022, 0.18, 0.022, darkWood, sifterX + dx, 0.12, sifterZ));
  }

  const rotor = new THREE.Group();
  rotor.position.set(sifterX, 0.18, sifterZ);
  const sifterAxle = cyl(0.011, 0.011, 0.24, 8, darkWood, 0, 0, 0);
  sifterAxle.rotation.z = Math.PI / 2;
  rotor.add(sifterAxle);

  const drum = cyl(0.06, 0.06, 0.17, 12, boardTint, 0, 0, 0);
  drum.rotation.z = Math.PI / 2;
  rotor.add(drum);
  for (const ox of Array.of(-0.062, 0, 0.062)) {
    const hoop = cyl(0.064, 0.064, 0.013, 12, darkWood, ox, 0, 0);
    hoop.rotation.z = Math.PI / 2;
    rotor.add(hoop);
  }
  rotor.add(box(0.012, 0.052, 0.012, iron, 0.122, 0.02, 0));
  rotor.add(box(0.036, 0.013, 0.013, weatheredTimber, 0.14, 0.042, 0));
  g.add(rotor);
  g.userData.rotor = rotor;
  g.userData.rotorAxis = "x";

  // Кучка просеянного угля под грохотом
  g.add(box(0.18, 0.035, 0.13, coalDark, sifterX, 0.048, sifterZ, 0, "soil"));
  g.add(
    box(0.11, 0.028, 0.09, coalAnthracite, sifterX, 0.072, sifterZ, 0, "soil"),
  );

  // 5. Светлый дощатый закром с готовым древесным углём и холщовые мешки (слева спереди)
  g.add(box(0.28, 0.085, 0.19, boardTint, -0.24, 0.072, 0.31, 0, "wood"));
  g.add(box(0.292, 0.014, 0.202, darkWood, -0.24, 0.112, 0.31));
  g.add(box(0.24, 0.065, 0.15, coalAnthracite, -0.24, 0.125, 0.31, 0, "soil"));
  g.add(box(0.16, 0.045, 0.1, 0x4d4a46, -0.24, 0.168, 0.31, 0, "soil"));

  g.add(cyl(0.048, 0.054, 0.115, 8, sackCloth, 0.01, 0.088, 0.33));
  g.add(cyl(0.048, 0.054, 0.105, 8, sackDark, 0.1, 0.082, 0.35));
  g.add(cyl(0.04, 0.04, 0.01, 8, coalDark, 0.01, 0.148, 0.33));

  const shovelHandle = box(
    0.016,
    0.24,
    0.016,
    weatheredTimber,
    -0.07,
    0.16,
    0.31,
  );
  shovelHandle.rotation.z = 0.24;
  g.add(shovelHandle);
  g.add(box(0.05, 0.065, 0.014, 0x94a3b8, -0.095, 0.062, 0.31));

  g.userData.chimneys = Array.of({ x: mx, y: 0.74, z: mz, color: "dark" });

  return 0.82;
}
