import * as THREE from "three";
import { box, cyl, cone, pitchedRoof } from "../meshPrimitives.js";

function buildMedievalLumberjack() {
  const m = new THREE.Group();
  const darkWood = 0x451a03;
  const oakWood = 0x78350f;
  const logBark = 0x92400e;
  const warmTimber = 0xb45309;
  const freshCut = 0xfde68a;
  const creamWood = 0xfef3c7;
  const roofShingle = 0x7c2d12;
  const stone = 0x64748b;
  const lightStone = 0x94a3b8;
  const iron = 0x334155;

  // 1. Лесная площадка с утоптанной землёй и стружками
  m.add(box(0.88, 0.025, 0.88, 0x78716c, 0, 0.0125, 0));
  m.add(box(0.42, 0.012, 0.36, 0xca8a04, -0.16, 0.028, 0.2));

  // 2. Каменный цоколь и бревенчатый сруб хижины («в чашу»)
  const hx = -0.15;
  const hz = -0.13;
  m.add(box(0.46, 0.07, 0.44, stone, hx, 0.055, hz));

  // Горизонтальные венцы брёвен с выступающими на углах торцами
  const logRows = 5;
  for (let i = 0; i < logRows; i++) {
    const ly = 0.115 + i * 0.062;
    const col = i % 2 === 0 ? logBark : warmTimber;

    // Продольные брёвна (вдоль X)
    for (const dz of [-0.18, 0.18]) {
      const logX = cyl(0.032, 0.032, 0.48, 8, col, hx, ly, hz + dz);
      logX.rotation.z = Math.PI / 2;
      m.add(logX);
    }
    // Поперечные брёвна (вдоль Z)
    for (const dx of [-0.2, 0.2]) {
      const logZ = cyl(0.032, 0.032, 0.46, 8, col, hx + dx, ly, hz);
      logZ.rotation.x = Math.PI / 2;
      m.add(logZ);
    }
  }

  // Внутренний сердечник сруба (чтобы не было щелей между брёвнами)
  m.add(box(0.39, 0.31, 0.35, oakWood, hx, 0.245, hz));

  // 3. Крутая тёсовая крыша, конёк, ветровые доски и каменная труба
  m.add(pitchedRoof(0.54, 0.28, 0.5, roofShingle, hx, 0.4, hz));
  m.add(box(0.038, 0.038, 0.52, darkWood, hx, 0.68, hz));

  for (const [sx, rot] of [
    [-0.145, 0.8],
    [0.145, -0.8],
  ]) {
    const barge = box(0.38, 0.024, 0.028, darkWood, hx + sx, 0.545, hz + 0.242);
    barge.rotation.z = rot;
    m.add(barge);
  }

  // Дымоход из дикого камня сбоку
  m.add(box(0.105, 0.3, 0.105, 0x475569, hx + 0.17, 0.55, hz - 0.09));
  m.add(box(0.13, 0.028, 0.13, lightStone, hx + 0.17, 0.705, hz - 0.09));

  // Дверь с козырьком, ступенька и окошко
  m.add(box(0.115, 0.21, 0.03, darkWood, hx - 0.07, 0.195, hz + 0.195));
  m.add(box(0.16, 0.035, 0.09, lightStone, hx - 0.07, 0.04, hz + 0.24));
  const doorCanopy = box(
    0.18,
    0.022,
    0.1,
    roofShingle,
    hx - 0.07,
    0.32,
    hz + 0.24,
  );
  doorCanopy.rotation.x = 0.24;
  m.add(doorCanopy);

  m.add(box(0.095, 0.095, 0.028, darkWood, hx + 0.09, 0.27, hz + 0.195));
  m.add(
    box(0.072, 0.072, 0.032, 0xfef08a, hx + 0.09, 0.27, hz + 0.197, 0xf59e0b),
  );

  // 4. Боковой навес и козлы для распиловки бревна (слева спереди)
  for (const dx of [-0.36, -0.05]) {
    m.add(box(0.03, 0.31, 0.03, darkWood, dx, 0.17, 0.35));
  }
  const awning = box(0.38, 0.024, 0.32, oakWood, -0.205, 0.33, 0.21);
  awning.rotation.x = 0.2;
  m.add(awning);

  // Плотницкие козлы с бревном и двуручной пилой
  for (const kx of [-0.3, -0.14]) {
    m.add(box(0.022, 0.13, 0.022, darkWood, kx, 0.08, 0.23));
  }
  const workLog = cyl(0.032, 0.032, 0.28, 8, logBark, -0.22, 0.15, 0.23);
  workLog.rotation.z = Math.PI / 2;
  m.add(workLog);
  const workLogCut = cyl(0.025, 0.025, 0.286, 8, freshCut, -0.22, 0.15, 0.23);
  workLogCut.rotation.z = Math.PI / 2;
  m.add(workLogCut);

  // Двуручная пила в распиле
  m.add(box(0.012, 0.16, 0.036, lightStone, -0.2, 0.22, 0.23));
  m.add(box(0.02, 0.02, 0.08, darkWood, -0.2, 0.3, 0.23));

  // 5. Колода для рубки с воткнутым топором и точильный круг (по центру спереди)
  m.add(cyl(0.068, 0.078, 0.13, 8, oakWood, 0.01, 0.085, 0.26));
  m.add(cyl(0.062, 0.062, 0.01, 8, freshCut, 0.01, 0.152, 0.26));
  const axeHandle = box(0.014, 0.15, 0.014, darkWood, -0.02, 0.21, 0.26);
  axeHandle.rotation.z = 0.38;
  m.add(axeHandle);
  m.add(box(0.045, 0.032, 0.012, iron, 0.01, 0.165, 0.26));

  // Точильный камень на деревянной раме
  m.add(box(0.1, 0.09, 0.07, oakWood, 0.01, 0.065, 0.09));
  const grindstone = cyl(0.055, 0.055, 0.024, 12, lightStone, 0.01, 0.13, 0.09);
  grindstone.rotation.z = Math.PI / 2;
  m.add(grindstone);

  // 6. Штабель строевых брёвен с прокладками и поленница колотых дров (справа)
  m.add(box(0.32, 0.024, 0.44, darkWood, 0.29, 0.035, -0.2));
  const logConfigs = [
    [0.19, 0.075, -0.2],
    [0.29, 0.075, -0.2],
    [0.39, 0.075, -0.2],
    [0.24, 0.15, -0.2],
    [0.34, 0.15, -0.2],
    [0.29, 0.225, -0.2],
  ];
  for (const [lx, ly, lz] of logConfigs) {
    const log = cyl(0.042, 0.042, 0.42, 8, logBark, lx, ly, lz);
    log.rotation.x = Math.PI / 2;
    m.add(log);

    const end1 = cyl(0.034, 0.034, 0.008, 8, freshCut, lx, ly, lz + 0.212);
    end1.rotation.x = Math.PI / 2;
    m.add(end1);

    const end2 = cyl(0.034, 0.034, 0.008, 8, freshCut, lx, ly, lz - 0.212);
    end2.rotation.x = Math.PI / 2;
    m.add(end2);
  }

  // Опорные колья по бокам штабеля
  for (const dx of [0.13, 0.44]) {
    for (const dz of [-0.36, -0.04]) {
      m.add(box(0.026, 0.27, 0.026, darkWood, dx, 0.155, dz));
    }
  }

  // Поленница колотых дров и связка хвороста справа спереди
  m.add(box(0.085, 0.14, 0.24, warmTimber, 0.2, 0.09, 0.24));
  m.add(box(0.085, 0.14, 0.24, creamWood, 0.3, 0.09, 0.24));
  m.add(box(0.15, 0.04, 0.22, freshCut, 0.25, 0.18, 0.24));

  return m;
}

function buildIndustrialLumberjack() {
  const m = new THREE.Group();
  const brick = 0x991b1b;
  const darkBrick = 0x7f1d1d;
  const iron = 0x1e293b;
  const steel = 0x475569;
  const brightSteel = 0x94a3b8;
  const bark = 0x78350f;
  const cutWood = 0xfde68a;

  m.add(box(0.88, 0.03, 0.88, 0x64748b, 0, 0.015, 0));

  m.add(box(0.46, 0.36, 0.48, brick, -0.16, 0.2, -0.11));
  for (const dx of [-0.37, -0.16, 0.05]) {
    m.add(box(0.04, 0.38, 0.51, darkBrick, dx, 0.2, -0.11));
  }
  m.add(pitchedRoof(0.52, 0.22, 0.54, steel, -0.16, 0.38, -0.11));
  m.add(box(0.24, 0.06, 0.12, iron, -0.16, 0.6, -0.11));
  m.add(pitchedRoof(0.28, 0.05, 0.14, brightSteel, -0.16, 0.63, -0.11));

  m.add(box(0.13, 0.21, 0.025, iron, -0.25, 0.13, 0.135));
  m.add(box(0.11, 0.1, 0.025, 0xfef08a, -0.06, 0.25, 0.135, 0xf59e0b));

  m.add(box(0.14, 0.24, 0.14, darkBrick, 0.02, 0.14, -0.26));
  m.add(cyl(0.038, 0.052, 0.62, 10, brick, 0.02, 0.56, -0.26));
  m.add(cyl(0.054, 0.054, 0.025, 10, iron, 0.02, 0.87, -0.26));

  m.add(box(0.4, 0.06, 0.18, steel, -0.18, 0.05, 0.31));
  for (const rx of [-0.34, -0.23, -0.12, -0.01]) {
    const roller = cyl(0.016, 0.016, 0.14, 8, brightSteel, rx, 0.088, 0.31);
    roller.rotation.x = Math.PI / 2;
    m.add(roller);
  }
  const activeLog = cyl(0.042, 0.042, 0.32, 8, bark, -0.22, 0.125, 0.31);
  activeLog.rotation.z = Math.PI / 2;
  m.add(activeLog);
  const sawBlade = cyl(0.075, 0.075, 0.01, 14, 0xe2e8f0, -0.06, 0.14, 0.31);
  sawBlade.rotation.x = Math.PI / 2;
  m.add(sawBlade);

  for (const [lx, ly] of [
    [0.18, 0.065],
    [0.28, 0.065],
    [0.38, 0.065],
    [0.23, 0.14],
    [0.33, 0.14],
    [0.28, 0.215],
  ]) {
    const log = cyl(0.042, 0.042, 0.46, 8, bark, lx, ly, 0.05);
    log.rotation.x = Math.PI / 2;
    m.add(log);
    const end = cyl(0.034, 0.034, 0.008, 8, cutWood, lx, ly, 0.282);
    end.rotation.x = Math.PI / 2;
    m.add(end);
  }
  for (const dx of [0.13, 0.43]) {
    for (const dz of [-0.14, 0.24]) {
      m.add(box(0.025, 0.28, 0.025, iron, dx, 0.16, dz));
    }
  }

  return m;
}

function buildModernLumberjack(g) {
  const m = new THREE.Group();
  const concrete = 0x64748b;
  const deckSlab = 0x94a3b8;
  const wallLight = 0xf8fafc;
  const accentGreen = 0x15803d;
  const brightEmerald = 0x10b981;
  const steel = 0x334155;
  const iron = 0x1e293b;
  const gantryYellow = 0xd97706;
  const bark = 0x78350f;
  const cutWood = 0xfde68a;

  // 1. Бетонный двор лесопромышленного комплекса
  m.add(box(0.88, 0.03, 0.88, concrete, 0, 0.015, 0));

  // 2. Улучшенный многоуровневый корпус цеха лесопиления (слева-сзади)
  m.add(box(0.4, 0.05, 0.46, deckSlab, -0.19, 0.05, -0.11));
  m.add(box(0.38, 0.34, 0.44, wallLight, -0.19, 0.245, -0.11));
  m.add(box(0.4, 0.035, 0.46, accentGreen, -0.19, 0.415, -0.11));

  // Вертикальные стальные колонны-пилястры на фасаде и торцах
  for (const dx of [-0.375, -0.19, -0.005]) {
    m.add(box(0.024, 0.36, 0.47, steel, dx, 0.245, -0.11));
  }

  // Панорамные цеховые окна спереди с переплётом и козырёк над боковым шлюзом
  m.add(box(0.26, 0.13, 0.024, 0xbae6fd, -0.19, 0.28, 0.115, 0x38bdf8));
  m.add(box(0.016, 0.135, 0.03, steel, -0.19, 0.28, 0.118));
  m.add(box(0.14, 0.15, 0.022, steel, -0.26, 0.13, 0.115));
  m.add(box(0.18, 0.02, 0.07, accentGreen, -0.26, 0.215, 0.135));

  // Двухскатная индустриальная кровля со световым коньковым фонарём
  m.add(pitchedRoof(0.44, 0.16, 0.5, steel, -0.19, 0.43, -0.11));
  m.add(box(0.16, 0.045, 0.34, iron, -0.19, 0.59, -0.11));
  m.add(box(0.14, 0.022, 0.36, 0xbae6fd, -0.19, 0.585, -0.11, 0x38bdf8));
  m.add(pitchedRoof(0.18, 0.04, 0.38, steel, -0.19, 0.615, -0.11));

  // Циклон аспирации и стружкоудаления на заднем углу цеха + вращающийся турбо-вентилятор (rotor)
  m.add(cyl(0.045, 0.045, 0.16, 12, deckSlab, -0.34, 0.48, -0.26));
  m.add(cone(0.052, 0.09, 12, accentGreen, -0.34, 0.6, -0.26));
  const aspPipe = cyl(0.016, 0.016, 0.16, 8, steel, -0.26, 0.5, -0.26);
  aspPipe.rotation.z = Math.PI / 2;
  m.add(aspPipe);

  // Вращающийся вентилятор системы аспирации на крыше цеха (rotor)
  m.add(cyl(0.05, 0.058, 0.035, 14, steel, -0.11, 0.52, -0.25));
  m.add(cyl(0.042, 0.042, 0.038, 14, iron, -0.11, 0.522, -0.25));
  const rotor = new THREE.Group();
  rotor.position.set(-0.11, 0.548, -0.25);
  rotor.add(cyl(0.014, 0.014, 0.014, 8, wallLight, 0, 0, 0));
  rotor.add(box(0.088, 0.008, 0.016, brightEmerald, 0, 0, 0, accentGreen));
  rotor.add(box(0.016, 0.008, 0.088, brightEmerald, 0, 0, 0, accentGreen));
  m.add(rotor);
  g.userData.rotor = rotor;
  g.userData.rotorAxis = "y";

  // 3. Электрический распиловочный конвейер спереди слева
  m.add(box(0.38, 0.06, 0.18, steel, -0.19, 0.05, 0.31));
  const activeLog = cyl(0.042, 0.042, 0.3, 8, bark, -0.2, 0.12, 0.31);
  activeLog.rotation.z = Math.PI / 2;
  m.add(activeLog);
  m.add(box(0.08, 0.16, 0.14, 0x0284c7, 0.06, 0.1, -0.25));
  // 4. Козловой кран-штабелер и пирамида брёвен справа
  for (const dx of [0.13, 0.43]) {
    for (const dz of [-0.14, 0.26]) {
      m.add(box(0.028, 0.38, 0.028, gantryYellow, dx, 0.21, dz));
    }
    m.add(box(0.028, 0.028, 0.44, gantryYellow, dx, 0.4, 0.06));
  }
  m.add(box(0.34, 0.032, 0.04, steel, 0.28, 0.42, 0.06));
  m.add(box(0.07, 0.045, 0.07, iron, 0.28, 0.37, 0.06));
  for (const [lx, ly] of [
    [0.18, 0.065],
    [0.28, 0.065],
    [0.38, 0.065],
    [0.23, 0.14],
    [0.33, 0.14],
    [0.28, 0.215],
  ]) {
    const log = cyl(0.042, 0.042, 0.46, 8, bark, lx, ly, 0.06);
    log.rotation.x = Math.PI / 2;
    m.add(log);
    const end = cyl(0.034, 0.034, 0.008, 8, cutWood, lx, ly, 0.292);
    end.rotation.x = Math.PI / 2;
    m.add(end);
  }
  // 5. Мачта ЛЭП у цеха
  m.add(cyl(0.015, 0.022, 0.56, 8, iron, 0.34, 0.3, -0.32));
  m.add(box(0.18, 0.02, 0.02, iron, 0.34, 0.56, -0.32));
  return m;
}
export function buildLumberjack(g) {
  const medieval = buildMedievalLumberjack();
  const industrial = buildIndustrialLumberjack();
  const modern = buildModernLumberjack(g);
  industrial.visible = false;
  modern.visible = false;
  g.add(medieval, industrial, modern);
  g.userData.eraModels = {
    medieval,
    industrial,
    modern,
  };
  g.userData.eraChimneys = {
    medieval: [{ x: 0.02, y: 0.74, z: -0.22, color: "light" }],
    industrial: [{ x: 0.02, y: 0.91, z: -0.26, color: "dark" }],
    modern: [],
  };
  g.userData.chimneys = g.userData.eraChimneys.medieval;
  return 0.92;
}
