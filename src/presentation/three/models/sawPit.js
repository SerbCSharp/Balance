import * as THREE from "three";
import { box, cyl } from "../meshPrimitives.js";
import { buildTimberCanopy, buildLogPile } from "../prefabs/era1Prefabs.js";
import {
  buildMillWaterSystem,
  buildCoppiRoof,
} from "../prefabs/era2Prefabs.js";

function g_addPlankStack(parent, x, z, bearerColor, plankColor) {
  parent.add(box(0.32, 0.022, 0.16, bearerColor, x, 0.039, z, 0, "wood"));
  for (let row = 0; row < 3; row++) {
    const py = 0.062 + row * 0.036;
    parent.add(box(0.3, 0.022, 0.145, plankColor, x, py, z, 0, "wood"));
    if (row < 2) {
      parent.add(box(0.022, 0.013, 0.155, bearerColor, x - 0.1, py + 0.018, z));
      parent.add(box(0.022, 0.013, 0.155, bearerColor, x + 0.1, py + 0.018, z));
    }
  }
}

function buildMedievalSawPit() {
  const m = new THREE.Group();
  const darkWood = 0x3d3126;
  const agedWood = 0x5c4a38;
  const weatheredTimber = 0x7a6248;
  const boardTint = 0x9c8770;
  const freshPlank = 0xd6c7a9;
  const cutCream = 0xe8dec8;
  const sawdust = 0xc49a45;
  const earthGround = 0x6e5c49;
  const yardGravel = 0x78736a;
  const bladeSteel = 0x94a3b8;
  const iron = 0x262626;

  // 1. Земляная площадка двора с гравийной отмосткой (верх на y = 0.036)
  m.add(box(0.88, 0.028, 0.88, earthGround, 0, 0.014, 0, 0, "soil"));
  m.add(box(0.82, 0.008, 0.82, yardGravel, 0, 0.032, 0, 0, "soil"));

  // 2. Углублённая пильная яма с бревенчатым окладом и мостками
  const pitX = -0.07;
  const pitZ = -0.06;

  m.add(box(0.5, 0.008, 0.34, 0x171717, pitX, 0.04, pitZ));
  m.add(box(0.18, 0.014, 0.14, sawdust, pitX + 0.04, 0.048, pitZ, 0, "soil"));

  for (let row = 0; row < 2; row++) {
    const ry = 0.05 + row * 0.028;
    const col = row === 0 ? darkWood : agedWood;

    for (const dz of Array.of(-0.185, 0.185)) {
      const sideLog = cyl(0.017, 0.017, 0.56, 8, col, pitX, ry, pitZ + dz);
      sideLog.rotation.z = Math.PI / 2;
      m.add(sideLog);
    }
    for (const dx of Array.of(-0.26, 0.26)) {
      const endLog = cyl(0.017, 0.017, 0.41, 8, col, pitX + dx, ry, pitZ);
      endLog.rotation.x = Math.PI / 2;
      m.add(endLog);
    }
  }

  for (const dz of Array.of(-0.145, 0.145)) {
    m.add(
      box(0.52, 0.016, 0.062, boardTint, pitX, 0.096, pitZ + dz, 0, "wood"),
    );
  }

  for (const lz of Array.of(-0.035, 0.035)) {
    const rail = box(
      0.16,
      0.013,
      0.013,
      darkWood,
      pitX + 0.21,
      0.072,
      pitZ + lz,
    );
    rail.rotation.z = -0.58;
    m.add(rail);
  }
  for (let s = 0; s < 3; s++) {
    m.add(
      box(
        0.012,
        0.01,
        0.08,
        agedWood,
        pitX + 0.165 + s * 0.04,
        0.048 + s * 0.025,
        pitZ,
      ),
    );
  }

  // 3. Поперечные дубовые лежни и обтёсанный ствол на пилении
  for (const dx of Array.of(-0.23, 0.08)) {
    m.add(box(0.046, 0.038, 0.42, darkWood, dx, 0.123, pitZ, 0, "wood"));
    m.add(box(0.054, 0.02, 0.14, iron, dx, 0.148, pitZ));
  }

  const log = cyl(0.062, 0.062, 0.56, 12, weatheredTimber, pitX, 0.2, pitZ);
  log.rotation.z = Math.PI / 2;
  m.add(log);

  const logCore = cyl(0.052, 0.052, 0.572, 12, cutCream, pitX, 0.2, pitZ);
  logCore.rotation.z = Math.PI / 2;
  m.add(logCore);

  m.add(box(0.3, 0.12, 0.01, 0x1e293b, pitX - 0.11, 0.2, pitZ));
  m.add(box(0.034, 0.048, 0.018, darkWood, pitX - 0.18, 0.272, pitZ));

  // 4. Возвратно-поступательное движение продольной пилы
  const rotor = new THREE.Group();
  rotor.position.set(pitX + 0.045, 0.26, pitZ);
  rotor.userData.rotorMode = "reciprocating";
  rotor.userData.rotorAxis = "y";
  rotor.userData.rotorAmp = 0.045;

  const sawBlade = box(0.044, 0.33, 0.008, bladeSteel, 0, -0.02, 0);
  sawBlade.rotation.z = -0.1;
  rotor.add(sawBlade);

  rotor.add(box(0.022, 0.022, 0.17, darkWood, -0.018, 0.142, 0));
  rotor.add(box(0.038, 0.032, 0.065, agedWood, 0.018, -0.182, 0));
  m.add(rotor);

  // 5. Открытый навес с тёсовой крышей
  m.add(
    buildTimberCanopy({
      x: pitX,
      z: pitZ,
      baseY: 0.03,
      postSpanX: 0.58,
      postSpanZ: 0.5,
      postH: 0.495,
      postSize: 0.036,
      roofSpanX: 0.68,
      roofHeight: 0.22,
      roofLengthZ: 0.58,
    }),
  );

  for (const dx of Array.of(-0.36, 0.22)) {
    m.add(box(0.03, 0.03, 0.54, darkWood, dx, 0.51, pitZ));
  }
  for (const [bx, rot] of Array.of(
    Array.of(-0.31, -0.68),
    Array.of(0.17, 0.68),
  )) {
    const brace = box(0.02, 0.13, 0.02, darkWood, bx, 0.46, 0.19);
    brace.rotation.z = rot;
    m.add(brace);
  }

  // 6. Штабель готовых струганых досок
  g_addPlankStack(m, -0.15, 0.33, darkWood, freshPlank);

  // 7. Запас кругляка на слегах справа + горка опилок с деревянной лопатой
  m.add(box(0.21, 0.02, 0.44, darkWood, 0.335, 0.038, -0.06, 0, "wood"));
  m.add(
    buildLogPile({
      length: 0.44,
      radius: 0.044,
      segments: 10,
      logs: Array.of(
        Array.of(0.285, 0.09, -0.06),
        Array.of(0.385, 0.09, -0.06),
        Array.of(0.335, 0.162, -0.06),
      ),
    }),
  );

  m.add(box(0.19, 0.05, 0.14, sawdust, 0.28, 0.053, 0.33, 0, "soil"));
  m.add(box(0.12, 0.035, 0.09, cutCream, 0.28, 0.09, 0.33, 0, "soil"));
  m.add(box(0.044, 0.06, 0.012, agedWood, 0.16, 0.062, 0.33));
  const shovel = box(0.015, 0.21, 0.015, weatheredTimber, 0.16, 0.165, 0.35);
  shovel.rotation.x = 0.24;
  m.add(shovel);

  return { group: m, rotor };
}

function buildRenaissanceWaterSawmill() {
  // Архитектура II эпохи (Ренессанс — открытый каменный машинный цоколь + сквозной навес с черепичной кровлей coppi и открытыми торцами)
  const m = new THREE.Group();
  const darkGround = 0x57534e;
  const darkWood = 0x451a03;
  const oakWood = 0x78350f;
  const warmTimber = 0x92400e;
  const freshPlank = 0xfef3c7;
  const cutCream = 0xfde68a;
  const sawdust = 0xd97706;
  const stone = 0x64748b;
  const darkStone = 0x475569;
  const travertine = 0xcbd5e1;
  const coppiTile = 0x9a3412;
  const coppiDark = 0x7c2d12;
  const bladeSteel = 0x94a3b8;
  const iron = 0x1e293b;
  const brass = 0xd97706;

  // 1. Площадка лесопильного двора
  m.add(box(0.88, 0.03, 0.88, darkGround, 0, 0.015, 0));

  // 2. Водовод-акведук и верхнебойное водяное колесо (слева, x = -0.33, z = -0.06)
  const wheelX = -0.33;
  const sawZ = -0.06; // единая ось передачи момента и движения пильной рамы
  const sawX = -0.02; // ось продольной подачи бревна через открытые торцы

  const waterSys = buildMillWaterSystem({
    wheelX,
    wheelZ: sawZ,
    wheelRadius: 0.145,
    wheelWidth: 0.088,
    wheelY: 0.185,
    axleLen: 0.34,
    axleCenterX: -0.19,
    flumeY: 0.355,
    stoneColor: stone,
    oakColor: oakWood,
    darkWood,
    timberColor: warmTimber,
  });
  m.add(waterSys.group);

  // 3. Каменный цоколь-фундамент лесопилки с открытым приямком трансмиссии (y = 0.03..0.15)
  const sx = 0.03;
  const sw = 0.44;
  const sd = 0.46;
  const deckY = 0.15;

  // Левая и правая каменные стенки цоколя (между ними на sawX — открытый сквозной приямок кривошипа)
  m.add(box(0.11, 0.12, sd, stone, sx - sw / 2 + 0.055, 0.09, sawZ));
  m.add(box(0.17, 0.12, sd, stone, sx + sw / 2 - 0.085, 0.09, sawZ));
  // Травертиновые карнизные плиты цоколя и подшипниковый камень вала
  m.add(
    box(0.12, 0.018, sd + 0.02, travertine, sx - sw / 2 + 0.055, deckY, sawZ),
  );
  m.add(
    box(0.18, 0.018, sd + 0.02, travertine, sx + sw / 2 - 0.085, deckY, sawZ),
  );
  m.add(box(0.06, 0.07, 0.08, travertine, -0.22, 0.185, sawZ));

  // Дно приямка с опилками и открытая кривошипно-шатунная передача на валу водяного колеса
  m.add(box(0.16, 0.016, sd - 0.02, sawdust, sawX, 0.042, sawZ));
  // Цевочное (зубчатое) колесо и кривошипный диск на главном валу внутри приямка
  const gearWheel = cyl(
    0.068,
    0.068,
    0.022,
    12,
    darkWood,
    sawX - 0.045,
    0.185,
    sawZ,
  );
  gearWheel.rotation.z = Math.PI / 2;
  m.add(gearWheel);
  const crankDisc = cyl(0.052, 0.052, 0.018, 12, iron, sawX, 0.185, sawZ);
  crankDisc.rotation.z = Math.PI / 2;
  m.add(crankDisc);
  // Шатун, соединяющий кривошип с нижней траверсой пильной рамы
  m.add(box(0.016, 0.14, 0.016, brass, sawX, 0.245, sawZ));

  // 4. Открытый стоечно-балочный навес с черепичной кровлей coppi и открытыми торцами
  const postH = 0.34;
  const roofBaseY = deckY + postH;
  const postXs = Array.of(sx - sw / 2 + 0.045, sx + sw / 2 - 0.045);
  const postZs = Array.of(sawZ - sd / 2 + 0.04, sawZ, sawZ + sd / 2 - 0.04);

  for (const px of postXs) {
    for (const pz of postZs) {
      m.add(box(0.044, 0.026, 0.044, darkStone, px, deckY + 0.018, pz));
      m.add(
        box(0.03, postH, 0.03, darkWood, px, deckY + postH / 2 + 0.008, pz),
      );
    }
    // Продольные верхние прогоны и подкосы
    m.add(box(0.034, 0.032, sd + 0.04, darkWood, px, roofBaseY - 0.008, sawZ));
    for (const bz of Array.of(sawZ - 0.13, sawZ + 0.13)) {
      const brace = box(0.02, 0.095, 0.02, oakWood, px, roofBaseY - 0.045, bz);
      brace.rotation.x = bz < sawZ ? 0.65 : -0.65;
      m.add(brace);
    }
  }
  // Поперечные затяжки стропил (высоко под коньком, оставляют торцы полностью открытыми для прохода бревна)
  for (const tz of Array.of(sawZ - sd / 2 + 0.04, sawZ + sd / 2 - 0.04)) {
    m.add(box(sw - 0.04, 0.026, 0.028, darkWood, sx, roofBaseY - 0.006, tz));
  }

  // Черепичная двускатная кровля coppi с открытыми торцами (withGable: false)
  m.add(
    buildCoppiRoof({
      w: sw + 0.1,
      h: 0.19,
      d: sd + 0.08,
      x: sx,
      y: roofBaseY + 0.005,
      z: sawZ,
      roofColor: coppiTile,
      ridgeColor: coppiDark,
      consoleColor: darkWood,
      withGable: false,
    }),
  );

  // 5. Вертикальная пильная рама (лесопильная гатера) по центру навеса (x = sawX, z = sawZ)
  for (const gx of Array.of(sawX - 0.078, sawX + 0.078)) {
    m.add(
      box(
        0.024,
        postH + 0.06,
        0.028,
        darkWood,
        gx,
        deckY + postH / 2 + 0.02,
        sawZ,
      ),
    );
  }
  // Подвижная рамка пилы с полотном и прижимным вальцом бревна
  m.add(box(0.145, 0.02, 0.024, oakWood, sawX, 0.42, sawZ));
  m.add(box(0.145, 0.02, 0.024, oakWood, sawX, 0.25, sawZ));
  m.add(box(0.014, 0.18, 0.018, warmTimber, sawX - 0.058, 0.335, sawZ));
  m.add(box(0.014, 0.18, 0.018, warmTimber, sawX + 0.058, 0.335, sawZ));
  m.add(box(0.016, 0.175, 0.006, bladeSteel, sawX, 0.335, sawZ));
  // 6. Сквозные направляющие лежни подачи через открытые торцы (сзади вход бревна, спереди выход досок)
  const trackStartZ = -0.38;
  const trackEndZ = 0.36;
  const trackLen = trackEndZ - trackStartZ;
  const trackMidZ = (trackStartZ + trackEndZ) / 2;
  for (let sz = trackStartZ + 0.03; sz <= trackEndZ - 0.02; sz += 0.07) {
    m.add(box(0.15, 0.016, 0.024, darkWood, sawX, 0.162, sz));
  }
  for (const rx of Array.of(sawX - 0.052, sawX + 0.052)) {
    m.add(box(0.018, 0.02, trackLen, oakWood, rx, 0.18, trackMidZ));
  }
  // Подающая каретка-салазки на лежнях (y = 0.198)
  m.add(box(0.136, 0.018, 0.56, darkWood, sawX, 0.198, -0.02));
  // Задняя часть ствола (ещё не распиленный кругляк, входящий в пилу с заднего открытого торца)
  const rawLog = cyl(0.048, 0.048, 0.28, 12, warmTimber, sawX, 0.252, -0.2);
  rawLog.rotation.x = Math.PI / 2;
  m.add(rawLog);
  const rawCore = cyl(0.038, 0.038, 0.286, 12, cutCream, sawX, 0.252, -0.2);
  rawCore.rotation.x = Math.PI / 2;
  m.add(rawCore);
  // Передняя часть ствола (уже распиленные 3 доски, выходящие из пилы в передний открытый торец!)
  for (const px of Array.of(sawX - 0.03, sawX, sawX + 0.03)) {
    m.add(box(0.022, 0.076, 0.28, freshPlank, px, 0.246, 0.09, 0, "wood"));
  }
  // 7. Справа спереди: штабель готовых строганых досок и запас брёвен
  g_addPlankStack(m, 0.24, 0.31, darkWood, freshPlank);
  m.add(box(0.16, 0.018, 0.22, darkWood, 0.34, 0.039, 0.04));
  m.add(
    buildLogPile({
      length: 0.21,
      radius: 0.028,
      segments: 8,
      barkColor: warmTimber,
      cutColor: cutCream,
      logs: Array.of(
        Array.of(0.305, 0.072, 0.04),
        Array.of(0.375, 0.072, 0.04),
        Array.of(0.34, 0.122, 0.04),
      ),
    }),
  );
  return { group: m, rotor: waterSys.rotor };
}
export function buildSawPit(g) {
  const med = buildMedievalSawPit();
  const ren = buildRenaissanceWaterSawmill();
  ren.group.visible = false;
  const rotor = new THREE.Group();
  rotor.position.set(0, 0, 0);
  rotor.userData.subRotors = Array.of(med.rotor, ren.rotor);
  g.add(rotor);
  g.userData.rotor = rotor;
  g.userData.rotorAxis = "x";
  g.add(med.group, ren.group);
  g.userData.eraModels = {
    medieval: med.group,
    renaissance: ren.group,
  };
  return 0.82;
}
