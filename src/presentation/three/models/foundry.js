import * as THREE from "three";
import { box, cyl, cone, pitchedRoof } from "../meshPrimitives.js";

function buildMedievalFoundry() {
  // Архитектура II эпохи (Ренессанс — Пушечно-колокольный литейный двор XVI века)
  const m = new THREE.Group();
  const stone = 0x64748b;
  const darkStone = 0x475569;
  const lightStone = 0x94a3b8;
  const travertine = 0xcbd5e1;
  const brick = 0x991b1b;
  const darkBrick = 0x7f1d1d;
  const coppiTile = 0xb91c1c;
  const limePlaster = 0xfef3c7;
  const clayMold = 0xd97706;
  const darkWood = 0x451a03;
  const oakWood = 0x78350f;
  const warmTimber = 0x92400e;
  const iron = 0x1e293b;
  const steel = 0x334155;
  const bronze = 0xb45309;
  const copper = 0xd97706;

  // 1. Каменно-песчаный литейный двор с поребриком (верх y = 0.04)
  m.add(box(0.9, 0.03, 0.9, darkStone, 0, 0.015, 0));
  m.add(box(0.84, 0.01, 0.84, stone, 0, 0.035, 0));

  // 2. Отражательная пламенная печь из огнеупорного кирпича с железными стяжками (слева-сзади)
  const fx = -0.24;
  const fz = -0.18;

  m.add(box(0.32, 0.06, 0.34, darkStone, fx, 0.065, fz));
  m.add(box(0.28, 0.32, 0.3, brick, fx, 0.255, fz));

  // Кирпичные контрфорсы и железные стяжные ленты против распора
  for (const dx of [fx - 0.145, fx + 0.145]) {
    for (const dz of [fz - 0.145, fz + 0.145]) {
      m.add(box(0.036, 0.33, 0.036, darkBrick, dx, 0.255, dz));
    }
  }
  for (const hy of [0.18, 0.33]) {
    m.add(box(0.305, 0.014, 0.325, iron, fx, hy, fz));
  }

  // Свод печи
  const vault = cyl(0.142, 0.142, 0.306, 14, darkBrick, fx, 0.415, fz);
  vault.rotation.x = Math.PI / 2;
  m.add(vault);

  // Пылающее устье плавильной печи
  m.add(box(0.16, 0.14, 0.026, darkStone, fx, 0.185, fz + 0.154));
  m.add(box(0.105, 0.095, 0.03, 0xf97316, fx, 0.17, fz + 0.158, 0xef4444));
  m.add(box(0.062, 0.058, 0.034, 0xfef08a, fx, 0.158, fz + 0.161, 0xf59e0b));

  // Высокая кирпичная труба печи с тосканским искрогасителем (верх y = 0.96)
  m.add(box(0.14, 0.36, 0.14, darkBrick, -0.25, 0.67, -0.22));
  m.add(box(0.18, 0.024, 0.18, travertine, -0.25, 0.85, -0.22));
  m.add(box(0.16, 0.048, 0.16, brick, -0.25, 0.885, -0.22));
  m.add(box(0.19, 0.024, 0.19, travertine, -0.25, 0.92, -0.22));

  // 3. Модельная фахверковая мастерская для вытачивания шаблонов форм (справа-сзади)
  const wx = 0.18;
  const wz = -0.18;

  m.add(box(0.4, 0.055, 0.34, darkStone, wx, 0.062, wz));
  m.add(box(0.36, 0.28, 0.3, limePlaster, wx, 0.23, wz));
  for (const dx of [wx - 0.172, wx + 0.172]) {
    for (const dz of [wz - 0.142, wz + 0.142]) {
      m.add(box(0.028, 0.29, 0.028, darkWood, dx, 0.23, dz));
    }
  }
  m.add(box(0.38, 0.022, 0.32, darkWood, wx, 0.375, wz));

  // Терракотовая кровля coppi с деревянными консолями и окнами без крестов
  m.add(pitchedRoof(0.44, 0.17, 0.38, coppiTile, wx, 0.386, wz));
  m.add(box(0.028, 0.028, 0.4, darkWood, wx, 0.556, wz));
  for (const cx of [wx - 0.13, wx, wx + 0.13]) {
    m.add(box(0.018, 0.024, 0.05, darkWood, cx, 0.365, wz + 0.165));
  }
  m.add(box(0.095, 0.16, 0.022, oakWood, wx - 0.08, 0.17, wz + 0.152));
  m.add(box(0.085, 0.088, 0.022, travertine, wx + 0.08, 0.24, wz + 0.152));
  m.add(
    box(0.062, 0.066, 0.026, 0xfef08a, wx + 0.08, 0.24, wz + 0.155, 0xf59e0b),
  );

  // 4. Литейная яма с колокольно-пушечной опокой и огненным жёлобом от печи (по центру)
  const pitX = -0.05;
  const pitZ = 0.09;

  // Каменный венец литейной ямы
  m.add(cyl(0.145, 0.155, 0.036, 16, lightStone, pitX, 0.055, pitZ));
  m.add(cyl(0.12, 0.12, 0.04, 16, 0x1e293b, pitX, 0.056, pitZ));

  // Глиняная формовочная опока колокола/орудия, стянутая железными обручами
  m.add(cyl(0.072, 0.092, 0.17, 14, clayMold, pitX, 0.14, pitZ));
  for (const hy of [0.095, 0.145, 0.195]) {
    m.add(cyl(0.092, 0.092, 0.012, 14, iron, pitX, hy, pitZ));
  }
  // Расплавленный металл в литниковой чаше наверху опоки
  m.add(cyl(0.048, 0.048, 0.014, 12, 0xf97316, pitX, 0.228, pitZ, 0xef4444));

  // Огнеупорный жёлоб с раскалённым металлом от печи к литниковой чаше
  const trough = box(0.042, 0.028, 0.2, darkStone, -0.15, 0.21, -0.01);
  trough.rotation.y = 0.72;
  trough.rotation.x = 0.18;
  m.add(trough);
  const lavaStream = box(
    0.02,
    0.014,
    0.19,
    0xf97316,
    -0.15,
    0.222,
    -0.01,
    0xef4444,
  );
  lavaStream.rotation.y = 0.72;
  lavaStream.rotation.x = 0.18;
  m.add(lavaStream);

  // 5. Живая анимация: поворотный литейный кран-укосина с воротом над ямой (medRotor)
  const craneX = 0.1;
  const craneZ = 0.06;
  m.add(box(0.042, 0.46, 0.042, darkWood, craneX, 0.27, craneZ));

  // Вращающийся ворот подъёмного ворота на мачте крана (medRotor, ось X)
  const medRotor = new THREE.Group();
  medRotor.position.set(craneX, 0.22, craneZ + 0.032);
  const drum = cyl(0.018, 0.018, 0.11, 10, oakWood, 0, 0, 0);
  drum.rotation.z = Math.PI / 2;
  medRotor.add(drum);
  medRotor.add(box(0.012, 0.068, 0.012, iron, 0.065, 0.022, 0));
  medRotor.add(box(0.032, 0.012, 0.012, warmTimber, 0.08, 0.052, 0));
  m.add(medRotor);

  // Стрела крана и подвесной захват над опокой
  const jib = box(
    0.032,
    0.032,
    0.22,
    oakWood,
    craneX - 0.08,
    0.48,
    craneZ + 0.02,
  );
  jib.rotation.y = 1.35;
  m.add(jib);
  const strut = box(
    0.024,
    0.024,
    0.16,
    warmTimber,
    craneX - 0.05,
    0.39,
    craneZ + 0.01,
  );
  strut.rotation.y = 1.35;
  strut.rotation.x = 0.72;
  m.add(strut);
  m.add(box(0.01, 0.16, 0.01, iron, pitX, 0.39, pitZ));

  // 6. Готовые отливки и сырьё: бронзовый колокол, ствол пушки на подкладках и слитки (спереди)
  // Отлитый церковный колокол на деревянных брусьях (слева спереди)
  m.add(box(0.14, 0.02, 0.14, darkWood, -0.28, 0.05, 0.27));
  m.add(cone(0.054, 0.1, 12, bronze, -0.28, 0.11, 0.27));
  m.add(cyl(0.06, 0.06, 0.016, 12, copper, -0.28, 0.068, 0.27));

  // Ствол бронзовой пушки на деревянных колодках и пирамидка ядер (по центру спереди)
  m.add(box(0.18, 0.024, 0.09, oakWood, 0.02, 0.052, 0.31));
  const cannon = cyl(0.024, 0.034, 0.24, 12, bronze, 0.02, 0.092, 0.31);
  cannon.rotation.z = Math.PI / 2 - 0.08;
  m.add(cannon);
  const breech = cyl(0.038, 0.038, 0.022, 12, copper, -0.095, 0.084, 0.31);
  breech.rotation.z = Math.PI / 2 - 0.08;
  m.add(breech);

  // Штабель медных и оловянных чушек (справа спереди)
  m.add(box(0.22, 0.02, 0.16, darkWood, 0.29, 0.048, 0.29));
  for (let row = 0; row < 2; row++) {
    for (let col = 0; col < 3; col++) {
      const colMat = (row + col) % 2 === 0 ? copper : steel;
      m.add(
        box(
          0.032,
          0.022,
          0.11,
          colMat,
          0.23 + col * 0.042,
          0.068 + row * 0.024,
          0.29,
        ),
      );
    }
  }

  return { group: m, rotor: medRotor };
}

function buildIndustrialFoundry() {
  const m = new THREE.Group();
  const concrete = 0x475569;
  const brick = 0x991b1b;
  const darkBrick = 0x7f1d1d;
  const steel = 0x334155;
  const iron = 0x1e293b;
  const brass = 0xd97706;
  const brightSteel = 0xcbd5e1;

  m.add(box(0.88, 0.03, 0.88, concrete, 0, 0.015, 0));

  m.add(box(0.66, 0.44, 0.5, brick, -0.06, 0.24, -0.12));
  for (const dx of [-0.36, -0.06, 0.24]) {
    m.add(box(0.045, 0.46, 0.53, darkBrick, dx, 0.24, -0.12));
  }
  m.add(pitchedRoof(0.72, 0.2, 0.56, steel, -0.06, 0.46, -0.12));
  m.add(box(0.32, 0.07, 0.14, iron, -0.06, 0.67, -0.12));

  for (const dx of [-0.2, 0.08]) {
    m.add(box(0.14, 0.12, 0.025, 0xfef08a, dx, 0.3, 0.135, 0xf59e0b));
  }

  for (const [cx, cz] of [
    [-0.3, -0.22],
    [0.32, -0.2],
  ]) {
    m.add(cyl(0.085, 0.095, 0.54, 14, iron, cx, 0.29, cz));
    m.add(cyl(0.098, 0.098, 0.022, 14, brass, cx, 0.36, cz));
    m.add(cyl(0.065, 0.085, 0.34, 12, steel, cx, 0.72, cz));
  }

  m.add(box(0.36, 0.03, 0.04, steel, -0.06, 0.22, 0.24));
  m.add(cyl(0.065, 0.055, 0.12, 12, iron, -0.06, 0.14, 0.24));
  m.add(cyl(0.052, 0.052, 0.01, 12, 0xf97316, -0.06, 0.202, 0.24, 0xef4444));

  for (const [fx, fz] of [
    [0.14, 0.24],
    [0.29, 0.24],
  ]) {
    m.add(box(0.12, 0.075, 0.14, steel, fx, 0.065, fz));
    m.add(box(0.13, 0.015, 0.15, iron, fx, 0.065, fz));
  }
  m.add(cyl(0.045, 0.045, 0.1, 12, brightSteel, -0.28, 0.08, 0.29));

  return m;
}

function buildModernFoundry() {
  const m = new THREE.Group();
  const concrete = 0x64748b;
  const wallLight = 0xf1f5f9;
  const accentBlue = 0x0284c7;
  const steel = 0x334155;
  const iron = 0x1e293b;
  const orangeRobot = 0xea580c;
  const brightSteel = 0xcbd5e1;

  m.add(box(0.88, 0.03, 0.88, concrete, 0, 0.015, 0));

  m.add(box(0.7, 0.46, 0.5, wallLight, -0.04, 0.25, -0.12));
  m.add(box(0.72, 0.045, 0.52, accentBlue, -0.04, 0.46, -0.12));
  m.add(pitchedRoof(0.74, 0.16, 0.54, steel, -0.04, 0.485, -0.12));

  for (const dx of [-0.22, 0.14]) {
    m.add(box(0.18, 0.13, 0.025, 0xbae6fd, dx, 0.31, 0.135, 0x38bdf8));
  }

  m.add(box(0.24, 0.2, 0.2, steel, 0.3, 0.12, -0.24));
  m.add(cyl(0.04, 0.05, 0.52, 12, wallLight, 0.3, 0.46, -0.24));
  m.add(cyl(0.044, 0.044, 0.05, 12, accentBlue, 0.3, 0.68, -0.24));

  for (const fx of [-0.22, -0.02]) {
    m.add(cyl(0.075, 0.08, 0.15, 14, steel, fx, 0.1, 0.26));
    m.add(cyl(0.06, 0.06, 0.012, 14, 0x38bdf8, fx, 0.178, 0.26, 0x0284c7));
  }

  m.add(cyl(0.045, 0.055, 0.05, 10, iron, 0.18, 0.055, 0.27));
  const arm = box(0.028, 0.16, 0.028, orangeRobot, 0.14, 0.14, 0.27);
  arm.rotation.z = 0.48;
  m.add(arm);

  m.add(box(0.16, 0.025, 0.16, iron, 0.32, 0.04, 0.28));
  m.add(cyl(0.05, 0.05, 0.11, 14, brightSteel, 0.32, 0.11, 0.28));

  return m;
}

export function buildFoundry(g) {
  const med = buildMedievalFoundry();
  const industrial = buildIndustrialFoundry();
  const modern = buildModernFoundry();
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
    medieval: [{ x: -0.25, y: 0.99, z: -0.22, color: "dark" }],
    industrial: [
      { x: -0.3, y: 0.93, z: -0.22, color: "dark" },
      { x: 0.32, y: 0.93, z: -0.2, color: "dark" },
    ],
    modern: [{ x: 0.3, y: 0.76, z: -0.24, color: "light" }],
  };
  g.userData.chimneys = g.userData.eraChimneys.medieval;
  g.userData.sparks = [{ x: -0.24, y: 0.18, z: -0.02, scale: 0.18 }];
  return 1.02;
}
