import * as THREE from "three";
import { box, cyl, cone, pitchedRoof } from "../meshPrimitives.js";

export function buildMedievalPierModel() {
  const pier = new THREE.Group();
  const darkWood = 0x451a03;
  const oakWood = 0x78350f;
  const warmTimber = 0x92400e;
  const deckWood = 0xb45309;
  const stoneGray = 0x64748b;
  const lightStone = 0x94a3b8;
  const lightWall = 0xfef3c7;
  const roofBlue = 0x1d4ed8;
  const roofDark = 0x1e3a8a;
  const iron = 0x1e293b;
  const brass = 0xd97706;

  // 1. Береговая каменная таможенная набережная с поребриком
  pier.add(box(0.88, 0.045, 0.48, stoneGray, 0, 0.0225, -0.22));
  pier.add(box(0.9, 0.018, 0.04, lightStone, 0, 0.052, 0.01));

  // 2. Таможенный фахверковый пакгауз на берегу (слева-сзади)
  const wx = -0.17;
  const wz = -0.24;
  pier.add(box(0.48, 0.05, 0.38, lightStone, wx, 0.068, wz));
  pier.add(box(0.46, 0.31, 0.36, lightWall, wx, 0.245, wz));
  pier.add(box(0.485, 0.028, 0.385, darkWood, wx, 0.245, wz));
  pier.add(box(0.485, 0.028, 0.385, darkWood, wx, 0.395, wz));

  for (const dx of [-0.39, -0.17, 0.05]) {
    for (const dz of [-0.41, -0.07]) {
      pier.add(box(0.03, 0.32, 0.03, darkWood, dx, 0.245, dz));
    }
  }

  // Двускатная синяя кровля с причелинами и загрузочным чердачным люком
  pier.add(pitchedRoof(0.54, 0.24, 0.42, roofBlue, wx, 0.41, wz));
  pier.add(box(0.034, 0.034, 0.44, darkWood, wx, 0.65, wz));

  for (const [sx, rot] of [
    [-0.14, 0.78],
    [0.14, -0.78],
  ]) {
    const barge = box(0.35, 0.022, 0.026, darkWood, wx + sx, 0.53, wz + 0.205);
    barge.rotation.z = rot;
    pier.add(barge);
  }

  // Чердачный люк с кран-балкой на фронтоне склада
  pier.add(box(0.11, 0.11, 0.024, darkWood, wx, 0.49, wz + 0.205));
  pier.add(box(0.086, 0.086, 0.028, oakWood, wx, 0.49, wz + 0.208));
  pier.add(box(0.028, 0.028, 0.14, darkWood, wx, 0.59, wz + 0.25));

  // Окованная дверь на берегу и окно со ставнями без крестов на правом торце
  pier.add(box(0.12, 0.21, 0.025, oakWood, wx, 0.195, -0.425));
  for (const hy of [0.15, 0.24]) {
    pier.add(box(0.1, 0.014, 0.028, iron, wx, hy, -0.427));
  }

  pier.add(box(0.024, 0.095, 0.095, darkWood, 0.062, 0.29, wz));
  pier.add(box(0.028, 0.072, 0.072, 0xfef08a, 0.065, 0.29, wz, 0xf59e0b));
  for (const sz of [-0.056, 0.056]) {
    pier.add(box(0.024, 0.082, 0.02, warmTimber, 0.064, 0.29, wz + sz));
  }

  // 3. Свайный деревянный пирс с диагональными схватками и дощатым настилом (до z = 2.28)
  const pileZs = [0.08, 0.61, 1.14, 1.67, 2.2];
  for (const dz of pileZs) {
    for (const dx of [-0.15, 0.15]) {
      pier.add(cyl(0.03, 0.036, 0.38, 8, darkWood, dx, -0.11, dz));
    }
    pier.add(box(0.38, 0.026, 0.032, oakWood, 0, 0.036, dz));
  }

  // Отбойные причальные сваи-палы вдоль правого борта (где швартуется когг)
  for (const dz of [1.3, 1.74, 2.16]) {
    pier.add(cyl(0.026, 0.03, 0.34, 8, warmTimber, 0.215, -0.02, dz));
  }

  // Дощатый настил и колесоотбойные брусья по краям пирса
  pier.add(box(0.4, 0.04, 2.28, deckWood, 0, 0.065, 1.09));
  pier.add(box(0.028, 0.03, 2.28, darkWood, -0.19, 0.095, 1.09));
  pier.add(box(0.028, 0.03, 2.28, darkWood, 0.19, 0.095, 1.09));

  // Причальные кнехты
  for (const dz of [1.36, 1.76, 2.14]) {
    pier.add(cyl(0.026, 0.03, 0.09, 8, darkWood, -0.16, 0.13, dz));
    pier.add(cyl(0.026, 0.03, 0.09, 8, darkWood, 0.16, 0.13, dz));
  }

  // Сигнальный портовый маяк-фонарь на самом краю пирса (z = 2.18)
  pier.add(box(0.03, 0.36, 0.03, darkWood, -0.15, 0.26, 2.18));
  pier.add(box(0.08, 0.018, 0.018, iron, -0.12, 0.43, 2.18));
  pier.add(box(0.048, 0.062, 0.048, 0xfef08a, -0.09, 0.385, 2.18, 0xf59e0b));

  // 4. Исторический средневековый портовый кран со ступальным колесом и шатром (справа на берегу)
  const cx = 0.24;
  const cz = -0.16;
  pier.add(box(0.24, 0.075, 0.24, oakWood, cx, 0.082, cz));
  pier.add(box(0.056, 0.48, 0.056, darkWood, cx, 0.34, cz));

  // Поворотный деревянный кожух-шатёр ступального колеса (как в средневековых портах Ганзы)
  pier.add(box(0.18, 0.22, 0.22, warmTimber, cx, 0.34, cz));
  pier.add(pitchedRoof(0.21, 0.11, 0.25, roofDark, cx, 0.45, cz));
  // Выступающее сбоку ступальное колесо крана
  const treadWheel = cyl(
    0.095,
    0.095,
    0.04,
    14,
    deckWood,
    cx + 0.102,
    0.33,
    cz,
  );
  treadWheel.rotation.z = Math.PI / 2;
  pier.add(treadWheel);
  const treadRim = cyl(0.105, 0.105, 0.02, 14, darkWood, cx + 0.102, 0.33, cz);
  treadRim.rotation.z = Math.PI / 2;
  pier.add(treadRim);

  // Стрела крана с укосиной, талями и подвешенным тюком товара
  const boom = box(0.042, 0.042, 0.44, oakWood, cx, 0.54, cz + 0.18);
  boom.rotation.x = -0.34;
  pier.add(boom);

  const strut = box(0.03, 0.03, 0.24, warmTimber, cx, 0.43, cz + 0.12);
  strut.rotation.x = -0.78;
  pier.add(strut);

  pier.add(box(0.012, 0.25, 0.012, iron, cx, 0.47, cz + 0.37));
  pier.add(box(0.11, 0.1, 0.11, brass, cx, 0.3, cz + 0.37));
  pier.add(box(0.118, 0.014, 0.118, darkWood, cx, 0.3, cz + 0.37));

  // 5. Купеческие товары на пирсе: бочки с обручами, рулоны сукна и мешки зерна
  for (const [bx, bz, col] of [
    [-0.1, 0.22, oakWood],
    [-0.1, 0.34, warmTimber],
  ]) {
    pier.add(cyl(0.042, 0.042, 0.11, 10, col, bx, 0.14, bz));
    pier.add(cyl(0.045, 0.045, 0.012, 10, iron, bx, 0.11, bz));
    pier.add(cyl(0.045, 0.045, 0.012, 10, iron, bx, 0.17, bz));
  }

  pier.add(cyl(0.04, 0.046, 0.1, 8, lightWall, -0.09, 0.135, 0.52));
  pier.add(cyl(0.043, 0.043, 0.012, 8, oakWood, -0.09, 0.16, 0.52));

  return pier;
}

export function buildIndustrialPierModel() {
  const pier = new THREE.Group();
  const stoneQuay = 0x475569;
  const stoneTrim = 0x94a3b8;
  const brick = 0x991b1b;
  const darkBrick = 0x7f1d1d;
  const iron = 0x1e293b;
  const steel = 0x334155;
  const brass = 0xd97706;
  const timber = 0x78350f;

  pier.add(box(0.9, 0.07, 0.52, stoneQuay, 0, 0.035, -0.2));
  pier.add(box(0.92, 0.025, 0.54, stoneTrim, 0, 0.075, -0.2));

  pier.add(box(0.54, 0.34, 0.4, brick, -0.15, 0.25, -0.22));
  for (const dx of [-0.4, -0.15, 0.1]) {
    pier.add(box(0.045, 0.35, 0.43, darkBrick, dx, 0.25, -0.22));
  }
  pier.add(pitchedRoof(0.6, 0.2, 0.46, steel, -0.15, 0.42, -0.22));
  pier.add(box(0.28, 0.06, 0.12, iron, -0.15, 0.62, -0.22));

  pier.add(box(0.18, 0.22, 0.025, iron, -0.15, 0.19, -0.425));
  pier.add(box(0.16, 0.02, 0.03, brass, -0.15, 0.28, -0.425));
  pier.add(box(0.1, 0.11, 0.025, 0xfef08a, 0.125, 0.27, -0.22, 0xf59e0b));

  for (const dz of [0.18, 0.68, 1.18, 1.66]) {
    pier.add(box(0.46, 0.38, 0.18, stoneQuay, 0, -0.11, dz));
  }
  pier.add(box(0.5, 0.07, 1.76, stoneQuay, 0, 0.075, 0.84));
  pier.add(box(0.52, 0.022, 1.78, stoneTrim, 0, 0.115, 0.84));

  for (const dz of [0.35, 0.85, 1.35, 1.65]) {
    pier.add(box(0.035, 0.24, 0.06, timber, 0.265, 0.02, dz));
    pier.add(cyl(0.024, 0.03, 0.08, 8, iron, 0.21, 0.16, dz));
    pier.add(cyl(0.032, 0.032, 0.015, 8, iron, 0.21, 0.2, dz));
  }

  for (const rx of [-0.14, 0.14]) {
    pier.add(box(0.018, 0.018, 1.64, iron, rx, 0.132, 0.86));
  }

  const craneZ = 0.78;
  for (const lx of [-0.14, 0.14]) {
    for (const lz of [craneZ - 0.13, craneZ + 0.13]) {
      pier.add(box(0.032, 0.26, 0.032, steel, lx, 0.26, lz));
    }
  }
  pier.add(box(0.34, 0.035, 0.32, iron, 0, 0.4, craneZ));
  pier.add(box(0.22, 0.16, 0.22, brick, -0.02, 0.495, craneZ - 0.02));
  pier.add(box(0.24, 0.02, 0.24, steel, -0.02, 0.58, craneZ - 0.02));
  pier.add(cyl(0.016, 0.02, 0.18, 8, iron, -0.08, 0.66, craneZ - 0.08));

  const boom = box(0.045, 0.045, 0.56, brass, 0.11, 0.64, craneZ + 0.18);
  boom.rotation.x = -0.52;
  boom.rotation.y = 0.42;
  pier.add(boom);

  pier.add(box(0.012, 0.26, 0.012, iron, 0.23, 0.62, craneZ + 0.38));
  pier.add(box(0.13, 0.11, 0.13, timber, 0.23, 0.45, craneZ + 0.38));

  pier.add(box(0.22, 0.07, 0.18, stoneTrim, 0.27, 0.12, -0.18));
  pier.add(box(0.18, 0.06, 0.14, 0x18181b, 0.27, 0.17, -0.18));

  pier.add(box(0.16, 0.06, 0.24, stoneTrim, -0.14, 0.16, 0.24));
  pier.add(box(0.14, 0.05, 0.2, timber, -0.14, 0.21, 0.24));

  return pier;
}

export function buildModernPierModel() {
  const pier = new THREE.Group();
  const concrete = 0x94a3b8;
  const deckSlab = 0xcbd5e1;
  const wallWhite = 0xf8fafc;
  const blueAccent = 0x0284c7;
  const steel = 0x334155;
  const iron = 0x0f172a;
  const craneYellow = 0xeab308;

  // 1. Железобетонная набережная с асфальтовой площадкой
  pier.add(box(0.92, 0.08, 0.54, concrete, 0, 0.04, -0.2));
  pier.add(box(0.88, 0.02, 0.5, 0x475569, 0, 0.085, -0.2));

  // 2. Бетонно-панельный портовый терминал-склад
  pier.add(box(0.56, 0.36, 0.4, wallWhite, -0.15, 0.27, -0.22));
  pier.add(box(0.58, 0.045, 0.42, blueAccent, -0.15, 0.44, -0.22));
  pier.add(pitchedRoof(0.6, 0.12, 0.44, steel, -0.15, 0.465, -0.22));

  // Роллетные ворота терминала и диспетчерское окно
  pier.add(box(0.2, 0.22, 0.025, steel, -0.15, 0.2, -0.425));
  pier.add(box(0.14, 0.1, 0.025, 0xbae6fd, 0.135, 0.32, -0.22, 0x38bdf8));

  // 3. Широкий железобетонный пирс на свайных ростверках (+Z)
  for (const dz of [0.18, 0.68, 1.18, 1.66]) {
    pier.add(box(0.5, 0.38, 0.16, concrete, 0, -0.11, dz));
  }
  pier.add(box(0.54, 0.08, 1.78, concrete, 0, 0.08, 0.84));
  pier.add(box(0.56, 0.022, 1.8, deckSlab, 0, 0.125, 0.84));

  // Резиновые швартовые отбойники и желтые кнехты
  for (const dz of [0.35, 0.85, 1.35, 1.65]) {
    pier.add(box(0.04, 0.22, 0.07, iron, 0.285, 0.03, dz));
    pier.add(cyl(0.024, 0.028, 0.08, 8, craneYellow, 0.23, 0.17, dz));
  }

  // Подкрановые пути на молу
  for (const rx of [-0.16, 0.16]) {
    pier.add(box(0.02, 0.018, 1.66, iron, rx, 0.142, 0.86));
  }
  // 4. Высокий электрический портальный кран (XX век)
  const craneZ = 0.82;
  for (const lx of [-0.16, 0.16]) {
    for (const lz of [craneZ - 0.14, craneZ + 0.14]) {
      pier.add(
        box(0.034, 0.32, 0.034, craneYellow, lx, 0.3, craneZ + (lz - craneZ)),
      );
    }
  }
  pier.add(box(0.38, 0.04, 0.34, steel, 0, 0.47, craneZ));
  pier.add(box(0.24, 0.17, 0.24, wallWhite, -0.02, 0.57, craneZ - 0.02));
  pier.add(box(0.11, 0.11, 0.1, 0xbae6fd, 0.08, 0.58, craneZ + 0.08, 0x38bdf8));
  // Длинная шарнирно-сочленённая стрела портального крана
  const boom = box(0.048, 0.048, 0.62, craneYellow, 0.12, 0.76, craneZ + 0.18);
  boom.rotation.x = -0.58;
  boom.rotation.y = 0.4;
  pier.add(boom);
  pier.add(box(0.012, 0.28, 0.012, iron, 0.25, 0.74, craneZ + 0.4));
  pier.add(box(0.14, 0.11, 0.16, blueAccent, 0.25, 0.56, craneZ + 0.4));
  // 5. Топливные резервуары бункеровки дизельных судов и мачта освещения на берегу
  for (const rz of [-0.28, -0.1]) {
    pier.add(cyl(0.075, 0.075, 0.22, 12, wallWhite, 0.31, 0.2, rz));
    pier.add(cyl(0.078, 0.078, 0.022, 12, blueAccent, 0.31, 0.26, rz));
  }
  pier.add(cyl(0.016, 0.022, 0.68, 8, steel, 0.38, 0.42, 0.04));
  pier.add(box(0.1, 0.03, 0.04, 0xfef08a, 0.35, 0.75, 0.04, 0xf59e0b));
  return pier;
}
export function buildFuturisticPierModel() {
  const pier = new THREE.Group();
  const concrete = 0x94a3b8;
  const wallWhite = 0xf8fafc;
  const steel = 0x334155;
  const darkHull = 0x0f172a;
  const hydroCyan = 0x38bdf8;
  const deepCyan = 0x0284c7;
  // 1. Композитно-бетонная набережная берегового терминала
  pier.add(box(0.92, 0.08, 0.54, concrete, 0, 0.04, -0.2));
  pier.add(box(0.9, 0.02, 0.52, wallWhite, 0, 0.085, -0.2));
  // 2. Автоматизированный логистический шлюз с панорамной ИИ-диспетчерской
  pier.add(box(0.58, 0.38, 0.42, wallWhite, -0.14, 0.28, -0.22));
  pier.add(box(0.6, 0.045, 0.44, hydroCyan, -0.14, 0.455, -0.22, deepCyan));
  pier.add(box(0.22, 0.24, 0.026, darkHull, -0.14, 0.21, -0.435));
  pier.add(box(0.18, 0.11, 0.026, 0xbae6fd, 0.155, 0.34, -0.22, hydroCyan));
  // 3. Обтекаемый композитный мол на магнитных опорах с неоновой направляющей
  for (const dz of [0.2, 0.72, 1.24, 1.72]) {
    pier.add(cyl(0.16, 0.2, 0.38, 16, steel, 0, -0.11, dz));
  }
  pier.add(box(0.56, 0.075, 1.84, wallWhite, 0, 0.08, 0.86));
  pier.add(box(0.03, 0.015, 1.8, hydroCyan, 0, 0.122, 0.86, deepCyan));
  for (const sx of [-0.265, 0.265]) {
    pier.add(box(0.025, 0.02, 1.82, hydroCyan, sx, 0.12, 0.86, deepCyan));
  }
  // 4. Автоматический портальный перегрузчик-мост (без кабины крановщика)
  const gantryZ = 0.92;
  for (const lx of [-0.23, 0.23]) {
    for (const lz of [gantryZ - 0.16, gantryZ + 0.16]) {
      pier.add(box(0.038, 0.56, 0.038, steel, lx, 0.39, lz));
    }
  }
  // Консольная балка портала, выходящая над бортом судна (+X)
  pier.add(box(0.92, 0.055, 0.36, wallWhite, 0.16, 0.68, gantryZ));
  pier.add(box(0.94, 0.024, 0.38, hydroCyan, 0.16, 0.715, gantryZ, deepCyan));
  // Магнитный захват с герметичной грузовой капсулой
  pier.add(box(0.18, 0.04, 0.24, darkHull, 0.42, 0.63, gantryZ));
  pier.add(box(0.14, 0.1, 0.2, hydroCyan, 0.42, 0.54, gantryZ, deepCyan));
  // 5. Водородные заправочные колонки на берегу и маяк наведения
  for (const rz of [-0.28, -0.08]) {
    pier.add(cyl(0.075, 0.075, 0.28, 16, wallWhite, 0.32, 0.23, rz));
    pier.add(cyl(0.08, 0.08, 0.025, 16, hydroCyan, 0.32, 0.31, rz, deepCyan));
  }
  pier.add(cyl(0.016, 0.024, 0.62, 12, steel, 0.36, 0.4, 0.1));
  pier.add(cyl(0.035, 0.035, 0.05, 12, hydroCyan, 0.36, 0.72, 0.1, deepCyan));
  return pier;
}
