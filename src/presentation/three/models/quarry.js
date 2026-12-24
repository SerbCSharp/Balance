import * as THREE from "three";
import { box, cyl, pitchedRoof } from "../meshPrimitives.js";

function buildMedievalQuarry() {
  const m = new THREE.Group();
  const darkWood = 0x451a03;
  const oakWood = 0x78350f;
  const warmTimber = 0x92400e;
  const plankGold = 0xb45309;
  const roofShingle = 0x7c2d12;
  const rockDark = 0x334155;
  const rockMid = 0x475569;
  const rockLight = 0x64748b;
  const limestone = 0xcbd5e1;
  const cutStone = 0xe2e8f0;
  const freshBlock = 0xf1f5f9;
  const iron = 0x1e293b;
  const brass = 0xd97706;

  // 1. Щебёночный двор выработки с дорожкой из каменной крошки (верх площадки на y = 0.03)
  m.add(box(0.88, 0.03, 0.88, 0x94a3b8, 0, 0.015, 0));
  m.add(box(0.76, 0.012, 0.62, 0x78716c, 0, 0.036, 0.08));

  // 2. U-образный скальный амфитеатр без пересечения и совпадения боковых граней
  // Задняя стена уступа (строго от y = 0.03 ступеньками вверх)
  m.add(box(0.84, 0.42, 0.24, rockLight, 0, 0.24, -0.3));
  m.add(box(0.6, 0.32, 0.2, rockMid, -0.1, 0.61, -0.32));
  m.add(box(0.36, 0.22, 0.16, rockDark, -0.18, 0.88, -0.34));

  // Левое скальное крыло (нижний ярус y = 0.03..0.35, верхний y = 0.35..0.55 с отступом по X и Z)
  m.add(box(0.22, 0.32, 0.26, rockMid, -0.31, 0.19, -0.05));
  m.add(box(0.16, 0.2, 0.2, rockDark, -0.32, 0.45, -0.08));

  // Правое скальное крыло (нижний ярус y = 0.03..0.31, верхний y = 0.31..0.49 с чётким отступом со всех сторон)
  m.add(box(0.22, 0.28, 0.24, rockLight, 0.31, 0.17, -0.06));
  m.add(box(0.16, 0.18, 0.18, rockMid, 0.3, 0.4, -0.09));

  // Открытый светлый пласт известняка внутри забоя (x = -0.20..+0.20, строго между крыльями)
  m.add(box(0.4, 0.29, 0.14, limestone, 0, 0.175, -0.11));
  m.add(box(0.34, 0.19, 0.12, cutStone, -0.02, 0.415, -0.16));

  // Глубокая подрубка (ниша) у подошвы пласта с дубовой крепью
  m.add(box(0.24, 0.16, 0.03, 0x0f172a, -0.06, 0.11, -0.03));
  for (const dx of [-0.18, 0.06]) {
    m.add(box(0.03, 0.23, 0.036, oakWood, dx, 0.145, -0.022));
  }
  m.add(box(0.3, 0.032, 0.042, warmTimber, -0.06, 0.26, -0.022));

  // Вертикальная трещина откола и ряд вбитых железных клиньев
  m.add(box(0.014, 0.22, 0.03, rockDark, 0.12, 0.175, -0.032));
  for (const wy of [0.1, 0.16, 0.22]) {
    m.add(box(0.028, 0.014, 0.038, iron, 0.12, wy, -0.02));
  }

  // Деревянные леса-подмости вдоль уступа (стойки строго до низа доски y = 0.35, без протыкания!)
  for (const lx of [-0.14, 0.14]) {
    m.add(box(0.024, 0.32, 0.024, darkWood, lx, 0.19, 0.01));
  }
  m.add(box(0.35, 0.02, 0.075, plankGold, 0, 0.36, 0.01));
  const ladder = box(0.075, 0.34, 0.016, oakWood, -0.16, 0.2, 0.055);
  ladder.rotation.x = -0.24;
  m.add(ladder);

  // 3. Исторический средневековый кран с большим ступальным («беличьим») колесом (справа)
  m.add(box(0.32, 0.05, 0.34, rockMid, 0.24, 0.055, 0.21));
  m.add(box(0.28, 0.03, 0.3, darkWood, 0.24, 0.095, 0.21));

  // Поворотная центральная мачта крана с подкосами и железными бугелями
  m.add(box(0.052, 0.78, 0.052, oakWood, 0.22, 0.48, 0.22));
  for (const hy of [0.24, 0.58, 0.8]) {
    m.add(box(0.064, 0.022, 0.064, iron, 0.22, hy, 0.22));
  }
  const backBrace = box(0.036, 0.44, 0.036, warmTimber, 0.22, 0.31, 0.11);
  backBrace.rotation.x = 0.4;
  m.add(backBrace);

  // Опорная козла-стойка для вала ступального колеса (снаружи справа)
  m.add(box(0.034, 0.32, 0.034, darkWood, 0.37, 0.26, 0.22));
  m.add(box(0.04, 0.03, 0.18, oakWood, 0.37, 0.43, 0.22));

  // Крупное двухободное ступальное колесо (вращается по X во время работы)
  const medRotor = new THREE.Group();
  medRotor.position.set(0.3, 0.29, 0.22);

  for (const ox of [-0.052, 0.052]) {
    const rim = cyl(0.145, 0.145, 0.018, 18, oakWood, ox, 0, 0);
    rim.rotation.z = Math.PI / 2;
    medRotor.add(rim);

    const innerRim = cyl(0.118, 0.118, 0.014, 18, warmTimber, ox, 0, 0);
    innerRim.rotation.z = Math.PI / 2;
    medRotor.add(innerRim);
  }
  for (let i = 0; i < 8; i++) {
    const spoke = new THREE.Group();
    spoke.rotation.x = (i * Math.PI) / 4;
    spoke.add(box(0.02, 0.28, 0.018, darkWood, 0, 0, 0));
    spoke.add(box(0.105, 0.016, 0.028, plankGold, 0, 0.135, 0));
    medRotor.add(spoke);
  }
  const axle = cyl(0.024, 0.024, 0.18, 10, iron, 0, 0, 0);
  axle.rotation.z = Math.PI / 2;
  medRotor.add(axle);

  m.add(medRotor);

  // Укосина и стрела крана с полиспастом, поднимающая квадр из забоя
  const boom = box(0.44, 0.044, 0.044, oakWood, 0.08, 0.72, 0.2);
  boom.rotation.z = 0.38;
  boom.rotation.y = 0.18;
  m.add(boom);

  const jibStrut = box(0.24, 0.032, 0.032, warmTimber, 0.13, 0.57, 0.21);
  jibStrut.rotation.z = 0.88;
  jibStrut.rotation.y = 0.18;
  m.add(jibStrut);

  const guyRope = box(0.36, 0.012, 0.012, iron, 0.07, 0.82, 0.2);
  guyRope.rotation.z = 0.12;
  guyRope.rotation.y = 0.18;
  m.add(guyRope);

  // Трос, железные клещи-захваты и подвешенный тёсаный блок известняка
  m.add(box(0.014, 0.28, 0.014, iron, -0.07, 0.53, 0.17));
  m.add(box(0.16, 0.022, 0.032, iron, -0.07, 0.4, 0.17));
  m.add(box(0.14, 0.12, 0.14, cutStone, -0.07, 0.33, 0.17));

  // 4. Навес каменотёса + походный горн для закалки зубил и клиньев (слева спереди)
  m.add(box(0.28, 0.03, 0.26, rockLight, -0.27, 0.055, 0.25));
  for (const dx of [-0.39, -0.15]) {
    for (const dz of [0.13, 0.37]) {
      m.add(box(0.028, 0.28, 0.028, darkWood, dx, 0.21, dz));
    }
  }
  m.add(box(0.26, 0.22, 0.02, warmTimber, -0.27, 0.18, 0.13));
  m.add(pitchedRoof(0.32, 0.13, 0.3, roofShingle, -0.27, 0.35, 0.25));
  m.add(box(0.028, 0.028, 0.32, darkWood, -0.27, 0.48, 0.25));

  // Верстак каменотёса с тёсаным блоком, деревянной киянкой и латунным угольником
  m.add(box(0.19, 0.075, 0.13, oakWood, -0.28, 0.105, 0.28));
  m.add(box(0.13, 0.08, 0.1, limestone, -0.28, 0.182, 0.28));
  m.add(box(0.055, 0.016, 0.016, oakWood, -0.25, 0.23, 0.3));
  m.add(box(0.024, 0.032, 0.028, brass, -0.22, 0.236, 0.3));

  // Полевой горн кузнеца-инструментальщика и кадка закалки (у края навеса)
  m.add(box(0.11, 0.12, 0.11, rockDark, -0.17, 0.13, 0.19));
  m.add(box(0.07, 0.035, 0.07, 0xf97316, -0.17, 0.207, 0.19, 0xef4444));
  m.add(cyl(0.038, 0.035, 0.085, 8, oakWood, -0.18, 0.112, 0.34));
  m.add(cyl(0.032, 0.032, 0.008, 8, 0x0ea5e9, -0.18, 0.158, 0.34));

  // 5. Деревянная волокуша (сани) на брёвнах-катках и штабель квадров (по центру спереди)
  for (const rz of [0.31, 0.37, 0.43]) {
    const roller = cyl(0.016, 0.016, 0.28, 8, oakWood, -0.01, 0.056, rz);
    roller.rotation.z = Math.PI / 2;
    m.add(roller);
  }
  for (const sz of [0.32, 0.41]) {
    m.add(box(0.26, 0.022, 0.024, darkWood, -0.01, 0.082, sz));
  }
  m.add(box(0.115, 0.085, 0.14, limestone, -0.075, 0.135, 0.365));
  m.add(box(0.115, 0.085, 0.14, cutStone, 0.055, 0.135, 0.365));
  m.add(box(0.13, 0.08, 0.13, freshBlock, -0.01, 0.217, 0.365));

  // Отвал каменной крошки и обломков у основания забоя
  m.add(box(0.16, 0.05, 0.11, rockLight, -0.14, 0.065, 0.04));
  m.add(box(0.1, 0.04, 0.08, limestone, -0.13, 0.11, 0.04));

  return { group: m, rotor: medRotor };
}

function buildIndustrialQuarry() {
  const m = new THREE.Group();
  const iron = 0x1e293b;
  const steel = 0x475569;
  const brick = 0x991b1b;
  const brass = 0xd97706;

  m.add(box(0.88, 0.03, 0.88, 0x94a3b8, 0, 0.015, 0));

  m.add(box(0.84, 0.42, 0.48, 0x64748b, 0, 0.22, -0.18));
  m.add(box(0.58, 0.34, 0.36, 0x475569, -0.12, 0.54, -0.22));
  m.add(box(0.36, 0.26, 0.28, 0x334155, -0.2, 0.78, -0.24));
  m.add(box(0.38, 0.28, 0.3, 0x64748b, 0.2, 0.48, -0.2));

  m.add(box(0.46, 0.34, 0.08, 0xcbd5e1, -0.04, 0.2, 0.05));
  m.add(box(0.3, 0.22, 0.07, 0xe2e8f0, -0.08, 0.44, -0.02));

  m.add(box(0.3, 0.05, 0.3, iron, 0.25, 0.045, 0.22));
  m.add(box(0.22, 0.18, 0.2, brick, 0.28, 0.15, 0.24));
  m.add(pitchedRoof(0.25, 0.08, 0.23, steel, 0.28, 0.24, 0.24));
  m.add(cyl(0.022, 0.026, 0.28, 8, iron, 0.34, 0.4, 0.28));

  m.add(box(0.045, 0.72, 0.045, steel, 0.21, 0.38, 0.16));
  const boom = box(0.42, 0.04, 0.04, brass, 0.08, 0.66, 0.18);
  boom.rotation.z = 0.38;
  m.add(boom);

  m.add(box(0.014, 0.26, 0.014, iron, -0.07, 0.46, 0.19));
  m.add(box(0.14, 0.12, 0.14, 0xe2e8f0, -0.07, 0.28, 0.19));

  for (let z = 0.12; z <= 0.4; z += 0.07) {
    m.add(box(0.22, 0.014, 0.022, 0x451a03, -0.25, 0.032, z));
  }
  m.add(box(0.018, 0.018, 0.34, 0x94a3b8, -0.31, 0.045, 0.26));
  m.add(box(0.018, 0.018, 0.34, 0x94a3b8, -0.19, 0.045, 0.26));

  m.add(box(0.16, 0.04, 0.2, steel, -0.25, 0.08, 0.28));
  m.add(box(0.13, 0.1, 0.15, 0xcbd5e1, -0.25, 0.15, 0.28));

  m.add(box(0.24, 0.025, 0.18, 0x78350f, -0.01, 0.04, 0.35));
  m.add(box(0.1, 0.09, 0.14, 0xcbd5e1, -0.06, 0.095, 0.35));
  m.add(box(0.1, 0.09, 0.14, 0xe2e8f0, 0.05, 0.095, 0.35));
  m.add(box(0.12, 0.08, 0.13, 0xf1f5f9, -0.01, 0.18, 0.35));

  return m;
}

function buildModernQuarry() {
  const m = new THREE.Group();
  const iron = 0x1e293b;
  const steel = 0x334155;
  const wallWhite = 0xf8fafc;
  const craneYellow = 0xeab308;
  const accentBlue = 0x0284c7;

  // 1. Бетонно-щебёночная площадка электрифицированного карьера
  m.add(box(0.88, 0.03, 0.88, 0x94a3b8, 0, 0.015, 0));

  // 2. Уступчатый скальный массив со свежим срезом известняка
  m.add(box(0.84, 0.42, 0.48, 0x64748b, 0, 0.22, -0.18));
  m.add(box(0.58, 0.34, 0.36, 0x475569, -0.12, 0.54, -0.22));
  m.add(box(0.36, 0.26, 0.28, 0x334155, -0.2, 0.78, -0.24));
  m.add(box(0.38, 0.28, 0.3, 0x64748b, 0.2, 0.48, -0.2));

  m.add(box(0.46, 0.34, 0.08, 0xcbd5e1, -0.04, 0.2, 0.05));
  m.add(box(0.3, 0.22, 0.07, 0xe2e8f0, -0.08, 0.44, -0.02));

  // 3. Электрический башенно-стреловой кран с противовесом и кабиной (справа)
  m.add(box(0.3, 0.05, 0.3, steel, 0.25, 0.045, 0.22));
  m.add(box(0.05, 0.74, 0.05, craneYellow, 0.23, 0.39, 0.18));
  // Остеклённая кабина крановщика и противовес
  m.add(box(0.11, 0.11, 0.11, 0xbae6fd, 0.18, 0.68, 0.23, 0x38bdf8));
  m.add(box(0.14, 0.08, 0.09, iron, 0.34, 0.74, 0.18));

  const boom = box(0.46, 0.042, 0.042, craneYellow, 0.06, 0.74, 0.18);
  boom.rotation.z = 0.22;
  m.add(boom);
  // Трос и крупный пиленый блок камня
  m.add(box(0.014, 0.36, 0.014, iron, -0.11, 0.52, 0.18));
  m.add(box(0.15, 0.13, 0.15, 0xe2e8f0, -0.11, 0.28, 0.18));
  // 4. Трансформаторная будка и электродробилка щебня с конвейером (слева спереди)
  m.add(box(0.2, 0.2, 0.18, wallWhite, -0.28, 0.12, 0.16));
  m.add(box(0.22, 0.03, 0.2, accentBlue, -0.28, 0.22, 0.16));
  const conveyor = box(0.07, 0.045, 0.28, steel, -0.26, 0.14, 0.32);
  conveyor.rotation.x = 0.36;
  m.add(conveyor);
  // 5. Аккуратные паллеты пиленого камня по центру спереди
  m.add(box(0.26, 0.025, 0.18, steel, 0.02, 0.04, 0.35));
  m.add(box(0.11, 0.09, 0.14, 0xcbd5e1, -0.04, 0.095, 0.35));
  m.add(box(0.11, 0.09, 0.14, 0xe2e8f0, 0.08, 0.095, 0.35));
  m.add(box(0.13, 0.08, 0.13, 0xf1f5f9, 0.02, 0.18, 0.35));
  return m;
}
export function buildQuarry(g) {
  const med = buildMedievalQuarry();
  const industrial = buildIndustrialQuarry();
  const modern = buildModernQuarry();
  industrial.visible = false;
  modern.visible = false;
  g.add(med.group, industrial, modern);
  g.userData.rotor = med.rotor;
  g.userData.rotorAxis = "x";
  g.userData.eraModels = {
    medieval: med.group,
    industrial,
    modern,
  };
  g.userData.eraChimneys = {
    medieval: [],
    industrial: [{ x: 0.34, y: 0.56, z: 0.28, color: "dark", scale: 0.55 }],
    modern: [],
  };
  g.userData.chimneys = g.userData.eraChimneys.medieval;
  return 0.94;
}
