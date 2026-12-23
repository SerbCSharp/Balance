import * as THREE from "three";
import { box, cyl, cone, pitchedRoof } from "../meshPrimitives.js";

function buildMedievalSandQuarry() {
  const m = new THREE.Group();
  const beam = 0x451a03;
  const oak = 0x78350f;
  const plank = 0x92400e;
  const sandBank = 0xeab308;
  const sandMid = 0xfacc15;
  const quartzSand = 0xfef9c3;

  // 1. Песчаная площадка выработки
  m.add(box(0.88, 0.03, 0.88, 0xca8a04, 0, 0.015, 0));

  // 2. Террасный песчаный борт (задний план)
  m.add(box(0.84, 0.3, 0.4, sandBank, 0, 0.165, -0.22));
  m.add(box(0.56, 0.24, 0.28, sandMid, -0.12, 0.4, -0.26));
  m.add(box(0.32, 0.18, 0.22, sandBank, -0.22, 0.58, -0.28));

  // Светлая кварцевая жила на срезе забоя
  m.add(box(0.42, 0.22, 0.055, quartzSand, -0.1, 0.15, -0.01));
  m.add(box(0.26, 0.14, 0.055, 0xfef08a, -0.14, 0.32, -0.1));

  // Дощатая крепь, чтобы склон не осыпался
  for (const dx of [-0.32, -0.1, 0.12]) {
    m.add(box(0.028, 0.25, 0.032, beam, dx, 0.145, 0.025));
  }
  for (const py of [0.1, 0.2]) {
    m.add(box(0.48, 0.03, 0.024, plank, -0.1, py, 0.03));
  }

  // 3. Наклонный грохот (сито) на козлах + отвал гальки и просеянный песок
  for (const dx of [-0.02, 0.18]) {
    m.add(box(0.024, 0.22, 0.024, beam, dx, 0.125, 0.12));
    m.add(box(0.024, 0.1, 0.024, beam, dx, 0.065, 0.28));
  }
  const screenFrame = box(0.24, 0.022, 0.26, oak, 0.08, 0.16, 0.2);
  screenFrame.rotation.x = 0.52;
  m.add(screenFrame);

  const meshGrid = box(0.18, 0.028, 0.2, 0x94a3b8, 0.08, 0.162, 0.2);
  meshGrid.rotation.x = 0.52;
  m.add(meshGrid);

  // Конус просеянного кварцевого песка под ситом и галька спереди
  m.add(box(0.2, 0.07, 0.16, quartzSand, 0.08, 0.055, 0.19));
  m.add(box(0.13, 0.05, 0.11, 0xffffff, 0.08, 0.1, 0.19));
  m.add(box(0.18, 0.045, 0.09, 0x64748b, 0.08, 0.042, 0.35));

  // 4. Деревянные сходни, тачка и лопата (слева спереди)
  const ramp = box(0.12, 0.018, 0.32, plank, -0.34, 0.045, 0.22);
  ramp.rotation.x = 0.1;
  m.add(ramp);

  m.add(box(0.14, 0.075, 0.15, plank, -0.18, 0.085, 0.3));
  m.add(box(0.11, 0.045, 0.12, quartzSand, -0.18, 0.132, 0.3));
  const wheel = cyl(0.036, 0.036, 0.02, 10, beam, -0.18, 0.052, 0.2);
  wheel.rotation.z = Math.PI / 2;
  m.add(wheel);
  m.add(box(0.016, 0.016, 0.2, beam, -0.22, 0.075, 0.34));
  m.add(box(0.016, 0.016, 0.2, beam, -0.14, 0.075, 0.34));

  m.add(box(0.045, 0.065, 0.014, 0x94a3b8, -0.28, 0.065, 0.11));
  const shovel = box(0.016, 0.22, 0.016, oak, -0.28, 0.17, 0.13);
  shovel.rotation.x = 0.24;
  m.add(shovel);

  // 5. Навес и мешки сухого песка для стеклодувов (справа)
  for (const dx of [0.22, 0.42]) {
    for (const dz of [0.06, 0.38]) {
      m.add(box(0.026, 0.28, 0.026, beam, dx, 0.16, dz));
    }
  }
  m.add(pitchedRoof(0.28, 0.11, 0.38, oak, 0.32, 0.3, 0.22));
  m.add(box(0.18, 0.024, 0.28, beam, 0.32, 0.042, 0.22));

  for (const [sx, sz] of [
    [0.28, 0.14],
    [0.36, 0.16],
    [0.29, 0.27],
    [0.36, 0.29],
  ]) {
    m.add(cyl(0.04, 0.046, 0.11, 8, quartzSand, sx, 0.105, sz));
  }

  return m;
}

function buildIndustrialSandQuarry() {
  const m = new THREE.Group();
  const sandBank = 0xd97706;
  const sandMid = 0xeab308;
  const quartzSand = 0xfef9c3;
  const brick = 0x991b1b;
  const iron = 0x1e293b;
  const steel = 0x475569;
  const timber = 0x78350f;
  const brass = 0xd97706;

  // 1. Площадка парового песчаного карьера
  m.add(box(0.88, 0.03, 0.88, 0x92400e, 0, 0.015, 0));

  // 2. Уступчатый песчаный обрыв с рельсовой полкой и шпунтовой крепью
  m.add(box(0.84, 0.32, 0.4, sandBank, 0, 0.175, -0.22));
  m.add(box(0.58, 0.24, 0.28, sandMid, -0.1, 0.42, -0.26));
  m.add(box(0.4, 0.22, 0.055, quartzSand, -0.12, 0.16, -0.01));

  for (const dx of [-0.32, -0.12, 0.08]) {
    m.add(box(0.028, 0.26, 0.032, iron, dx, 0.15, 0.025));
  }
  m.add(box(0.48, 0.032, 0.028, steel, -0.12, 0.22, 0.032));

  // 3. Паровой драглайн / лебёдка с вертикальным котлом и дымовой трубой (справа-сзади)
  m.add(box(0.24, 0.05, 0.26, iron, 0.28, 0.045, -0.12));
  m.add(box(0.2, 0.18, 0.22, brick, 0.28, 0.15, -0.12));
  m.add(pitchedRoof(0.24, 0.08, 0.26, steel, 0.28, 0.24, -0.12));
  m.add(cyl(0.026, 0.034, 0.36, 10, iron, 0.33, 0.44, -0.18));
  m.add(cyl(0.042, 0.042, 0.024, 10, brass, 0.33, 0.62, -0.18));

  const boom = box(0.034, 0.38, 0.034, steel, 0.14, 0.32, -0.04);
  boom.rotation.z = 0.55;
  m.add(boom);

  // 4. Сортировочная башня с виброгрохотом и жёлобом (по центру-слева)
  for (const dx of [-0.28, -0.06]) {
    for (const dz of [0.1, 0.3]) {
      m.add(box(0.03, 0.32, 0.03, timber, dx, 0.18, dz));
    }
  }
  m.add(box(0.28, 0.1, 0.24, steel, -0.17, 0.34, 0.2));
  const chute = box(0.16, 0.025, 0.22, brass, -0.17, 0.24, 0.33);
  chute.rotation.x = 0.42;
  m.add(chute);

  // Конус просеянного кварцевого песка под жёлобом
  m.add(box(0.24, 0.08, 0.16, quartzSand, -0.17, 0.06, 0.35));
  m.add(box(0.14, 0.05, 0.11, 0xffffff, -0.17, 0.115, 0.35));

  // 5. Вагонетка на узкоколейке с отборным песком (справа спереди)
  for (let z = 0.08; z <= 0.4; z += 0.065) {
    m.add(box(0.22, 0.014, 0.022, timber, 0.24, 0.032, z));
  }
  m.add(box(0.018, 0.018, 0.36, 0x94a3b8, 0.18, 0.045, 0.24));
  m.add(box(0.018, 0.018, 0.36, 0x94a3b8, 0.3, 0.045, 0.24));

  m.add(box(0.16, 0.11, 0.2, steel, 0.24, 0.115, 0.28));
  m.add(box(0.13, 0.045, 0.16, quartzSand, 0.24, 0.18, 0.28));

  return m;
}

function buildModernSandQuarry(g) {
  const m = new THREE.Group();
  const concrete = 0x94a3b8;
  const deckSlab = 0xcbd5e1;
  const wallWhite = 0xf8fafc;
  const steel = 0x334155;
  const darkIron = 0x1e293b;
  const accentBlue = 0x0284c7;
  const brightCyan = 0x38bdf8;
  const accentAmber = 0xf59e0b;
  const sandBank = 0xeab308;
  const quartzSand = 0xfef9c3;

  // 1. Многоуровневая бетонная площадка гидромеханизированного комплекса
  m.add(box(0.9, 0.03, 0.9, concrete, 0, 0.015, 0));

  // 2. Разрабатываемый кварцевый уступ и зумпф гидроразмыва (слева-сзади)
  m.add(box(0.46, 0.34, 0.42, sandBank, -0.2, 0.19, -0.21));
  m.add(box(0.32, 0.22, 0.3, 0xfacc15, -0.25, 0.45, -0.25));
  m.add(box(0.34, 0.2, 0.055, quartzSand, -0.2, 0.17, 0.015));

  // Водный зумпф-отстойник с бетонным бордюром перед уступом (слева в центре)
  m.add(box(0.38, 0.055, 0.24, deckSlab, -0.22, 0.045, 0.15));
  m.add(box(0.32, 0.02, 0.18, brightCyan, -0.22, 0.068, 0.15, accentBlue));

  // 3. Роторный ковшовый экскаватор с анимированным колесом на стреле!
  // Гусеничная тележка и поворотная платформа (слева спереди)
  m.add(box(0.22, 0.045, 0.18, darkIron, -0.24, 0.048, 0.33));
  m.add(box(0.18, 0.09, 0.15, wallWhite, -0.24, 0.11, 0.33));
  m.add(box(0.19, 0.025, 0.16, accentAmber, -0.24, 0.16, 0.33));
  // Остеклённая кабина оператора
  m.add(box(0.08, 0.075, 0.08, 0xbae6fd, -0.18, 0.19, 0.36, brightCyan));

  // Ажурная стрела роторного экскаватора, направленная в кварцевый уступ
  const boom = box(0.042, 0.34, 0.048, accentAmber, -0.24, 0.24, 0.18);
  boom.rotation.x = -0.78;
  m.add(boom);

  // Вращающееся роторное колесо с 8 ковшами на конце стрелы (крутится по X)
  const rotor = new THREE.Group();
  rotor.position.set(-0.24, 0.34, 0.05);

  const hub = cyl(0.028, 0.028, 0.06, 12, darkIron, 0, 0, 0);
  hub.rotation.z = Math.PI / 2;
  rotor.add(hub);

  const rim = cyl(0.095, 0.095, 0.022, 16, steel, 0, 0, 0);
  rim.rotation.z = Math.PI / 2;
  rotor.add(rim);

  for (let i = 0; i < 8; i++) {
    const spoke = new THREE.Group();
    spoke.rotation.x = (i * Math.PI) / 4;
    spoke.add(box(0.016, 0.19, 0.016, steel, 0, 0, 0));
    spoke.add(box(0.052, 0.032, 0.038, accentAmber, 0, 0.105, 0));
    rotor.add(spoke);
  }
  m.add(rotor);
  g.userData.rotor = rotor;
  g.userData.rotorAxis = "x";

  // 4. Многоярусная башня гидроклассификации и обезвоживания песка (по центру-сзади)
  for (const dx of [0.04, 0.2]) {
    for (const dz of [-0.34, -0.14]) {
      m.add(box(0.026, 0.56, 0.026, steel, dx, 0.3, dz));
    }
  }
  // Две технологические площадки-мостика и перила
  for (const py of [0.32, 0.56]) {
    m.add(box(0.22, 0.022, 0.26, deckSlab, 0.12, py, -0.24));
  }
  // Конический гидроциклон-сепаратор и спиральный классификатор
  m.add(cyl(0.075, 0.075, 0.18, 16, wallWhite, 0.12, 0.66, -0.24));
  m.add(cone(0.075, 0.14, 16, accentBlue, 0.12, 0.5, -0.24));
  m.add(cyl(0.08, 0.08, 0.022, 16, brightCyan, 0.12, 0.75, -0.24, accentBlue));

  // Пульпопровод от зумпфа на вершину гидроклассификатора
  const slurryPipe = cyl(
    0.016,
    0.016,
    0.56,
    10,
    accentBlue,
    -0.04,
    0.38,
    -0.06,
  );
  slurryPipe.rotation.x = 0.62;
  slurryPipe.rotation.z = -0.52;
  m.add(slurryPipe);

  // 5. Два высоких белоснежных силоса осушенного кварцевого песка с верхней галереей (справа-сзади)
  for (const sz of [-0.3, -0.08]) {
    m.add(cyl(0.082, 0.082, 0.66, 18, wallWhite, 0.34, 0.35, sz));
    m.add(cone(0.092, 0.1, 18, accentBlue, 0.34, 0.73, sz));
    m.add(cyl(0.086, 0.086, 0.022, 18, brightCyan, 0.34, 0.54, sz, accentBlue));
  }
  // Верхняя переходная галерея сушильного конвейера с классификатора на силосы
  m.add(box(0.28, 0.055, 0.14, steel, 0.23, 0.68, -0.19));

  // 6. Крытый ленточный конвейер отгрузки и терминал выдачи кварца (справа спереди)
  const outConveyor = box(0.085, 0.045, 0.34, steel, 0.34, 0.16, 0.14);
  outConveyor.rotation.x = -0.28;
  m.add(outConveyor);

  // Бункер-дозатор и паллеты с герметичными контейнерами кварцевого песка
  m.add(box(0.36, 0.045, 0.22, steel, 0.18, 0.048, 0.31));
  for (const [bx, by, col] of [
    [0.08, 0.105, wallWhite],
    [0.24, 0.105, wallWhite],
    [0.16, 0.175, quartzSand],
  ]) {
    m.add(box(0.13, 0.065, 0.15, col, bx, by, 0.31));
    m.add(box(0.135, 0.015, 0.155, accentBlue, bx, by, 0.31));
  }

  // Компактный модуль автоматики и контроля влажности песка (по центру спереди)
  m.add(box(0.16, 0.18, 0.16, wallWhite, -0.05, 0.11, 0.33));
  m.add(box(0.17, 0.025, 0.17, accentBlue, -0.05, 0.205, 0.33));
  m.add(box(0.09, 0.065, 0.02, 0xbae6fd, -0.05, 0.13, 0.412, brightCyan));

  return m;
}
export function buildSandQuarry(g) {
  const medieval = buildMedievalSandQuarry();
  const industrial = buildIndustrialSandQuarry();
  const modern = buildModernSandQuarry(g);
  industrial.visible = false;
  modern.visible = false;
  g.add(medieval, industrial, modern);
  g.userData.eraModels = {
    medieval,
    industrial,
    modern,
  };
  g.userData.eraChimneys = {
    medieval: Array.of(),
    industrial: Array.of({
      x: 0.33,
      y: 0.66,
      z: -0.18,
      color: "dark",
      scale: 0.65,
    }),
    modern: Array.of(),
  };
  g.userData.chimneys = g.userData.eraChimneys.medieval;
  return 0.86;
}
