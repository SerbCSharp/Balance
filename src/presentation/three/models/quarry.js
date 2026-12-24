import * as THREE from "three";
import { box, cyl, pitchedRoof } from "../meshPrimitives.js";

function buildMedievalQuarry() {
  const m = new THREE.Group();
  const rockDark = 0x475569;
  const rockMid = 0x64748b;
  const rockLight = 0x94a3b8;
  const blockPale = 0xcbd5e1;
  const darkWood = 0x451a03;
  const oakWood = 0x78350f;
  const warmTimber = 0x92400e;
  const plankGold = 0xb45309;
  const iron = 0x1e293b;

  // 1. Щебёночный двор каменоломни
  m.add(box(0.88, 0.03, 0.88, rockMid, 0, 0.015, 0));
  m.add(box(0.76, 0.01, 0.56, rockDark, 0, 0.034, 0.12));

  // 2. U-образный скальный разрез с выломанным уступом
  m.add(box(0.84, 0.42, 0.24, rockMid, 0, 0.24, -0.3));
  m.add(box(0.62, 0.34, 0.2, rockLight, -0.1, 0.62, -0.32));
  m.add(box(0.38, 0.24, 0.16, rockDark, -0.18, 0.9, -0.34));

  // Левое и правое скальные крылья
  m.add(box(0.22, 0.34, 0.26, rockDark, -0.31, 0.2, -0.05));
  m.add(box(0.16, 0.22, 0.2, rockMid, -0.32, 0.48, -0.08));

  m.add(box(0.22, 0.3, 0.24, rockLight, 0.31, 0.18, -0.06));
  m.add(box(0.16, 0.2, 0.18, rockMid, 0.3, 0.42, -0.09));

  // Отколотый нижний уступ и клинья раскола породы
  m.add(box(0.36, 0.2, 0.16, blockPale, 0.02, 0.13, -0.14));
  for (const wx of [-0.08, 0.02, 0.12]) {
    m.add(box(0.016, 0.035, 0.018, iron, wx, 0.245, -0.14));
  }

  // 3. Деревянный кран-тренога с полиспастом, лебёдкой и подвешенным блоком (по центру)
  const apexX = 0.03;
  const apexY = 0.72;
  const apexZ = 0.02;

  for (const [lx, lz, rx, rz] of [
    [-0.14, -0.12, -0.22, -0.24],
    [0.19, -0.1, -0.18, 0.25],
    [0.02, 0.2, 0.28, -0.02],
  ]) {
    const leg = box(0.03, 0.74, 0.03, darkWood, lx, 0.37, lz);
    leg.rotation.x = rx;
    leg.rotation.z = rz;
    m.add(leg);
  }

  m.add(box(0.085, 0.055, 0.085, oakWood, apexX, apexY, apexZ));
  m.add(box(0.092, 0.016, 0.092, iron, apexX, apexY, apexZ));

  // Живой ворот лебёдки на ноге треноги (medRotor)
  const medRotor = new THREE.Group();
  medRotor.position.set(0.025, 0.24, 0.14);
  const drum = cyl(0.024, 0.024, 0.14, 10, oakWood, 0, 0, 0);
  drum.rotation.z = Math.PI / 2;
  medRotor.add(drum);
  const ropeCoil = cyl(0.03, 0.03, 0.06, 10, warmTimber, 0, 0, 0);
  ropeCoil.rotation.z = Math.PI / 2;
  medRotor.add(ropeCoil);
  medRotor.add(box(0.014, 0.08, 0.014, iron, 0.085, 0.025, 0));
  medRotor.add(box(0.04, 0.014, 0.014, warmTimber, 0.105, 0.06, 0));
  m.add(medRotor);

  // Трос полиспаста и висящий тёсаный каменный блок
  m.add(box(0.012, 0.38, 0.012, iron, apexX, 0.51, apexZ));
  m.add(box(0.15, 0.11, 0.13, blockPale, apexX, 0.29, apexZ));
  m.add(box(0.16, 0.014, 0.14, iron, apexX, 0.29, apexZ));

  // 4. Навес каменотёсов с верстаком, молотами и бочкой (слева спереди)
  for (const dx of [-0.39, -0.17]) {
    for (const dz of [0.14, 0.38]) {
      m.add(box(0.028, 0.28, 0.028, darkWood, dx, 0.18, dz));
    }
  }
  m.add(pitchedRoof(0.28, 0.11, 0.3, plankGold, -0.28, 0.32, 0.26));
  m.add(box(0.026, 0.026, 0.32, darkWood, -0.28, 0.43, 0.26));

  m.add(box(0.18, 0.08, 0.15, oakWood, -0.28, 0.08, 0.26));
  m.add(box(0.13, 0.06, 0.1, rockLight, -0.28, 0.15, 0.26));

  m.add(cyl(0.036, 0.034, 0.095, 8, warmTimber, -0.14, 0.082, 0.35));
  m.add(cyl(0.038, 0.038, 0.01, 8, iron, -0.14, 0.11, 0.35));

  // 5. Штабель готовых тёсаных каменных блоков на деревянных слегах (справа спереди)
  m.add(box(0.28, 0.024, 0.2, darkWood, 0.25, 0.052, 0.28));
  for (const [bx, by, bz, w, h, d, col] of [
    [0.18, 0.098, 0.23, 0.12, 0.068, 0.085, blockPale],
    [0.32, 0.098, 0.23, 0.12, 0.068, 0.085, rockLight],
    [0.18, 0.098, 0.33, 0.12, 0.068, 0.085, rockLight],
    [0.32, 0.098, 0.33, 0.12, 0.068, 0.085, blockPale],
    [0.21, 0.162, 0.28, 0.11, 0.06, 0.12, blockPale],
    [0.31, 0.162, 0.28, 0.09, 0.06, 0.12, rockLight],
  ]) {
    m.add(box(w, h, d, col, bx, by, bz));
  }

  return { group: m, rotor: medRotor };
}

function buildIndustrialQuarry() {
  // Стадия II эпохи (Ренессанс — Мраморно-известняковый карьер и артель каменотёсов XVI века)
  const m = new THREE.Group();
  const rockDark = 0x475569;
  const rockMid = 0x64748b;
  const rockLight = 0x94a3b8;
  const marblePale = 0xe2e8f0;
  const marbleWhite = 0xf8fafc;
  const darkWood = 0x451a03;
  const oakWood = 0x78350f;
  const warmTimber = 0x92400e;
  const roofTerracotta = 0xb91c1c;
  const iron = 0x1e293b;
  const brass = 0xd97706;

  // 1. Выровненный каменный двор карьера с поребриком
  m.add(box(0.88, 0.03, 0.88, rockMid, 0, 0.015, 0));
  m.add(box(0.78, 0.01, 0.62, rockDark, 0, 0.034, 0.1));

  // 2. Террасный уступ светлого каррарского мрамора и известняка (без совпадения задних и левых граней)
  m.add(box(0.84, 0.44, 0.24, rockMid, 0, 0.25, -0.3));
  m.add(box(0.6, 0.36, 0.18, marblePale, -0.09, 0.64, -0.315));
  m.add(box(0.36, 0.26, 0.14, rockLight, -0.17, 0.93, -0.325));

  // Боковые уступы породы с чётким смещением по X и Z
  m.add(box(0.21, 0.36, 0.25, rockDark, -0.305, 0.21, -0.045));
  m.add(box(0.15, 0.24, 0.18, marblePale, -0.315, 0.5, -0.075));

  m.add(box(0.21, 0.32, 0.23, marblePale, 0.305, 0.19, -0.055));
  m.add(box(0.15, 0.22, 0.17, rockLight, 0.295, 0.44, -0.085));

  // Выкалываемый мраморный монолит с латунными и железными клиньями
  m.add(box(0.36, 0.22, 0.16, marbleWhite, -0.04, 0.14, -0.13));
  for (const wx of [-0.14, -0.04, 0.06]) {
    m.add(box(0.018, 0.04, 0.02, brass, wx, 0.265, -0.13));
  }

  // 3. Ренессансный поворотный кран-деррик с укосиной и тяговым колесом-воротом (справа в центре)
  const cx = 0.15;
  const cz = -0.02;

  // Каменный постамент крана и вертикальная мачта с укосинами
  m.add(box(0.18, 0.08, 0.18, rockLight, cx, 0.075, cz));
  m.add(box(0.048, 0.66, 0.048, darkWood, cx, 0.43, cz));

  const backLeg = box(0.032, 0.54, 0.032, oakWood, cx + 0.1, 0.36, cz - 0.1);
  backLeg.rotation.x = 0.36;
  backLeg.rotation.z = -0.34;
  m.add(backLeg);

  // Поворотная стрела крана с подкосом и подвешенным мраморным блоком
  const boom = box(0.036, 0.036, 0.36, oakWood, cx - 0.08, 0.72, cz + 0.08);
  boom.rotation.y = -0.62;
  boom.rotation.x = -0.22;
  m.add(boom);

  const strut = box(0.026, 0.026, 0.24, warmTimber, cx - 0.05, 0.58, cz + 0.05);
  strut.rotation.y = -0.62;
  strut.rotation.x = -0.78;
  m.add(strut);

  // Трос и подвешенный мраморный квадр
  const loadX = cx - 0.17;
  const loadZ = cz + 0.16;
  m.add(box(0.012, 0.36, 0.012, iron, loadX, 0.55, loadZ));
  m.add(box(0.14, 0.11, 0.12, marbleWhite, loadX, 0.32, loadZ));
  m.add(box(0.15, 0.014, 0.13, brass, loadX, 0.32, loadZ));

  // Живой приводной ворот крана с большим спицованным колесом (indRotor)
  const indRotor = new THREE.Group();
  indRotor.position.set(cx + 0.06, 0.28, cz + 0.04);
  const rim = cyl(0.11, 0.11, 0.022, 14, oakWood, 0, 0, 0);
  rim.rotation.z = Math.PI / 2;
  indRotor.add(rim);
  indRotor.add(box(0.016, 0.21, 0.016, darkWood, 0, 0, 0));
  indRotor.add(box(0.016, 0.016, 0.21, darkWood, 0, 0, 0));
  m.add(indRotor);

  // 4. Ренессансная мастерская резчиков по камню с терракотовой крышей (слева спереди)
  for (const dx of [-0.39, -0.17]) {
    for (const dz of [0.14, 0.38]) {
      m.add(box(0.032, 0.29, 0.032, rockLight, dx, 0.185, dz));
    }
  }
  m.add(pitchedRoof(0.28, 0.11, 0.3, roofTerracotta, -0.28, 0.33, 0.26));
  m.add(box(0.026, 0.026, 0.32, darkWood, -0.28, 0.44, 0.26));

  // Верстак резчика и выточенная мраморная колонна на столе
  m.add(box(0.18, 0.085, 0.15, oakWood, -0.28, 0.082, 0.26));
  const carvedCol = cyl(
    0.028,
    0.034,
    0.14,
    12,
    marbleWhite,
    -0.28,
    0.155,
    0.26,
  );
  carvedCol.rotation.z = Math.PI / 2;
  m.add(carvedCol);

  // Дубовая кадка закалки резцов с водой
  m.add(cyl(0.036, 0.034, 0.095, 8, warmTimber, -0.13, 0.082, 0.35));
  m.add(cyl(0.038, 0.038, 0.01, 8, iron, -0.13, 0.11, 0.35));

  // 5. Штабель тёсаных мраморных блоков (справа спереди, без совпадения граней)
  m.add(box(0.29, 0.024, 0.21, darkWood, 0.25, 0.052, 0.28));
  for (const [bx, by, bz, w, h, d, col] of [
    [0.175, 0.098, 0.228, 0.118, 0.068, 0.082, marbleWhite],
    [0.325, 0.098, 0.228, 0.118, 0.068, 0.082, marblePale],
    [0.175, 0.098, 0.332, 0.118, 0.068, 0.082, marblePale],
    [0.325, 0.098, 0.332, 0.118, 0.068, 0.082, marbleWhite],
    [0.25, 0.163, 0.28, 0.16, 0.06, 0.12, marbleWhite],
  ]) {
    m.add(box(w, h, d, col, bx, by, bz));
  }


  return { group: m, rotor: indRotor };
}

function buildModernQuarry() {
  const m = new THREE.Group();
  const rockDark = 0x334155;
  const rockMid = 0x475569;
  const rockLight = 0x64748b;
  const steel = 0x334155;
  const iron = 0x1e293b;
  const catYellow = 0xeab308;
  const darkYellow = 0xca8a04;
  const wallWhite = 0xf8fafc;

  // 1. Карьерный щебёночный разрез
  m.add(box(0.88, 0.03, 0.88, rockMid, 0, 0.015, 0));

  // 2. Широкий многоуровневый скальный борт карьера
  m.add(box(0.86, 0.46, 0.44, rockMid, 0, 0.24, -0.2));
  m.add(box(0.62, 0.36, 0.32, rockLight, -0.1, 0.62, -0.24));
  m.add(box(0.38, 0.26, 0.24, rockDark, -0.18, 0.88, -0.26));

  // 3. Гидравлический карьерный экскаватор с поворотной стрелой и ковшом (слева в центре)
  m.add(box(0.18, 0.04, 0.22, iron, -0.18, 0.05, 0.12));
  m.add(box(0.16, 0.1, 0.18, catYellow, -0.18, 0.12, 0.12));
  m.add(box(0.07, 0.08, 0.08, 0xbae6fd, -0.22, 0.16, 0.15, 0x38bdf8));

  const mainBoom = box(0.042, 0.048, 0.28, darkYellow, -0.14, 0.25, 0.03);
  mainBoom.rotation.x = -0.68;
  m.add(mainBoom);

  const stick = box(0.034, 0.036, 0.2, catYellow, -0.14, 0.27, -0.11);
  stick.rotation.x = 0.85;
  m.add(stick);

  // Зубчатый ковш экскаватора у забоя
  m.add(box(0.09, 0.075, 0.09, iron, -0.14, 0.16, -0.16));

  // 4. Карьерный самосвал с поднятым кузовом под погрузкой (справа в центре)
  m.add(box(0.16, 0.035, 0.3, iron, 0.16, 0.065, 0.18));
  m.add(box(0.16, 0.09, 0.09, catYellow, 0.16, 0.12, 0.27));
  m.add(box(0.14, 0.04, 0.015, 0xbae6fd, 0.16, 0.135, 0.316, 0x38bdf8));

  m.add(box(0.18, 0.09, 0.19, darkYellow, 0.16, 0.13, 0.12));
  m.add(box(0.15, 0.05, 0.15, rockLight, 0.16, 0.185, 0.12));
  for (const dx of [-0.085, 0.085]) {
    for (const dz of [0.09, 0.26]) {
      const tire = cyl(0.042, 0.042, 0.026, 10, iron, 0.16 + dx, 0.052, dz);
      tire.rotation.z = Math.PI / 2;
      m.add(tire);
    }
  }
  // 5. Диспетчерский пункт и склад готовых плит (слева спереди)
  m.add(box(0.22, 0.16, 0.18, wallWhite, -0.28, 0.11, 0.31));
  m.add(box(0.24, 0.022, 0.2, 0x0284c7, -0.28, 0.2, 0.31));
  m.add(box(0.1, 0.06, 0.015, 0xbae6fd, -0.28, 0.13, 0.402, 0x38bdf8));
  return m;
}
export function buildQuarry(g) {
  const med = buildMedievalQuarry();
  const ind = buildIndustrialQuarry();
  const modern = buildModernQuarry();
  ind.group.visible = false;
  modern.visible = false;
  const rotor = new THREE.Group();
  rotor.position.set(0, 0, 0);
  rotor.userData.subRotors = Array.of(med.rotor, ind.rotor);
  g.add(rotor);
  g.userData.rotor = rotor;
  g.userData.rotorAxis = "x";
  g.add(med.group, ind.group, modern);
  g.userData.eraModels = {
    medieval: med.group,
    industrial: ind.group,
    modern,
  };
  return 1.02;
}
