import * as THREE from "three";
import { box, cyl, cone, pitchedRoof, stonePlinth } from "../meshPrimitives.js";

function buildLogCabinTimberRoof(
  spanX,
  height,
  lengthZ,
  roofTint,
  gableTint,
  ridgeColor,
  x,
  y,
  z,
) {
  const roof = new THREE.Group();
  roof.position.set(x, y, z);

  const innerW = spanX - 0.06;
  const innerD = lengthZ - 0.06;
  const gableH = height * (innerW / spanX);
  roof.add(pitchedRoof(innerW, gableH, innerD, gableTint, 0, 0, 0, "wood"));
  roof.add(pitchedRoof(spanX, height, lengthZ, roofTint, 0, 0.005, 0, "wood"));

  const ridgeLog = cyl(
    0.016,
    0.016,
    lengthZ + 0.018,
    8,
    ridgeColor,
    0,
    height + 0.008,
    0,
  );
  ridgeLog.rotation.x = Math.PI / 2;
  roof.add(ridgeLog);

  const slopeAngle = Math.atan2(height, spanX / 2);
  const slopeLen = Math.hypot(spanX / 2, height);
  for (const endZ of Array.of(-lengthZ / 2 + 0.008, lengthZ / 2 - 0.008)) {
    for (const side of Array.of(-1, 1)) {
      const barge = box(
        slopeLen,
        0.016,
        0.014,
        ridgeColor,
        side * (spanX / 4),
        height / 2 + 0.003,
        endZ,
      );
      barge.rotation.z = -side * slopeAngle;
      roof.add(barge);
    }
  }

  return roof;
}

function buildMedievalLumberjack() {
  const m = new THREE.Group();
  const darkWood = 0x3d3126;
  const agedWood = 0x5c4a38;
  const weatheredTimber = 0x7a6248;
  const boardTint = 0x9c8770;
  const roofTint = 0x8c6d4f;
  const freshCut = 0xe8dec8;
  const woodChips = 0xc49a45;
  const earthYard = 0x6e5c49;
  const stoneTint = 0xb8b2a6;
  const stoneDark = 0x78736a;
  const iron = 0x262626;

  // 1. Лесная площадка с утоптанной землёй и щепой (верх на y = 0.032)
  m.add(box(0.88, 0.025, 0.88, earthYard, 0, 0.0125, 0, 0, "soil"));
  m.add(box(0.42, 0.01, 0.36, woodChips, -0.15, 0.028, 0.2, 0, "soil"));

  // 2. Бревенчатый сруб лесной избы на каменных угловых валунах с плитами
  const hx = -0.16;
  const hz = -0.14;
  const frontZ = hz + 0.18;

  for (const dx of Array.of(-0.18, 0.18)) {
    for (const dz of Array.of(-0.16, 0.16)) {
      m.add(
        stonePlinth(
          0.085,
          0.036,
          0.085,
          stoneTint,
          stoneDark,
          hx + dx,
          0.04,
          hz + dz,
          0.01,
          0.005,
        ),
      );
    }
  }

  m.add(box(0.38, 0.3, 0.34, darkWood, hx, 0.206, hz));

  const logRows = 5;
  for (let i = 0; i < logRows; i++) {
    const ly = 0.086 + i * 0.06;
    const col = i % 2 === 0 ? agedWood : weatheredTimber;

    for (const dz of Array.of(-0.175, 0.175)) {
      const logX = cyl(0.03, 0.03, 0.46, 8, col, hx, ly, hz + dz);
      logX.rotation.z = Math.PI / 2;
      m.add(logX);
    }
    for (const dx of Array.of(-0.195, 0.195)) {
      const logZ = cyl(0.03, 0.03, 0.44, 8, col, hx + dx, ly, hz);
      logZ.rotation.x = Math.PI / 2;
      m.add(logZ);
    }
  }

  // 3. Крутая тёсовая крыша с зашитыми фронтонами, охлупнем и причелинами
  m.add(
    buildLogCabinTimberRoof(
      0.52,
      0.27,
      0.48,
      roofTint,
      boardTint,
      darkWood,
      hx,
      0.362,
      hz,
    ),
  );

  // Волоковое дымовое окошко под коньком фронтона
  m.add(box(0.064, 0.056, 0.016, darkWood, hx, 0.485, frontZ + 0.004));
  m.add(box(0.044, 0.038, 0.014, 0x171717, hx, 0.485, frontZ + 0.009));

  // Низкая дубовая дверь, каменный порог с плитой и окошко
  const doorX = hx - 0.085;
  m.add(box(0.11, 0.195, 0.018, darkWood, doorX, 0.16, frontZ + 0.022));
  m.add(
    box(0.09, 0.18, 0.014, boardTint, doorX, 0.16, frontZ + 0.027, 0, "wood"),
  );
  m.add(
    stonePlinth(
      0.15,
      0.032,
      0.08,
      stoneTint,
      stoneDark,
      doorX,
      0.04,
      frontZ + 0.06,
      0.009,
      0.005,
    ),
  );

  const winX = hx + 0.095;
  m.add(box(0.084, 0.082, 0.018, darkWood, winX, 0.225, frontZ + 0.022));
  m.add(
    box(0.062, 0.06, 0.014, 0xe8b86b, winX, 0.225, frontZ + 0.027, 0x8a5219),
  );

  // 4. Козлы с бревном под тёсовым навесом слева
  for (const dx of Array.of(-0.37, -0.14)) {
    m.add(box(0.026, 0.27, 0.026, darkWood, dx, 0.155, 0.35));
  }
  const awning = box(0.28, 0.02, 0.3, roofTint, -0.255, 0.295, 0.21, 0, "wood");
  awning.rotation.x = 0.2;
  m.add(awning);

  for (const kx of Array.of(-0.32, -0.18)) {
    m.add(box(0.02, 0.12, 0.02, darkWood, kx, 0.08, 0.23));
  }
  const workLog = cyl(0.03, 0.03, 0.25, 8, weatheredTimber, -0.25, 0.145, 0.23);
  workLog.rotation.z = Math.PI / 2;
  m.add(workLog);
  const workLogCut = cyl(0.024, 0.024, 0.256, 8, freshCut, -0.25, 0.145, 0.23);
  workLogCut.rotation.z = Math.PI / 2;
  m.add(workLogCut);

  // 5. Колода для колки дров с воткнутым топором
  m.add(cyl(0.064, 0.074, 0.125, 8, agedWood, 0.01, 0.085, 0.27));
  m.add(cyl(0.058, 0.058, 0.01, 8, freshCut, 0.01, 0.15, 0.27));
  const axeHandle = box(0.014, 0.145, 0.014, darkWood, -0.02, 0.205, 0.27);
  axeHandle.rotation.z = 0.38;
  m.add(axeHandle);
  m.add(box(0.044, 0.03, 0.012, iron, 0.01, 0.162, 0.27));

  // 6. Живая анимация: вращающийся точильный круг на деревянной станине
  const grindX = 0.16;
  const grindZ = 0.28;
  m.add(box(0.12, 0.085, 0.085, agedWood, grindX, 0.067, grindZ, 0, "wood"));
  for (const sx of Array.of(grindX - 0.048, grindX + 0.048)) {
    m.add(box(0.018, 0.065, 0.024, darkWood, sx, 0.14, grindZ));
  }

  const medRotor = new THREE.Group();
  medRotor.position.set(grindX, 0.165, grindZ);
  const grindDisc = cyl(0.068, 0.068, 0.024, 16, stoneTint, 0, 0, 0);
  grindDisc.rotation.z = Math.PI / 2;
  medRotor.add(grindDisc);
  const grindAxle = cyl(0.011, 0.011, 0.135, 8, iron, 0, 0, 0);
  grindAxle.rotation.z = Math.PI / 2;
  medRotor.add(grindAxle);
  medRotor.add(box(0.012, 0.042, 0.012, iron, 0.072, 0.016, 0));
  medRotor.add(box(0.034, 0.013, 0.013, weatheredTimber, 0.095, 0.031, 0));
  m.add(medRotor);

  // 7. Штабель строевых брёвен на слегах (справа-сзади)
  m.add(box(0.3, 0.022, 0.42, darkWood, 0.29, 0.034, -0.2, 0, "wood"));
  const logConfigs = Array.of(
    Array.of(0.195, 0.072, -0.2),
    Array.of(0.29, 0.072, -0.2),
    Array.of(0.385, 0.072, -0.2),
    Array.of(0.242, 0.144, -0.2),
    Array.of(0.338, 0.144, -0.2),
    Array.of(0.29, 0.216, -0.2),
  );
  for (const [lx, ly, lz] of logConfigs) {
    const log = cyl(0.04, 0.04, 0.4, 8, weatheredTimber, lx, ly, lz);
    log.rotation.x = Math.PI / 2;
    m.add(log);

    const end1 = cyl(0.032, 0.032, 0.008, 8, freshCut, lx, ly, lz + 0.202);
    end1.rotation.x = Math.PI / 2;
    m.add(end1);

    const end2 = cyl(0.032, 0.032, 0.008, 8, freshCut, lx, ly, lz - 0.202);
    end2.rotation.x = Math.PI / 2;
    m.add(end2);
  }

  for (const dx of Array.of(0.14, 0.44)) {
    for (const dz of Array.of(-0.35, -0.05)) {
      m.add(box(0.024, 0.26, 0.024, darkWood, dx, 0.15, dz));
    }
  }

  // 8. Поленница из цилиндрических поленьев со светлыми торцами (справа спереди)
  const pileX = 0.34;
  const pileZ = 0.25;
  m.add(box(0.16, 0.016, 0.22, darkWood, pileX, 0.033, pileZ, 0, "wood"));
  for (let row = 0; row < 3; row++) {
    for (let col = 0; col < 3; col++) {
      const px = pileX - 0.045 + col * 0.045 + (row % 2) * 0.008;
      const py = 0.058 + row * 0.036;
      const billet = cyl(0.018, 0.018, 0.19, 6, weatheredTimber, px, py, pileZ);
      billet.rotation.x = Math.PI / 2;
      m.add(billet);

      const billetEnd = cyl(0.014, 0.014, 0.195, 6, freshCut, px, py, pileZ);
      billetEnd.rotation.x = Math.PI / 2;
      m.add(billetEnd);
    }
  }

  return { group: m, rotor: medRotor };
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
  for (const dx of Array.of(-0.37, -0.16, 0.05)) {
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
  for (const rx of Array.of(-0.34, -0.23, -0.12, -0.01)) {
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

  for (const [lx, ly] of Array.of(
    Array.of(0.18, 0.065),
    Array.of(0.28, 0.065),
    Array.of(0.38, 0.065),
    Array.of(0.23, 0.14),
    Array.of(0.33, 0.14),
    Array.of(0.28, 0.215),
  )) {
    const log = cyl(0.042, 0.042, 0.46, 8, bark, lx, ly, 0.05);
    log.rotation.x = Math.PI / 2;
    m.add(log);
    const end = cyl(0.034, 0.034, 0.008, 8, cutWood, lx, ly, 0.282);
    end.rotation.x = Math.PI / 2;
    m.add(end);
  }
  for (const dx of Array.of(0.13, 0.43)) {
    for (const dz of Array.of(-0.14, 0.24)) {
      m.add(box(0.025, 0.28, 0.025, iron, dx, 0.16, dz));
    }
  }

  return m;
}

function buildModernLumberjack() {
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
  m.add(box(0.88, 0.03, 0.88, concrete, 0, 0.015, 0));
  m.add(box(0.4, 0.05, 0.46, deckSlab, -0.19, 0.05, -0.11));
  m.add(box(0.38, 0.34, 0.44, wallLight, -0.19, 0.245, -0.11));
  m.add(box(0.4, 0.035, 0.46, accentGreen, -0.19, 0.415, -0.11));
  for (const dx of Array.of(-0.375, -0.19, -0.005)) {
    m.add(box(0.024, 0.36, 0.47, steel, dx, 0.245, -0.11));
  }
  m.add(box(0.26, 0.13, 0.024, 0xbae6fd, -0.19, 0.28, 0.115, 0x38bdf8));
  m.add(box(0.016, 0.135, 0.03, steel, -0.19, 0.28, 0.118));
  m.add(box(0.14, 0.15, 0.022, steel, -0.26, 0.13, 0.115));
  m.add(box(0.18, 0.02, 0.07, accentGreen, -0.26, 0.215, 0.135));
  m.add(pitchedRoof(0.44, 0.16, 0.5, steel, -0.19, 0.43, -0.11));
  m.add(box(0.16, 0.045, 0.34, iron, -0.19, 0.59, -0.11));
  m.add(box(0.14, 0.022, 0.36, 0xbae6fd, -0.19, 0.585, -0.11, 0x38bdf8));
  m.add(pitchedRoof(0.18, 0.04, 0.38, steel, -0.19, 0.615, -0.11));
  m.add(cyl(0.045, 0.045, 0.16, 12, deckSlab, -0.34, 0.48, -0.26));
  m.add(cone(0.052, 0.09, 12, accentGreen, -0.34, 0.6, -0.26));
  const aspPipe = cyl(0.016, 0.016, 0.16, 8, steel, -0.26, 0.5, -0.26);
  aspPipe.rotation.z = Math.PI / 2;
  m.add(aspPipe);
  m.add(cyl(0.05, 0.058, 0.035, 14, steel, -0.11, 0.52, -0.25));
  m.add(cyl(0.042, 0.042, 0.038, 14, iron, -0.11, 0.522, -0.25));
  const modRotor = new THREE.Group();
  modRotor.position.set(-0.11, 0.548, -0.25);
  modRotor.add(cyl(0.014, 0.014, 0.014, 8, wallLight, 0, 0, 0));
  modRotor.add(box(0.088, 0.008, 0.016, brightEmerald, 0, 0, 0, accentGreen));
  modRotor.add(box(0.016, 0.008, 0.088, brightEmerald, 0, 0, 0, accentGreen));
  m.add(modRotor);
  m.add(box(0.38, 0.06, 0.18, steel, -0.19, 0.05, 0.31));
  const activeLog = cyl(0.042, 0.042, 0.3, 8, bark, -0.2, 0.12, 0.31);
  activeLog.rotation.z = Math.PI / 2;
  m.add(activeLog);
  m.add(box(0.08, 0.16, 0.14, 0x0284c7, 0.06, 0.1, -0.25));
  for (const dx of Array.of(0.13, 0.43)) {
    for (const dz of Array.of(-0.14, 0.26)) {
      m.add(box(0.028, 0.38, 0.028, gantryYellow, dx, 0.21, dz));
    }
    m.add(box(0.028, 0.028, 0.44, gantryYellow, dx, 0.4, 0.06));
  }
  m.add(box(0.34, 0.032, 0.04, steel, 0.28, 0.42, 0.06));
  m.add(box(0.07, 0.045, 0.07, iron, 0.28, 0.37, 0.06));
  for (const [lx, ly] of Array.of(
    Array.of(0.18, 0.065),
    Array.of(0.28, 0.065),
    Array.of(0.38, 0.065),
    Array.of(0.23, 0.14),
    Array.of(0.33, 0.14),
    Array.of(0.28, 0.215),
  )) {
    const log = cyl(0.042, 0.042, 0.46, 8, bark, lx, ly, 0.06);
    log.rotation.x = Math.PI / 2;
    m.add(log);
    const end = cyl(0.034, 0.034, 0.008, 8, cutWood, lx, ly, 0.292);
    end.rotation.x = Math.PI / 2;
    m.add(end);
  }
  m.add(cyl(0.015, 0.022, 0.56, 8, iron, 0.34, 0.3, -0.32));
  m.add(box(0.18, 0.02, 0.02, iron, 0.34, 0.56, -0.32));
  return { group: m, rotor: modRotor };
}
export function buildLumberjack(g) {
  const med = buildMedievalLumberjack();
  const industrial = buildIndustrialLumberjack();
  const mod = buildModernLumberjack();
  industrial.visible = false;
  mod.group.visible = false;
  const modPivot = new THREE.Group();
  modPivot.position.copy(mod.rotor.position);
  modPivot.rotation.z = Math.PI / 2;
  mod.rotor.position.set(0, 0, 0);
  mod.rotor.rotation.z = -Math.PI / 2;
  modPivot.add(mod.rotor);
  mod.group.add(modPivot);
  const rotor = new THREE.Group();
  rotor.position.set(0, 0, 0);
  rotor.userData.subRotors = Array.of(med.rotor, modPivot);
  g.add(rotor);
  g.userData.rotor = rotor;
  g.userData.rotorAxis = "x";
  g.add(med.group, industrial, mod.group);
  g.userData.eraModels = {
    medieval: med.group,
    industrial,
    modern: mod.group,
  };
  g.userData.eraChimneys = {
    medieval: Array.of(),
    industrial: Array.of({ x: 0.02, y: 0.91, z: -0.26, color: "dark" }),
    modern: Array.of(),
  };
  g.userData.chimneys = g.userData.eraChimneys.medieval;
  return 0.86;
}
