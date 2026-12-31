import * as THREE from "three";
import { box, cyl } from "../../meshPrimitives.js";
import {
  buildMillWaterSystem,
  buildArchedFirebox,
} from "../../prefabs/era2Prefabs.js";

export function buildRenaissanceBlastFurnace() {
  // Архитектура II эпохи (Ренессанс — Валлонско-итальянская доменная печь altoforno XVI века)
  const m = new THREE.Group();
  const darkGround = 0x44403c;
  const darkWood = 0x451a03;
  const oakWood = 0x78350f;
  const warmTimber = 0x92400e;
  const stone = 0x64748b;
  const darkStone = 0x475569;
  const lightStone = 0x94a3b8;
  const travertine = 0xcbd5e1;
  const brick = 0x991b1b;
  const darkBrick = 0x7f1d1d;
  const sandBed = 0xd97706;
  const fireOrange = 0xf97316;
  const iron = 0x1e293b;
  const castIron = 0x334155;
  const charcoalBlack = 0x0f172a;
  const ironOre = 0x7c2d12;

  // 1. Загородная площадка металлургического двора
  m.add(box(0.88, 0.03, 0.88, darkGround, 0, 0.015, 0));

  // 2. Водовод-акведук и верхнебойное водяное колесо (префаб buildMillWaterSystem)
  const wheelZ = -0.15;
  const waterSys = buildMillWaterSystem({
    wheelX: -0.33,
    wheelZ,
    wheelRadius: 0.145,
    wheelWidth: 0.088,
    wheelY: 0.19,
    axleLen: 0.24,
    axleCenterX: -0.25,
    flumeY: 0.36,
    stoneColor: stone,
    oakColor: oakWood,
    darkWood,
    timberColor: warmTimber,
  });
  m.add(waterSys.group);

  // 3. Массивная ступенчатая шахта доменной печи с контрфорсами и железными бандажами (справа-сзади)
  const fx = 0.08;
  const fz = -0.15;

  m.add(box(0.46, 0.05, 0.44, darkStone, fx, 0.055, fz));
  m.add(box(0.42, 0.26, 0.4, stone, fx, 0.21, fz));

  for (const dx of Array.of(fx - 0.195, fx + 0.195)) {
    for (const dz of Array.of(fz - 0.185, fz + 0.185)) {
      m.add(box(0.055, 0.27, 0.055, darkStone, dx, 0.215, dz));
      m.add(box(0.064, 0.022, 0.064, travertine, dx, 0.355, dz));
    }
  }

  m.add(box(0.44, 0.026, 0.42, travertine, fx, 0.353, fz));
  m.add(box(0.32, 0.27, 0.3, brick, fx, 0.501, fz));

  for (const hy of Array.of(0.27, 0.31)) {
    m.add(box(0.446, 0.014, 0.426, iron, fx, hy, fz));
  }
  for (const hy of Array.of(0.43, 0.56)) {
    m.add(box(0.336, 0.014, 0.316, iron, fx, hy, fz));
  }

  m.add(box(0.38, 0.024, 0.36, travertine, fx, 0.648, fz));
  m.add(box(0.24, 0.1, 0.24, darkBrick, fx, 0.71, fz));
  m.add(box(0.27, 0.022, 0.27, travertine, fx, 0.77, fz));
  m.add(box(0.16, 0.012, 0.16, fireOrange, fx, 0.784, fz, fireOrange));

  // Сводчатое выпускное устье горна с пылающим чугуном (префаб buildArchedFirebox)
  m.add(
    buildArchedFirebox({
      x: fx,
      z: fz + 0.204,
      baseY: 0.08,
      legH: 0.1,
      innerR: 0.056,
      archThick: 0.024,
      depth: 0.036,
      wallColor: stone,
      keystoneColor: travertine,
      pillarColor: lightStone,
      fireColor: fireOrange,
      fireEmissive: fireOrange,
      emissiveIntensity: 0.35,
    }),
  );

  // 4. Большие кожаные клиновые воздуходувные мехи между колесом и фурмой печи
  m.add(box(0.11, 0.08, 0.15, oakWood, -0.17, 0.07, wheelZ));
  const bellowsTop = box(0.12, 0.02, 0.16, warmTimber, -0.17, 0.135, wheelZ);
  bellowsTop.rotation.z = -0.16;
  m.add(bellowsTop);
  const tuyere = cyl(0.016, 0.024, 0.08, 8, iron, -0.11, 0.125, wheelZ);
  tuyere.rotation.z = Math.PI / 2;
  m.add(tuyere);

  // 5. Литейный двор перед печью: песчаное русло с расплавленным чугуном и чугунные чушки
  m.add(box(0.26, 0.024, 0.24, sandBed, fx, 0.042, 0.22));
  m.add(box(0.032, 0.012, 0.22, fireOrange, fx, 0.056, 0.21, fireOrange));
  for (const rz of Array.of(0.16, 0.22, 0.28)) {
    m.add(box(0.19, 0.01, 0.024, fireOrange, fx, 0.055, rz, fireOrange));
  }

  m.add(box(0.18, 0.016, 0.15, darkWood, 0.31, 0.038, 0.26));
  for (let row = 0; row < 3; row++) {
    for (let col = 0; col < 2; col++) {
      m.add(
        box(
          0.13,
          0.02,
          0.036,
          castIron,
          0.31,
          0.056 + row * 0.022,
          0.23 + col * 0.055,
        ),
      );
    }
  }

  // 6. Кучи железной руды и древесного угля для шихты
  m.add(cyl(0.026, 0.072, 0.06, 10, ironOre, -0.17, 0.06, 0.2));
  m.add(cyl(0.026, 0.072, 0.06, 10, charcoalBlack, -0.17, 0.06, 0.34));

  return { group: m, rotor: waterSys.rotor };
}
