import * as THREE from "three";
import { box, cyl, pitchedRoof } from "../meshPrimitives.js";

function buildMedievalClayPit() {
  const m = new THREE.Group();
  const darkWood = 0x451a03;
  const oakWood = 0x78350f;
  const plankWood = 0x92400e;
  const warmTimber = 0xb45309;
  const richClay = 0xb45309;
  const wetClay = 0x78350f;
  const lightOchre = 0xd97706;
  const brightClay = 0xf59e0b;
  const iron = 0x334155;

  // 1. Глинисто-земляная площадка выработки (верх на y = 0.03)
  m.add(box(0.88, 0.03, 0.88, 0xa16207, 0, 0.015, 0));

  // 2. U-образный ступенчатый глиняный борт без пересечения и совпадения боковых граней
  // Задняя стена выработки
  m.add(box(0.84, 0.34, 0.24, richClay, 0, 0.2, -0.3));
  m.add(box(0.6, 0.24, 0.2, lightOchre, -0.1, 0.49, -0.32));
  m.add(box(0.34, 0.18, 0.16, richClay, -0.2, 0.7, -0.34));

  // Левое и правое крылья карьера (строго разведены по высоте и отступам)
  m.add(box(0.22, 0.28, 0.24, richClay, -0.31, 0.17, -0.07));
  m.add(box(0.16, 0.18, 0.18, lightOchre, -0.32, 0.4, -0.1));

  m.add(box(0.22, 0.26, 0.22, lightOchre, 0.31, 0.16, -0.08));
  m.add(box(0.16, 0.16, 0.16, richClay, 0.3, 0.37, -0.11));

  // Открытый срез жирной гончарной глины в центре забоя
  m.add(box(0.4, 0.25, 0.13, lightOchre, 0, 0.155, -0.12));
  m.add(box(0.3, 0.15, 0.11, brightClay, -0.02, 0.355, -0.17));

  // Дощатая крепь-опалубка склона (чтобы влажная глина не оползала)
  for (const dx of [-0.16, 0, 0.16]) {
    m.add(box(0.026, 0.25, 0.032, darkWood, dx, 0.155, -0.045));
  }
  for (const py of [0.11, 0.2]) {
    m.add(box(0.38, 0.026, 0.022, plankWood, 0, py, -0.038));
  }

  // 3. Творильная яма (бревенчатый бассейн для замачивания и вылеживания глины, слева в центре)
  const pitX = -0.24;
  const pitZ = 0.18;
  m.add(box(0.28, 0.012, 0.22, wetClay, pitX, 0.036, pitZ));
  m.add(box(0.16, 0.014, 0.12, 0x0ea5e9, pitX - 0.03, 0.04, pitZ + 0.02));

  for (const dz of [-0.11, 0.11]) {
    const logX = cyl(0.014, 0.014, 0.3, 8, oakWood, pitX, 0.044, pitZ + dz);
    logX.rotation.z = Math.PI / 2;
    m.add(logX);
  }
  for (const dx of [-0.14, 0.14]) {
    const logZ = cyl(0.014, 0.014, 0.24, 8, darkWood, pitX + dx, 0.044, pitZ);
    logZ.rotation.x = Math.PI / 2;
    m.add(logZ);
  }

  // Деревянные сходни от забоя к тачке и заступ копача
  const ramp = box(0.11, 0.018, 0.32, plankWood, -0.04, 0.052, 0.16);
  ramp.rotation.x = 0.1;
  m.add(ramp);

  m.add(box(0.045, 0.068, 0.014, 0x94a3b8, -0.12, 0.065, 0.04));
  const shovelHandle = box(0.016, 0.22, 0.016, plankWood, -0.12, 0.17, 0.06);
  shovelHandle.rotation.x = 0.24;
  m.add(shovelHandle);

  // 4. Живая анимация: деревянная глиномялка с вращающимся воротом (по центру-справа)
  const millX = 0.11;
  const millZ = 0.13;
  m.add(cyl(0.095, 0.088, 0.13, 12, oakWood, millX, 0.095, millZ));
  m.add(cyl(0.098, 0.098, 0.014, 12, iron, millX, 0.065, millZ));
  m.add(cyl(0.082, 0.082, 0.01, 12, lightOchre, millX, 0.162, millZ));

  const medRotor = new THREE.Group();
  medRotor.position.set(millX, 0.19, millZ);
  medRotor.add(cyl(0.016, 0.018, 0.14, 8, darkWood, 0, -0.02, 0));
  // Длинное горизонтальное водило-рычаг ворота с подвесной тягой
  medRotor.add(box(0.24, 0.018, 0.018, oakWood, 0.04, 0.045, 0));
  medRotor.add(box(0.014, 0.09, 0.014, plankWood, 0.15, 0.0, 0));
  m.add(medRotor);

  // 5. Одноколёсная деревянная тачка с горкой свежей глины (слева спереди)
  m.add(box(0.14, 0.075, 0.15, plankWood, -0.18, 0.085, 0.34));
  m.add(box(0.11, 0.045, 0.12, brightClay, -0.18, 0.132, 0.34));
  const wheel = cyl(0.036, 0.036, 0.02, 10, darkWood, -0.18, 0.052, 0.24);
  wheel.rotation.z = Math.PI / 2;
  m.add(wheel);
  m.add(box(0.016, 0.016, 0.2, darkWood, -0.22, 0.075, 0.38));
  m.add(box(0.016, 0.016, 0.2, darkWood, -0.14, 0.075, 0.38));

  // 6. Навес-сушилка со стеллажами вылежанных глиняных колобков и бадьёй (справа спереди)
  for (const dx of [0.22, 0.42]) {
    for (const dz of [0.1, 0.38]) {
      m.add(box(0.028, 0.29, 0.028, darkWood, dx, 0.175, dz));
    }
  }
  m.add(pitchedRoof(0.28, 0.11, 0.34, warmTimber, 0.32, 0.32, 0.24));
  m.add(box(0.026, 0.026, 0.36, darkWood, 0.32, 0.43, 0.24));

  for (const py of [0.1, 0.2]) {
    m.add(box(0.17, 0.018, 0.24, darkWood, 0.32, py, 0.24));
    for (const dz of [0.16, 0.24, 0.32]) {
      m.add(cyl(0.032, 0.038, 0.042, 8, richClay, 0.32, py + 0.03, dz));
    }
  }

  // Бадья с водой у входа под навес
  m.add(cyl(0.036, 0.032, 0.08, 8, oakWood, 0.18, 0.07, 0.35));
  m.add(cyl(0.03, 0.03, 0.008, 8, 0x0ea5e9, 0.18, 0.112, 0.35));

  return { group: m, rotor: medRotor };
}

function buildModernClayPit() {
  const m = new THREE.Group();
  const richClay = 0xb45309;
  const lightOchre = 0xd97706;
  const concrete = 0x78716c;
  const steel = 0x334155;
  const iron = 0x1e293b;
  const wallWhite = 0xf8fafc;
  const accentOrange = 0xea580c;

  // 1. Бетонно-глинистая площадка механизированного карьера
  m.add(box(0.88, 0.03, 0.88, concrete, 0, 0.015, 0));

  // 2. Террасный глиняный борт с металлической шпунтовой крепью
  m.add(box(0.84, 0.34, 0.42, richClay, 0, 0.18, -0.21));
  m.add(box(0.56, 0.26, 0.3, lightOchre, -0.12, 0.44, -0.25));
  m.add(box(0.32, 0.2, 0.24, richClay, -0.22, 0.64, -0.27));
  m.add(box(0.44, 0.24, 0.06, lightOchre, -0.1, 0.16, 0.01));

  for (const dx of [-0.32, -0.1, 0.12]) {
    m.add(box(0.03, 0.28, 0.035, steel, dx, 0.165, 0.048));
  }
  m.add(box(0.48, 0.035, 0.03, iron, -0.1, 0.22, 0.056));

  // 3. Электрический экскаватор-погрузчик в забое (слева спереди)
  m.add(box(0.2, 0.04, 0.16, iron, -0.24, 0.045, 0.24));
  m.add(box(0.18, 0.11, 0.14, accentOrange, -0.24, 0.11, 0.24));
  m.add(box(0.09, 0.09, 0.09, 0xbae6fd, -0.2, 0.18, 0.27, 0x38bdf8));
  const boom = box(0.032, 0.24, 0.032, accentOrange, -0.15, 0.21, 0.13);
  boom.rotation.x = -0.55;
  m.add(boom);

  // 4. Ленточный электроконвейер и приёмный бункер глины (по центру-справа)
  const conveyor = box(0.08, 0.045, 0.36, steel, 0.06, 0.16, 0.16);
  conveyor.rotation.x = 0.34;
  m.add(conveyor);

  m.add(box(0.24, 0.18, 0.2, steel, 0.06, 0.11, 0.31));
  m.add(box(0.2, 0.05, 0.16, lightOchre, 0.06, 0.21, 0.31));

  // 5. Бетонная диспетчерская и трансформатор (справа)
  m.add(box(0.2, 0.22, 0.22, wallWhite, 0.32, 0.13, 0.18));
  m.add(box(0.22, 0.03, 0.24, accentOrange, 0.32, 0.24, 0.18));
  m.add(box(0.024, 0.46, 0.024, iron, 0.36, 0.25, 0.35));

  return m;
}

export function buildClayPit(g) {
  const med = buildMedievalClayPit();
  const modern = buildModernClayPit();
  modern.visible = false;

  g.add(med.group, modern);
  g.userData.rotor = med.rotor;
  g.userData.rotorAxis = "y";
  g.userData.eraModels = {
    medieval: med.group,
    industrial: med.group,
    modern,
  };

  return 0.8;
}
