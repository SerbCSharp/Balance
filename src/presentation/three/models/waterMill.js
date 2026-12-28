import * as THREE from "three";
import { box, cyl, waterWheel } from "../meshPrimitives.js";
import {
  buildTimberFrameBox,
  buildThatchedRoof,
  buildPeasantWindow,
  buildGrainSack,
} from "../prefabs/era1Prefabs.js";

export function buildWaterMill(g) {
  const darkOak = 0x3d3126;
  const agedOak = 0x5c4a38;
  const weatheredTimber = 0x7a6248;
  const boardTint = 0x9c8770;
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

  // Русло отводного канала вдоль передне-правой части (верх камня на y = 0.044)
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

  // Второй деревянный этаж из выветренного тёса и дубовых стоек (префаб buildTimberFrameBox)
  g.add(
    buildTimberFrameBox({
      w: mw - 0.006,
      h: 0.2,
      d: md - 0.006,
      x: mx,
      y: 0.42,
      z: mz,
      wallSurface: "wood",
      timberColor: darkOak,
      postSize: 0.026,
      withCenterPosts: true,
    }),
  );

  // Оконце проветривания на свободной левой стороне фасада амбара (префаб buildPeasantWindow)
  const frontZ = mz + md / 2;
  g.add(
    buildPeasantWindow({
      x: mx - 0.08,
      y: 0.425,
      z: frontZ,
      w: 0.056,
      h: 0.064,
    }),
  );

  // 3. Крутая камышово-соломенная крыша главного корпуса (префаб buildThatchedRoof) и загрузочный люк
  const mainRoof = buildThatchedRoof({
    spanX: md + 0.09,
    height: 0.3,
    lengthZ: mw + 0.08,
    wallW: md + 0.01,
    wallD: mw + 0.02,
    ridgeColor,
    poleColor: darkOak,
    saddleZList: Array.of(),
    x: mx,
    y: 0.54,
    z: mz,
  });
  mainRoof.rotation.y = Math.PI / 2;
  g.add(mainRoof);

  g.add(
    buildPeasantWindow({
      x: mx - mw / 2,
      y: 0.65,
      z: mz,
      w: 0.056,
      h: 0.064,
      rotY: -Math.PI / 2,
    }),
  );

  // Загрузочный люк и кран-балка с мешком зерна на левом фронтоне
  g.add(box(0.024, 0.024, 0.11, darkOak, mx - mw / 2 - 0.035, 0.74, mz));
  g.add(
    cyl(0.004, 0.004, 0.14, 4, weatheredTimber, mx - mw / 2 - 0.075, 0.67, mz),
  );
  g.add(
    buildGrainSack({
      x: mx - mw / 2 - 0.075,
      baseY: 0.552,
      z: mz,
      radiusTop: 0.024,
      radiusBot: 0.028,
      height: 0.056,
      clothColor: linenSack,
    }),
  );

  // 4. Пристроенный низкий лабаз (зерновой амбар) слева
  const ax = -0.335;
  const az = -0.14;
  const aw = 0.185;
  const ad = 0.34;
  const frontAnnexZ = az + ad / 2;

  g.add(box(aw, 0.14, ad, stoneTint, ax, 0.096, az, 0, "stone"));
  g.add(
    box(
      aw + 0.012,
      0.018,
      ad + 0.028,
      darkStone,
      ax - 0.004,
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

  const annexRoof = buildThatchedRoof({
    spanX: ad + 0.07,
    height: 0.17,
    lengthZ: aw + 0.02,
    wallW: ad - 0.01,
    wallD: aw - 0.02,
    ridgeColor,
    poleColor: darkOak,
    saddleZList: Array.of(),
    x: ax - 0.01,
    y: 0.333,
    z: az,
  });
  annexRoof.rotation.y = Math.PI / 2;
  g.add(annexRoof);

  // Дверь лабаза, деревянный помост и ступени с перилами
  const doorX = -0.335;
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

  // 5. Ажурное спицованное водяное колесо на каменном быке строго поверх дна канала (ось Z)
  const wheelX = 0.03;
  const wheelY = 0.215;
  const wheelZ = 0.075;
  const pierZ = wheelZ + 0.082;

  g.add(box(0.088, 0.146, 0.08, stoneTint, wheelX, 0.117, pierZ, 0, "stone"));
  g.add(box(0.102, 0.02, 0.094, darkStone, wheelX, 0.2, pierZ, 0, "soil"));

  const mainShaft = cyl(0.024, 0.024, 0.22, 10, darkOak, wheelX, wheelY, 0.02);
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

  // 7. Мешки зерна и муки на дворе (префаб buildGrainSack) + запасной каменный жёрнов у стены
  for (const [sx, sz, h] of Array.of(
    Array.of(-0.18, 0.26, 0.095),
    Array.of(-0.11, 0.28, 0.088),
    Array.of(-0.15, 0.34, 0.082),
  )) {
    g.add(
      buildGrainSack({
        x: sx,
        baseY: 0.03,
        z: sz,
        radiusTop: 0.03,
        radiusBot: 0.036,
        height: h,
        clothColor: linenSack,
        tieColor: agedOak,
      }),
    );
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
