import * as THREE from "three";
import { box, cyl } from "../../meshPrimitives.js";
import { buildLogPile } from "../../prefabs/era1Prefabs.js";
import {
  buildMillWaterSystem,
  buildCoppiRoof,
} from "../../prefabs/era2Prefabs.js";
import { addSawPitPlankStack } from "./sawPitMedieval.js";

export function buildWaterSawmill() {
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
  const sawZ = -0.06;
  const sawX = -0.02;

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

  m.add(box(0.11, 0.12, sd, stone, sx - sw / 2 + 0.055, 0.09, sawZ));
  m.add(box(0.17, 0.12, sd, stone, sx + sw / 2 - 0.085, 0.09, sawZ));
  m.add(
    box(0.12, 0.018, sd + 0.02, travertine, sx - sw / 2 + 0.055, deckY, sawZ),
  );
  m.add(
    box(0.18, 0.018, sd + 0.02, travertine, sx + sw / 2 - 0.085, deckY, sawZ),
  );
  m.add(box(0.06, 0.07, 0.08, travertine, -0.22, 0.185, sawZ));

  // Дно приямка с опилками и открытая кривошипно-шатунная передача на валу водяного колеса
  m.add(box(0.16, 0.016, sd - 0.02, sawdust, sawX, 0.042, sawZ));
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
    m.add(box(0.034, 0.032, sd + 0.04, darkWood, px, roofBaseY - 0.008, sawZ));
    for (const bz of Array.of(sawZ - 0.13, sawZ + 0.13)) {
      const brace = box(0.02, 0.095, 0.02, oakWood, px, roofBaseY - 0.045, bz);
      brace.rotation.x = bz < sawZ ? 0.65 : -0.65;
      m.add(brace);
    }
  }
  for (const tz of Array.of(sawZ - sd / 2 + 0.04, sawZ + sd / 2 - 0.04)) {
    m.add(box(sw - 0.04, 0.026, 0.028, darkWood, sx, roofBaseY - 0.006, tz));
  }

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

  // 5. Вертикальная пильная рама (лесопильная гатера) по центру навеса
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
  m.add(box(0.145, 0.02, 0.024, oakWood, sawX, 0.42, sawZ));
  m.add(box(0.145, 0.02, 0.024, oakWood, sawX, 0.25, sawZ));
  m.add(box(0.014, 0.18, 0.018, warmTimber, sawX - 0.058, 0.335, sawZ));
  m.add(box(0.014, 0.18, 0.018, warmTimber, sawX + 0.058, 0.335, sawZ));
  m.add(box(0.016, 0.175, 0.006, bladeSteel, sawX, 0.335, sawZ));

  // 6. Сквозные направляющие лежни подачи через открытые торцы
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
  m.add(box(0.136, 0.018, 0.56, darkWood, sawX, 0.198, -0.02));

  const rawLog = cyl(0.048, 0.048, 0.28, 12, warmTimber, sawX, 0.252, -0.2);
  rawLog.rotation.x = Math.PI / 2;
  m.add(rawLog);
  const rawCore = cyl(0.038, 0.038, 0.286, 12, cutCream, sawX, 0.252, -0.2);
  rawCore.rotation.x = Math.PI / 2;
  m.add(rawCore);

  for (const px of Array.of(sawX - 0.03, sawX, sawX + 0.03)) {
    m.add(box(0.022, 0.076, 0.28, freshPlank, px, 0.246, 0.09, 0, "wood"));
  }

  // 7. Справа спереди: штабель готовых строганых досок и запас брёвен
  addSawPitPlankStack(m, 0.24, 0.31, darkWood, freshPlank);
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
