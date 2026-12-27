import * as THREE from "three";
import { box, cyl, pitchedRoof } from "../meshPrimitives.js";

/** Двускатная тёсовая крыша навеса с горизонтальными рядами досок параллельно земле */
function buildClayShedClapboardRoof(
  spanX,
  height,
  lengthZ,
  roofColor,
  boardTrimColor,
  ridgeColor,
  x,
  y,
  z,
) {
  const roof = new THREE.Group();
  roof.position.set(x, y, z);

  roof.add(pitchedRoof(spanX, height, lengthZ, roofColor, 0, 0, 0));
  roof.add(
    box(0.018, 0.016, lengthZ + 0.014, ridgeColor, 0, height + 0.004, 0),
  );

  const halfSpan = spanX / 2;
  const slopeLen = Math.hypot(halfSpan, height);
  const slopeAngle = Math.atan2(height, halfSpan);
  const nx = height / slopeLen;
  const ny = halfSpan / slopeLen;
  const normalOffset = 0.007;

  const rows = 3;
  for (let i = 1; i <= rows; i++) {
    const t = i / (rows + 1);
    const baseRx = halfSpan * t;
    const baseRy = height * (1 - t);

    for (const side of [-1, 1]) {
      const board = box(
        0.01,
        0.01,
        lengthZ + 0.006,
        boardTrimColor,
        side * (baseRx + nx * normalOffset),
        baseRy + ny * normalOffset,
        0,
      );
      board.rotation.z = -side * slopeAngle;
      roof.add(board);
    }
  }

  return roof;
}

function buildMedievalClayPit() {
  const m = new THREE.Group();
  const darkWood = 0x451a03;
  const oakWood = 0x78350f;
  const plankWood = 0x92400e;
  const roofShingle = 0x7c2d12;
  const richClay = 0xb45309;
  const wetClay = 0x78350f;
  const lightOchre = 0xd97706;
  const brightClay = 0xf59e0b;
  const iron = 0x334155;

  // 1. Глинисто-земляная площадка выработки (верх на y = 0.03)
  m.add(box(0.88, 0.03, 0.88, 0xa16207, 0, 0.015, 0));

  // 2. U-образный невысокий ступенчатый глиняный борт карьера
  m.add(box(0.84, 0.28, 0.24, richClay, 0, 0.17, -0.3));
  m.add(box(0.58, 0.18, 0.19, lightOchre, -0.1, 0.4, -0.315));
  m.add(box(0.32, 0.12, 0.15, richClay, -0.2, 0.55, -0.33));

  // Левое и правое крылья карьера
  m.add(box(0.22, 0.24, 0.24, richClay, -0.31, 0.15, -0.07));
  m.add(box(0.16, 0.14, 0.18, lightOchre, -0.32, 0.34, -0.1));

  m.add(box(0.22, 0.22, 0.22, lightOchre, 0.31, 0.14, -0.08));
  m.add(box(0.16, 0.13, 0.16, richClay, 0.3, 0.315, -0.11));

  // Открытый срез жирной гончарной глины в центре забоя
  m.add(box(0.4, 0.22, 0.13, lightOchre, 0, 0.14, -0.12));
  m.add(box(0.28, 0.12, 0.11, brightClay, -0.02, 0.31, -0.17));

  // Дощатая крепь-опалубка склона (чтобы влажная глина не оползала)
  for (const dx of [-0.16, 0, 0.16]) {
    m.add(box(0.026, 0.22, 0.03, darkWood, dx, 0.14, -0.045));
  }
  for (const py of [0.1, 0.185]) {
    m.add(box(0.38, 0.024, 0.022, plankWood, 0, py, -0.036));
  }

  // 3. Творильная яма для замачивания глины с приглушённой водой (слева в центре)
  const pitX = -0.26;
  const pitZ = 0.17;
  m.add(box(0.24, 0.012, 0.2, wetClay, pitX, 0.036, pitZ));
  m.add(box(0.11, 0.014, 0.085, 0x0369a1, pitX - 0.03, 0.04, pitZ + 0.02));

  for (const dz of [-0.1, 0.1]) {
    const logX = cyl(0.013, 0.013, 0.26, 8, oakWood, pitX, 0.044, pitZ + dz);
    logX.rotation.z = Math.PI / 2;
    m.add(logX);
  }
  for (const dx of [-0.12, 0.12]) {
    const logZ = cyl(0.013, 0.013, 0.22, 8, darkWood, pitX + dx, 0.044, pitZ);
    logZ.rotation.x = Math.PI / 2;
    m.add(logZ);
  }

  // Деревянные сходни от забоя (сдвинуты правее на x = -0.04, не задевают творильную яму!) и заступ копача
  const ramp = box(0.1, 0.016, 0.26, plankWood, -0.04, 0.048, 0.12);
  ramp.rotation.x = 0.08;
  m.add(ramp);

  m.add(box(0.044, 0.064, 0.013, 0x94a3b8, -0.11, 0.062, 0.03));
  const shovelHandle = box(0.015, 0.21, 0.015, plankWood, -0.11, 0.165, 0.05);
  shovelHandle.rotation.x = 0.24;
  m.add(shovelHandle);

  // 4. Живая анимация: деревянная глиномялка с вращающимся воротом (по центру-справа)
  const millX = 0.11;
  const millZ = 0.13;
  m.add(cyl(0.092, 0.086, 0.125, 12, oakWood, millX, 0.092, millZ));
  m.add(cyl(0.095, 0.095, 0.013, 12, iron, millX, 0.064, millZ));
  m.add(cyl(0.08, 0.08, 0.01, 12, lightOchre, millX, 0.156, millZ));

  const medRotor = new THREE.Group();
  medRotor.position.set(millX, 0.185, millZ);
  medRotor.add(cyl(0.015, 0.017, 0.135, 8, darkWood, 0, -0.02, 0));
  medRotor.add(box(0.23, 0.017, 0.017, oakWood, 0.04, 0.045, 0));
  medRotor.add(box(0.013, 0.088, 0.013, plankWood, 0.145, 0.0, 0));
  m.add(medRotor);

  // 5. Одноколёсная деревянная тачка с горкой свежей глины (слева спереди)
  m.add(box(0.14, 0.072, 0.14, plankWood, -0.18, 0.084, 0.34));
  m.add(box(0.11, 0.042, 0.11, brightClay, -0.18, 0.13, 0.34));
  const wheel = cyl(0.035, 0.035, 0.02, 10, darkWood, -0.18, 0.052, 0.245);
  wheel.rotation.z = Math.PI / 2;
  m.add(wheel);
  m.add(box(0.015, 0.015, 0.19, darkWood, -0.22, 0.074, 0.38));
  m.add(box(0.015, 0.015, 0.19, darkWood, -0.14, 0.074, 0.38));

  // 6. Навес-сушилка с тёсовой крышей, стеллажами глиняных колобков и бадьёй (справа спереди)
  for (const dx of [0.22, 0.42]) {
    for (const dz of [0.1, 0.38]) {
      m.add(box(0.026, 0.28, 0.026, darkWood, dx, 0.17, dz));
    }
  }
  m.add(
    buildClayShedClapboardRoof(
      0.28,
      0.11,
      0.34,
      roofShingle,
      darkWood,
      darkWood,
      0.32,
      0.31,
      0.24,
    ),
  );

  for (const py of [0.1, 0.195]) {
    m.add(box(0.17, 0.018, 0.24, darkWood, 0.32, py, 0.24));
    for (const dz of [0.16, 0.24, 0.32]) {
      m.add(cyl(0.032, 0.038, 0.04, 8, richClay, 0.32, py + 0.029, dz));
    }
  }

  m.add(cyl(0.035, 0.031, 0.078, 8, oakWood, 0.18, 0.069, 0.35));
  m.add(cyl(0.029, 0.029, 0.008, 8, 0x0369a1, 0.18, 0.11, 0.35));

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

  m.add(box(0.88, 0.03, 0.88, concrete, 0, 0.015, 0));

  m.add(box(0.84, 0.34, 0.42, richClay, 0, 0.18, -0.21));
  m.add(box(0.56, 0.26, 0.3, lightOchre, -0.12, 0.44, -0.25));
  m.add(box(0.32, 0.2, 0.24, richClay, -0.22, 0.64, -0.27));
  m.add(box(0.44, 0.24, 0.06, lightOchre, -0.1, 0.16, 0.01));

  for (const dx of [-0.32, -0.1, 0.12]) {
    m.add(box(0.03, 0.28, 0.035, steel, dx, 0.165, 0.048));
  }
  m.add(box(0.48, 0.035, 0.03, iron, -0.1, 0.22, 0.056));

  m.add(box(0.2, 0.04, 0.16, iron, -0.24, 0.045, 0.24));
  m.add(box(0.18, 0.11, 0.14, accentOrange, -0.24, 0.11, 0.24));
  m.add(box(0.09, 0.09, 0.09, 0xbae6fd, -0.2, 0.18, 0.27, 0x38bdf8));
  const boom = box(0.032, 0.24, 0.032, accentOrange, -0.15, 0.21, 0.13);
  boom.rotation.x = -0.55;
  m.add(boom);

  const conveyor = box(0.08, 0.045, 0.36, steel, 0.06, 0.16, 0.16);
  conveyor.rotation.x = 0.34;
  m.add(conveyor);

  m.add(box(0.24, 0.18, 0.2, steel, 0.06, 0.11, 0.31));
  m.add(box(0.2, 0.05, 0.16, lightOchre, 0.06, 0.21, 0.31));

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

  return 0.72;
}
