import * as THREE from "three";
import { box, cyl, cone, pitchedRoof, waterWheel } from "../meshPrimitives.js";

function addMedievalMillWindow(
  parent,
  x,
  y,
  z,
  { frameColor, sillColor, rotY = 0 },
) {
  const win = new THREE.Group();
  win.position.set(x, y, z);
  win.rotation.y = rotY;

  const w = 0.056;
  const h = 0.064;
  const frameT = 0.011;
  const depth = 0.014;

  win.add(box(w, h, 0.006, 0xe8b86b, 0, 0, 0.004, 0x8a5219));

  for (const bx of Array.of(-w * 0.18, w * 0.18)) {
    win.add(box(0.005, h, 0.008, frameColor, bx, 0, 0.008));
  }

  win.add(
    box(
      frameT,
      h + frameT * 2,
      depth,
      frameColor,
      -w / 2 - frameT / 2,
      0,
      depth / 2,
    ),
  );
  win.add(
    box(
      frameT,
      h + frameT * 2,
      depth,
      frameColor,
      w / 2 + frameT / 2,
      0,
      depth / 2,
    ),
  );
  win.add(box(w, frameT, depth, frameColor, 0, h / 2 + frameT / 2, depth / 2));
  win.add(
    box(
      w + frameT * 2 + 0.012,
      frameT,
      depth + 0.006,
      sillColor,
      0,
      -h / 2 - frameT / 2,
      depth / 2 + 0.003,
    ),
  );

  parent.add(win);
}

function buildMillThatchedRoof(
  spanZ,
  height,
  lengthX,
  thatchTint,
  gableTint,
  ridgeColor,
  poleColor,
  x,
  y,
  z,
) {
  const roof = new THREE.Group();
  roof.position.set(x, y, z);

  // Зашитый дощатый фронтон под крышей
  const innerSpan = spanZ - 0.08;
  const innerLen = lengthX - 0.06;
  const gableH = height * (innerSpan / spanZ);
  const gable = pitchedRoof(
    innerSpan,
    gableH,
    innerLen,
    gableTint,
    0,
    0,
    0,
    "wood",
  );
  gable.rotation.y = Math.PI / 2;
  roof.add(gable);

  // Толстая камышово-соломенная кровля
  const thatch = pitchedRoof(
    spanZ,
    height,
    lengthX,
    thatchTint,
    0,
    0.006,
    0,
    "thatch",
  );
  thatch.rotation.y = Math.PI / 2;
  roof.add(thatch);

  // Коньковый охлупень
  const ridgeCap = cyl(
    0.018,
    0.02,
    lengthX + 0.016,
    8,
    ridgeColor,
    0,
    height + 0.006,
    0,
  );
  ridgeCap.rotation.z = Math.PI / 2;
  roof.add(ridgeCap);

  // Ветровые слеги и прижимные жерди по краям фронтонов
  const slopeAngle = Math.atan2(height, spanZ / 2);
  const slopeLen = Math.hypot(spanZ / 2, height);
  for (const endX of Array.of(-lengthX / 2 + 0.008, lengthX / 2 - 0.008)) {
    for (const side of Array.of(-1, 1)) {
      const barge = box(
        0.014,
        0.015,
        slopeLen,
        poleColor,
        endX,
        height / 2 + 0.003,
        side * (spanZ / 4),
      );
      barge.rotation.x = side * slopeAngle;
      roof.add(barge);
    }
  }

  return roof;
}

export function buildWaterMill(g) {
  const darkOak = 0x3d3126;
  const agedOak = 0x5c4a38;
  const weatheredTimber = 0x7a6248;
  const boardTint = 0x9c8770;
  const thatchTint = 0xa69470;
  const ridgeColor = 0x544434;
  const stoneTint = 0xb8b2a6;
  const darkStone = 0x78736a;
  const meadowGreen = 0x89ab6c;
  const mudBank = 0x6e5c49;
  const waterBlue = 0x2b6cb0;
  const waterFoam = 0x93c5fd;
  const linenSack = 0xe8dec8;
  const foliageDark = 0x4b6e52;
  const foliageLight = 0x628056;
  const iron = 0x262626;

  // 1. Луговой берег, грунтовый подъезд и каменный мельничный ручей (верх на y = 0.026)
  g.add(box(0.9, 0.026, 0.9, meadowGreen, 0, 0.013, 0, 0, "soil"));
  g.add(box(0.56, 0.006, 0.44, mudBank, -0.15, 0.028, 0.21, 0, "soil"));

  // Русло отводного канала вдоль передне-правой части
  g.add(box(0.68, 0.02, 0.17, darkStone, 0.1, 0.034, 0.08, 0, "stone"));
  g.add(box(0.66, 0.024, 0.11, waterBlue, 0.1, 0.036, 0.08));

  // Приподнятая земляная плотина-запруда в правом дальнем углу
  g.add(box(0.32, 0.14, 0.38, mudBank, 0.28, 0.095, -0.19, 0, "soil"));
  g.add(box(0.32, 0.018, 0.38, meadowGreen, 0.28, 0.174, -0.19, 0, "soil"));

  // 2. Главный двухъярусный корпус водяной мельницы (каменный подклет + тёсовый амбар)
  const mx = -0.02;
  const mz = -0.17;
  const mw = 0.42;
  const md = 0.38;

  // Первый этаж из дикого речного камня с угловыми контрфорсами (y = 0.026..0.30)
  g.add(box(mw, 0.274, md, stoneTint, mx, 0.163, mz, 0, "stone"));
  for (const bx of Array.of(mx - mw / 2 + 0.01, mx + mw / 2 - 0.01)) {
    for (const bz of Array.of(mz - md / 2 + 0.01, mz + md / 2 - 0.01)) {
      g.add(box(0.04, 0.278, 0.04, darkStone, bx, 0.165, bz));
    }
  }
  g.add(box(mw + 0.032, 0.02, md + 0.032, darkStone, mx, 0.31, mz));

  // Второй деревянный этаж из выветренного тёса и дубовых стоек (y = 0.32..0.52)
  g.add(box(mw - 0.006, 0.2, md - 0.006, boardTint, mx, 0.42, mz, 0, "wood"));
  for (const dx of Array.of(mx - mw / 2 + 0.008, mx, mx + mw / 2 - 0.008)) {
    for (const dz of Array.of(mz - md / 2 + 0.008, mz + md / 2 - 0.008)) {
      g.add(box(0.026, 0.204, 0.026, darkOak, dx, 0.42, dz));
    }
  }
  g.add(box(mw + 0.022, 0.02, md + 0.022, agedOak, mx, 0.53, mz));

  // Оконце проветривания на свободной левой стороне фасада амбара (правую сторону занимает водовод)
  const frontZ = mz + md / 2;
  addMedievalMillWindow(g, mx - 0.08, 0.425, frontZ, {
    frameColor: darkOak,
    sillColor: agedOak,
  });

  // 3. Крутая камышово-соломенная крыша главного корпуса и загрузочный люк с блоком
  g.add(
    buildMillThatchedRoof(
      md + 0.09,
      0.3,
      mw + 0.08,
      thatchTint,
      boardTint,
      ridgeColor,
      darkOak,
      mx,
      0.54,
      mz,
    ),
  );

  addMedievalMillWindow(g, mx - mw / 2, 0.65, mz, {
    frameColor: darkOak,
    sillColor: agedOak,
    rotY: -Math.PI / 2,
  });

  // Загрузочный люк и кран-балка с мешком зерна на левом фронтоне
  g.add(box(0.024, 0.024, 0.11, darkOak, mx - mw / 2 - 0.035, 0.74, mz));
  g.add(
    cyl(0.004, 0.004, 0.14, 4, weatheredTimber, mx - mw / 2 - 0.075, 0.67, mz),
  );
  g.add(cyl(0.024, 0.028, 0.056, 8, linenSack, mx - mw / 2 - 0.075, 0.58, mz));

  // 4. Пристроенный низкий лабаз (зерновой амбар) слева с дощатой дверью и навесом
  const ax = -0.32;
  const az = -0.14;
  const aw = 0.2;
  const ad = 0.34;
  const frontAnnexZ = az + ad / 2;

  g.add(box(aw, 0.14, ad, stoneTint, ax, 0.096, az, 0, "stone"));
  g.add(
    box(
      aw + 0.016,
      0.018,
      ad + 0.028,
      darkStone,
      ax - 0.006,
      0.175,
      az,
      0,
      "soil",
    ),
  );
  g.add(
    box(
      aw - 0.004,
      0.15,
      ad - 0.006,
      weatheredTimber,
      ax - 0.002,
      0.258,
      az,
      0,
      "wood",
    ),
  );

  g.add(
    buildMillThatchedRoof(
      ad + 0.07,
      0.17,
      aw + 0.03,
      thatchTint,
      boardTint,
      ridgeColor,
      darkOak,
      ax - 0.01,
      0.333,
      az,
    ),
  );

  // Дверь лабаза, деревянный помост и ступени с перилами
  const doorX = -0.33;
  g.add(box(0.096, 0.185, 0.016, darkOak, doorX, 0.215, frontAnnexZ + 0.01));
  g.add(
    box(
      0.078,
      0.17,
      0.012,
      boardTint,
      doorX,
      0.215,
      frontAnnexZ + 0.016,
      0,
      "wood",
    ),
  );
  for (const hy of Array.of(0.17, 0.26)) {
    g.add(box(0.068, 0.009, 0.012, iron, doorX, hy, frontAnnexZ + 0.02));
  }

  g.add(
    box(
      0.115,
      0.096,
      0.088,
      agedOak,
      doorX,
      0.074,
      frontAnnexZ + 0.048,
      0,
      "wood",
    ),
  );
  for (let s = 0; s < 3; s++) {
    g.add(
      box(
        0.1,
        0.022,
        0.038,
        boardTint,
        doorX,
        0.098 - s * 0.024,
        frontAnnexZ + 0.104 + s * 0.034,
      ),
    );
  }
  for (const rx of Array.of(doorX - 0.046, doorX + 0.046)) {
    g.add(box(0.013, 0.095, 0.013, darkOak, rx, 0.165, frontAnnexZ + 0.082));
    g.add(box(0.013, 0.08, 0.013, darkOak, rx, 0.078, frontAnnexZ + 0.185));
    const rail = box(
      0.013,
      0.013,
      0.145,
      darkOak,
      rx,
      0.165,
      frontAnnexZ + 0.134,
    );
    rail.rotation.x = 0.55;
    g.add(rail);
  }

  // 5. Ажурное спицованное водяное колесо на каменном быке (ось Z)
  const wheelX = 0.03;
  const wheelY = 0.215;
  const wheelZ = 0.075;

  g.add(
    box(
      0.088,
      0.165,
      0.08,
      stoneTint,
      wheelX,
      0.11,
      wheelZ + 0.072,
      0,
      "stone",
    ),
  );
  g.add(
    box(0.098, 0.02, 0.09, darkStone, wheelX, 0.2, wheelZ + 0.072, 0, "soil"),
  );

  const mainShaft = cyl(0.024, 0.024, 0.21, 10, darkOak, wheelX, wheelY, 0.015);
  mainShaft.rotation.x = Math.PI / 2;
  g.add(mainShaft);

  const rotor = new THREE.Group();
  rotor.position.set(wheelX, wheelY, wheelZ);
  const wheelMesh = waterWheel(
    0.185,
    0.096,
    agedOak,
    darkOak,
    boardTint,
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

  // 6. Деревянная эстакада-водовод (акведук) от запруды к верху колеса
  const flumeY = 0.395;
  const flumeZ = 0.055;
  const flumeStartX = 0.01;
  const flumeEndX = 0.41;
  const flumeLen = flumeEndX - flumeStartX;
  const flumeMidX = (flumeStartX + flumeEndX) / 2;

  g.add(
    box(flumeLen, 0.026, 0.1, agedOak, flumeMidX, flumeY, flumeZ, 0, "wood"),
  );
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

  // Падающая струя воды из конца лотка на лопатки колеса
  g.add(box(0.022, 0.11, 0.054, waterFoam, 0.015, 0.34, wheelZ));

  const bayXs = Array.of(0.16, 0.24, 0.32, 0.4);
  for (const bx of bayXs) {
    for (const bz of Array.of(flumeZ - 0.038, flumeZ + 0.038)) {
      g.add(box(0.016, 0.22, 0.016, darkOak, bx, 0.28, bz));
    }
  }
  for (let i = 0; i < bayXs.length - 1; i++) {
    const midX = (bayXs[i] + bayXs[i + 1]) / 2;
    const diag1 = box(
      0.011,
      0.2,
      0.011,
      weatheredTimber,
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
      weatheredTimber,
      midX,
      0.285,
      flumeZ + 0.038,
    );
    diag2.rotation.z = -0.42;
    g.add(diag2);
  }
  // Мостик плотины и водослив в ручей
  g.add(box(0.28, 0.02, 0.09, agedOak, 0.29, 0.19, 0.06, 0, "wood"));
  g.add(box(0.045, 0.13, 0.08, darkStone, 0.29, 0.1, 0.07, 0, "stone"));
  for (const fx of Array.of(0.22, 0.35)) {
    g.add(box(0.085, 0.125, 0.016, waterBlue, fx, 0.105, 0.082));
    g.add(box(0.058, 0.125, 0.012, waterFoam, fx, 0.105, 0.096));
  }
  // 7. Мешки зерна и муки на дворе + запасной каменный жёрнов у стены
  for (const [sx, sz, h] of Array.of(
    Array.of(-0.18, 0.26, 0.095),
    Array.of(-0.11, 0.28, 0.088),
    Array.of(-0.15, 0.34, 0.082),
  )) {
    g.add(cyl(0.03, 0.036, h, 8, linenSack, sx, 0.03 + h * 0.5, sz));
    g.add(cyl(0.032, 0.032, 0.009, 8, agedOak, sx, 0.03 + h * 0.74, sz));
  }
  // Запасной каменный жёрнов с отверстием, прислонённый к цоколю мельницы
  const millstone = cyl(0.062, 0.062, 0.024, 14, stoneTint, -0.17, 0.09, 0.035);
  millstone.rotation.x = Math.PI / 2 - 0.18;
  g.add(millstone);
  const eyeHole = cyl(0.018, 0.018, 0.028, 10, darkOak, -0.17, 0.09, 0.035);
  eyeHole.rotation.x = Math.PI / 2 - 0.18;
  g.add(eyeHole);
  // 8. Раскидистое дерево на берегу запруды
  const treeX = 0.33;
  const treeZ = -0.27;
  const baseTreeY = 0.18;
  g.add(cyl(0.016, 0.026, 0.26, 8, darkOak, treeX, baseTreeY + 0.13, treeZ));
  for (const [cx, cy, cz, r, col] of Array.of(
    Array.of(0.0, 0.32, 0.0, 0.11, foliageLight),
    Array.of(-0.06, 0.29, 0.03, 0.088, foliageDark),
    Array.of(0.055, 0.28, -0.025, 0.085, foliageLight),
  )) {
    const cluster = new THREE.Mesh(
      new THREE.IcosahedronGeometry(r, 1),
      new THREE.MeshStandardMaterial({ color: col, roughness: 0.9 }),
    );
    cluster.position.set(treeX + cx, baseTreeY + cy, treeZ + cz);
    g.add(cluster);
  }
  return 0.9;
}
