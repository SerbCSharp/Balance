import * as THREE from "three";
import { box, cyl, cone, pitchedRoof, waterWheel } from "../meshPrimitives.js";

function addWoodWindow(parent, w, h, x, y, z, frameColor, rotY = 0) {
  const win = new THREE.Group();
  win.position.set(x, y, z);
  win.rotation.y = rotY;

  win.add(box(w + 0.016, h + 0.016, 0.014, frameColor, 0, 0, 0.007));
  win.add(box(w, h, 0.014, 0xfef08a, 0, 0, 0.011, 0xf59e0b));
  win.add(box(w + 0.004, 0.008, 0.014, frameColor, 0, 0, 0.015));
  win.add(box(0.008, h + 0.004, 0.014, frameColor, 0, 0, 0.015));

  parent.add(win);
}

function addBoulder(parent, x, y, z, sx, sy, sz, color, rotY = 0) {
  const rock = box(sx, sy, sz, color, x, y + sy * 0.45, z);
  rock.rotation.y = rotY;
  parent.add(rock);
}

function buildHorizontalClapboardRoof(
  spanZ,
  height,
  lengthX,
  roofColor,
  boardTrimColor,
  ridgeColor,
  x,
  y,
  z,
) {
  const roof = new THREE.Group();
  roof.position.set(x, y, z);

  const base = pitchedRoof(spanZ, height, lengthX, roofColor, 0, 0, 0);
  base.rotation.y = Math.PI / 2;
  roof.add(base);

  // Узкий аккуратный коньковый брус (такой же ширины 0.018, как у крестьянского дома)
  roof.add(
    box(lengthX + 0.012, 0.016, 0.018, ridgeColor, 0, height + 0.004, 0),
  );

  const slopeAngle = Math.atan2(height, spanZ / 2);
  const rows = 4;
  for (let i = 1; i <= rows; i++) {
    const t = i / (rows + 1);
    const ry = height * (1 - t) + 0.004;
    const offsetZ = (spanZ / 2) * t + 0.006;

    for (const side of [-1, 1]) {
      const board = box(
        lengthX + 0.008,
        0.01,
        0.014,
        boardTrimColor,
        0,
        ry,
        side * offsetZ,
      );
      board.rotation.x = side * slopeAngle;
      roof.add(board);
    }
  }

  return roof;
}

export function buildWaterMill(g) {
  const darkOak = 0x451a03;
  const weatheredOak = 0x78350f;
  const lightTimber = 0xd97706;
  const warmBoard = 0xb45309;
  const roofShingle = 0x7c2d12;
  const roofRidge = 0x451a03;
  const stoneWall = 0x64748b;
  const stoneDark = 0x475569;
  const stoneLight = 0x94a3b8;
  const earthBank = 0x713f12;
  const waterBlue = 0x0284c7;
  const waterFoam = 0x7dd3fc;
  const foliageDark = 0x3f6212;
  const foliageGreen = 0x4d7c0f;
  const foliageLight = 0x65a30d;
  const iron = 0x1e293b;

  // 1. Земляная площадка двора (верх на y = 0.03) и узкий каменный канал
  g.add(box(0.88, 0.03, 0.88, earthBank, 0, 0.015, 0));

  g.add(box(0.62, 0.024, 0.17, stoneDark, 0.12, 0.042, 0.08));
  g.add(box(0.6, 0.028, 0.11, waterBlue, 0.12, 0.044, 0.08));

  // Приподнятый берег плотины справа
  g.add(box(0.32, 0.15, 0.39, earthBank, 0.28, 0.105, -0.195));
  g.add(box(0.32, 0.02, 0.39, foliageGreen, 0.28, 0.19, -0.195));

  // 2. Высокий основной корпус (левая стена на x = -0.22, правая на x = +0.20)
  const mx = -0.01;
  const mz = -0.17;
  const mw = 0.42;
  const md = 0.38;

  // Каменный первый этаж (y = 0.03..0.32)
  g.add(box(mw, 0.29, md, stoneWall, mx, 0.175, mz));
  for (const bx of [mx - mw / 2 + 0.012, mx + mw / 2 - 0.012]) {
    for (const bz of [mz - md / 2 + 0.012, mz + md / 2 - 0.012]) {
      g.add(box(0.042, 0.292, 0.042, stoneDark, bx, 0.176, bz));
    }
  }
  // Каменный пояс-отлив (y = 0.32..0.342)
  g.add(box(mw + 0.036, 0.022, md + 0.036, stoneLight, mx, 0.331, mz));

  // Деревянный второй этаж (y = 0.342..0.546)
  g.add(box(mw - 0.008, 0.204, md - 0.008, lightTimber, mx, 0.444, mz));
  for (const dx of [mx - mw / 2 + 0.008, mx + mw / 2 - 0.008]) {
    for (const dz of [mz - md / 2 + 0.008, mz + md / 2 - 0.008]) {
      g.add(box(0.028, 0.204, 0.028, weatheredOak, dx, 0.444, dz));
    }
  }
  // Верхний венец под крышей (y = 0.546..0.566)
  g.add(box(mw + 0.024, 0.02, md + 0.024, weatheredOak, mx, 0.556, mz));

  // Окна на переднем фасаде
  addWoodWindow(
    g,
    0.066,
    0.076,
    mx - 0.06,
    0.45,
    mz + md / 2 - 0.004,
    darkOak,
    0,
  );
  addWoodWindow(
    g,
    0.066,
    0.076,
    mx + 0.11,
    0.45,
    mz + md / 2 - 0.004,
    darkOak,
    0,
  );

  // Крыша основного корпуса (y = 0.566)
  g.add(
    buildHorizontalClapboardRoof(
      md + 0.08,
      0.3,
      mw + 0.07,
      roofShingle,
      roofRidge,
      darkOak,
      mx,
      0.566,
      mz,
    ),
  );

  // Чердачное окно на левом фронтоне основного корпуса
  addWoodWindow(g, 0.064, 0.082, mx - mw / 2, 0.675, mz, darkOak, -Math.PI / 2);

  // 3. Нижний левый амбар-пристройка
  const ax = -0.32;
  const az = -0.14;
  const aw = 0.2;
  const ad = 0.34;
  const frontAnnexZ = az + ad / 2;

  g.add(box(aw, 0.16, ad, stoneWall, ax, 0.11, az));
  g.add(box(aw + 0.016, 0.018, ad + 0.032, stoneLight, ax - 0.008, 0.199, az));

  g.add(box(aw - 0.004, 0.148, ad - 0.006, warmBoard, ax - 0.002, 0.282, az));
  for (const dz of [az - ad / 2 + 0.008, az + ad / 2 - 0.008]) {
    g.add(
      box(0.022, 0.148, 0.022, weatheredOak, ax - aw / 2 + 0.006, 0.282, dz),
    );
  }

  g.add(
    buildHorizontalClapboardRoof(
      ad + 0.06,
      0.17,
      aw + 0.025,
      roofShingle,
      roofRidge,
      darkOak,
      ax - 0.012,
      0.356,
      az,
    ),
  );
  addWoodWindow(g, 0.046, 0.052, ax - aw / 2, 0.425, az, darkOak, -Math.PI / 2);

  // Входная дубовая дверь на переднем фасаде пристройки
  const doorX = -0.33;
  g.add(box(0.096, 0.19, 0.016, darkOak, doorX, 0.235, frontAnnexZ + 0.01));
  g.add(
    box(0.078, 0.174, 0.012, lightTimber, doorX, 0.235, frontAnnexZ + 0.016),
  );

  // Площадка крыльца и 4 деревянные ступени с перилами
  g.add(
    box(0.115, 0.11, 0.088, weatheredOak, doorX, 0.085, frontAnnexZ + 0.048),
  );
  for (let s = 0; s < 4; s++) {
    g.add(
      box(
        0.1,
        0.024,
        0.04,
        lightTimber,
        doorX,
        0.115 - s * 0.024,
        frontAnnexZ + 0.104 + s * 0.034,
      ),
    );
  }
  for (const rx of [doorX - 0.046, doorX + 0.046]) {
    g.add(box(0.014, 0.1, 0.014, darkOak, rx, 0.18, frontAnnexZ + 0.082));
    g.add(box(0.014, 0.09, 0.014, darkOak, rx, 0.088, frontAnnexZ + 0.212));
    const rail = box(
      0.014,
      0.014,
      0.17,
      darkOak,
      rx,
      0.18,
      frontAnnexZ + 0.147,
    );
    rail.rotation.x = 0.55;
    g.add(rail);
  }

  // Валуны и куст у каменного цоколя правее лестницы
  addBoulder(g, -0.22, 0.03, 0.095, 0.082, 0.055, 0.072, stoneLight, 0.4);
  addBoulder(g, -0.14, 0.03, 0.115, 0.068, 0.045, 0.062, stoneDark, -0.5);
  g.add(cone(0.065, 0.115, 8, foliageGreen, -0.15, 0.108, 0.055));
  g.add(cone(0.05, 0.09, 8, foliageLight, -0.19, 0.092, 0.075));

  // 4. Ажурное спицованное водяное колесо на отцентрованном каменном быке
  const wheelX = 0.03;
  const wheelY = 0.215;
  const wheelZ = 0.075;

  g.add(box(0.085, 0.17, 0.08, stoneWall, wheelX, 0.115, wheelZ + 0.072));
  g.add(box(0.095, 0.02, 0.09, stoneDark, wheelX, 0.205, wheelZ + 0.072));

  const mainShaft = cyl(0.024, 0.024, 0.21, 10, darkOak, wheelX, wheelY, 0.015);
  mainShaft.rotation.x = Math.PI / 2;
  g.add(mainShaft);

  const rotor = new THREE.Group();
  rotor.position.set(wheelX, wheelY, wheelZ);
  const wheelMesh = waterWheel(
    0.185,
    0.096,
    lightTimber,
    darkOak,
    weatheredOak,
    0,
    0,
    0,
    12,
    iron,
  );
  wheelMesh.rotation.y = Math.PI / 2;
  rotor.add(wheelMesh);

  g.add(rotor);
  g.userData.rotor = rotor;
  g.userData.rotorAxis = "z";

  // 5. Ажурная деревянная эстакада-акведук с X-раскосами и перилами
  const flumeY = 0.395;
  const flumeZ = 0.055;
  const flumeStartX = 0.01;
  const flumeEndX = 0.41;
  const flumeLen = flumeEndX - flumeStartX;
  const flumeMidX = (flumeStartX + flumeEndX) / 2;

  g.add(box(flumeLen, 0.026, 0.1, weatheredOak, flumeMidX, flumeY, flumeZ));
  g.add(
    box(
      flumeLen - 0.01,
      0.012,
      0.064,
      waterBlue,
      flumeMidX,
      flumeY + 0.019,
      flumeZ,
    ),
  );

  for (const pz of [flumeZ - 0.044, flumeZ + 0.044]) {
    g.add(box(flumeLen, 0.012, 0.012, darkOak, flumeMidX, flumeY + 0.068, pz));
    for (let px = flumeStartX + 0.02; px <= flumeEndX; px += 0.065) {
      g.add(box(0.012, 0.068, 0.012, darkOak, px, flumeY + 0.034, pz));
    }
  }

  const bayXs = [0.16, 0.24, 0.32, 0.4];
  for (const bx of bayXs) {
    for (const bz of [flumeZ - 0.038, flumeZ + 0.038]) {
      g.add(box(0.016, 0.22, 0.016, darkOak, bx, 0.28, bz));
    }
  }
  for (let i = 0; i < bayXs.length - 1; i++) {
    const midX = (bayXs[i] + bayXs[i + 1]) / 2;
    const diag1 = box(
      0.011,
      0.2,
      0.011,
      weatheredOak,
      midX,
      0.285,
      flumeZ + 0.038,
    );
    diag1.rotation.z = 0.42;
    g.add(diag1);

    const diag2 = box(
      0.011,
      0.2,
      0.011,
      weatheredOak,
      midX,
      0.285,
      flumeZ + 0.038,
    );
    diag2.rotation.z = -0.42;
    g.add(diag2);
  }

  // 6. Деревянный мостик плотины и два аккуратных водослива в канал
  g.add(box(0.28, 0.02, 0.09, weatheredOak, 0.29, 0.205, 0.06));
  for (const px of [0.17, 0.25, 0.33, 0.41]) {
    g.add(box(0.012, 0.06, 0.012, darkOak, px, 0.235, 0.098));
  }
  g.add(box(0.28, 0.011, 0.011, darkOak, 0.29, 0.26, 0.098));

  g.add(box(0.045, 0.14, 0.08, stoneDark, 0.29, 0.11, 0.07));
  for (const fx of [0.22, 0.35]) {
    g.add(box(0.085, 0.135, 0.016, waterBlue, fx, 0.115, 0.082));
    g.add(box(0.058, 0.135, 0.012, waterFoam, fx, 0.115, 0.096));
  }

  // 7. Раскидистое лиственное дерево на правом дальнем берегу
  const treeX = 0.33;
  const treeZ = -0.27;
  const baseTreeY = 0.2;

  g.add(cyl(0.016, 0.028, 0.28, 8, darkOak, treeX, baseTreeY + 0.14, treeZ));

  const branchLeft = cyl(
    0.009,
    0.014,
    0.15,
    6,
    darkOak,
    treeX - 0.045,
    baseTreeY + 0.25,
    treeZ + 0.02,
  );
  branchLeft.rotation.z = 0.55;
  branchLeft.rotation.x = 0.2;
  g.add(branchLeft);

  const branchRight = cyl(
    0.009,
    0.014,
    0.14,
    6,
    darkOak,
    treeX + 0.045,
    baseTreeY + 0.24,
    treeZ - 0.02,
  );
  branchRight.rotation.z = -0.52;
  g.add(branchRight);

  const crownSpecs = [
    {
      x: 0.0,
      y: 0.34,
      z: 0.0,
      r: 0.115,
      sx: 1.15,
      sy: 0.9,
      sz: 1.1,
      col: foliageGreen,
    },
    {
      x: -0.065,
      y: 0.31,
      z: 0.035,
      r: 0.09,
      sx: 1.05,
      sy: 0.85,
      sz: 1.0,
      col: foliageDark,
    },
    {
      x: 0.06,
      y: 0.3,
      z: -0.025,
      r: 0.088,
      sx: 1.0,
      sy: 0.85,
      sz: 1.05,
      col: foliageLight,
    },
    {
      x: 0.01,
      y: 0.4,
      z: 0.015,
      r: 0.082,
      sx: 1.1,
      sy: 0.8,
      sz: 1.05,
      col: foliageLight,
    },
  ];
  for (const c of crownSpecs) {
    const geo = new THREE.IcosahedronGeometry(c.r, 1);
    const mat = new THREE.MeshStandardMaterial({
      color: c.col,
      roughness: 0.88,
    });
    const cluster = new THREE.Mesh(geo, mat);
    cluster.position.set(treeX + c.x, baseTreeY + c.y, treeZ + c.z);
    cluster.scale.set(c.sx, c.sy, c.sz);
    cluster.rotation.set(c.x * 10, c.z * 12, 0);
    g.add(cluster);
  }
  return 0.92;
}
