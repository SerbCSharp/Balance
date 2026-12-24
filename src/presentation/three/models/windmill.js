import * as THREE from "three";
import { box, cyl, cone, pitchedRoof } from "../meshPrimitives.js";

function buildMedievalWindmill(g) {
  // Архитектура II эпохи (Ренессанс — Голландская шатровая ветряная мельница XVI века)
  const m = new THREE.Group();
  const darkWood = 0x451a03;
  const oakWood = 0x78350f;
  const warmTimber = 0x92400e;
  const plankGold = 0xb45309;
  const stone = 0x64748b;
  const lightStone = 0x94a3b8;
  const brick = 0x991b1b;
  const plasterWall = 0xfef3c7;
  const roofTerracotta = 0x9a3412;
  const roofDark = 0x7c2d12;
  const sailCloth = 0xfef3c7;
  const sailStripe = 0xd97706;
  const iron = 0x1e293b;

  // 1. Мощёный булыжником двор мельницы с каменным поребриком
  m.add(box(0.9, 0.03, 0.9, lightStone, 0, 0.015, 0));
  m.add(box(0.84, 0.01, 0.84, 0xcbd5e1, 0, 0.035, 0));

  const mx = -0.05;
  const mz = -0.05;

  // 2. Стройный восьмигранный кирпичный цоколь-склад с каменным поясом (y = 0.04..0.32)
  m.add(cyl(0.2, 0.22, 0.055, 8, stone, mx, 0.068, mz));
  m.add(cyl(0.185, 0.2, 0.22, 8, brick, mx, 0.205, mz));
  m.add(cyl(0.196, 0.196, 0.022, 8, lightStone, mx, 0.32, mz));

  // Окованные ворота в цоколе мельницы с каменным порталом
  m.add(box(0.125, 0.19, 0.032, lightStone, mx, 0.155, mz + 0.175));
  m.add(box(0.098, 0.17, 0.036, oakWood, mx, 0.145, mz + 0.178));
  m.add(box(0.012, 0.17, 0.04, darkWood, mx, 0.145, mz + 0.18));

  // 3. Компактная круговая галерея мельника (y = 0.34, верх перил на y = 0.405)
  m.add(cyl(0.225, 0.225, 0.018, 12, oakWood, mx, 0.34, mz));
  for (let i = 0; i < 8; i++) {
    const a = (i * Math.PI) / 4 + 0.2;
    const px = mx + Math.cos(a) * 0.212;
    const pz = mz + Math.sin(a) * 0.212;
    m.add(box(0.014, 0.058, 0.014, darkWood, px, 0.376, pz));

    const strut = box(
      0.014,
      0.08,
      0.014,
      darkWood,
      mx + Math.cos(a) * 0.192,
      0.298,
      mz + Math.sin(a) * 0.192,
    );
    strut.rotation.z = -Math.cos(a) * 0.48;
    strut.rotation.x = Math.sin(a) * 0.48;
    m.add(strut);
  }
  for (let i = 0; i < 12; i++) {
    const a = (i * Math.PI) / 6;
    const rail = box(
      0.122,
      0.012,
      0.012,
      darkWood,
      mx + Math.cos(a) * 0.212,
      0.405,
      mz + Math.sin(a) * 0.212,
    );
    rail.rotation.y = -a + Math.PI / 2;
    m.add(rail);
  }

  // 4. Высокий стройный 12-гранный корпус шатровой башни (y = 0.35..0.94)
  m.add(cyl(0.135, 0.18, 0.59, 12, plasterWall, mx, 0.645, mz));
  for (const [hy, rad] of [
    [0.54, 0.168],
    [0.74, 0.152],
  ]) {
    m.add(cyl(rad, rad + 0.003, 0.018, 12, darkWood, mx, hy, mz));
  }

  // Окно башни с каменным подоконником (без крестов)
  m.add(box(0.076, 0.085, 0.03, darkWood, mx, 0.64, mz + 0.155));
  m.add(box(0.056, 0.064, 0.034, 0xfef08a, mx, 0.64, mz + 0.158, 0xf59e0b));
  m.add(box(0.09, 0.014, 0.038, lightStone, mx, 0.594, mz + 0.157));

  // 5. Поворотная шапка мельницы со шпилем (без торчащей палки сзади)
  m.add(cyl(0.145, 0.145, 0.022, 12, darkWood, mx, 0.95, mz));
  m.add(cyl(0.135, 0.142, 0.075, 12, oakWood, mx, 0.998, mz));
  m.add(cone(0.165, 0.165, 12, roofTerracotta, mx, 1.115, mz));
  m.add(cyl(0.01, 0.013, 0.07, 6, iron, mx, 1.22, mz));

  // 6. Плотно посаженная головка вала (z = mz + 0.185) и длинные размашистые крылья без Z-fighting
  const shaft = cyl(0.026, 0.032, 0.11, 8, darkWood, mx, 1.0, mz + 0.135);
  shaft.rotation.x = Math.PI / 2;
  m.add(shaft);

  const rotor = new THREE.Group();
  rotor.position.set(mx, 1.0, mz + 0.185);

  const hub = cyl(0.04, 0.04, 0.044, 10, oakWood, 0, 0, 0);
  hub.rotation.x = Math.PI / 2;
  rotor.add(hub);
  const hubBand = cyl(0.044, 0.044, 0.014, 10, iron, 0, 0, 0);
  hubBand.rotation.x = Math.PI / 2;
  rotor.add(hubBand);

  for (let i = 0; i < 4; i++) {
    const blade = new THREE.Group();
    blade.rotation.z = (i * Math.PI) / 2;

    blade.add(box(0.022, 0.56, 0.022, darkWood, 0, 0.28, 0));
    blade.add(box(0.026, 0.43, 0.008, plankGold, -0.018, 0.335, 0.004));
    blade.add(box(0.118, 0.43, 0.008, sailCloth, 0.056, 0.335, 0.006));
    // Оранжевая кайма слегка толще (0.011 против 0.008) — никакого мерцания!
    blade.add(box(0.122, 0.04, 0.011, sailStripe, 0.056, 0.531, 0.006));
    for (const ry of [0.14, 0.27, 0.4, 0.53]) {
      blade.add(box(0.148, 0.013, 0.015, warmTimber, 0.044, ry, -0.004));
    }

    rotor.add(blade);
  }

  m.add(rotor);
  g.userData.rotor = rotor;
  g.userData.rotorAxis = "z";

  // 7. Детализированный фахверковый амбар-пристрой (слева-сзади)
  const sx = -0.26;
  const sz = -0.21;
  m.add(box(0.24, 0.04, 0.26, stone, sx, 0.06, sz));
  m.add(box(0.23, 0.16, 0.25, plasterWall, sx, 0.16, sz));
  m.add(box(0.25, 0.022, 0.27, darkWood, sx, 0.245, sz));

  // Угловые фахверковые стойки пристроя
  for (const dx of [-0.105, 0.105]) {
    for (const dz of [-0.115, 0.115]) {
      m.add(box(0.022, 0.17, 0.022, darkWood, sx + dx, 0.16, sz + dz));
    }
  }

  // Окошко со ставнями на противоположной (задней) стене пристроя и дверь на боковой стене
  m.add(box(0.068, 0.072, 0.02, darkWood, sx, 0.165, sz - 0.126));
  m.add(box(0.05, 0.054, 0.024, 0xfef08a, sx, 0.165, sz - 0.128, 0xf59e0b));
  m.add(box(0.016, 0.062, 0.022, warmTimber, sx - 0.038, 0.165, sz - 0.127));
  m.add(box(0.016, 0.062, 0.022, warmTimber, sx + 0.038, 0.165, sz - 0.127));

  m.add(box(0.02, 0.135, 0.08, oakWood, sx - 0.116, 0.145, sz + 0.02));
  m.add(box(0.022, 0.135, 0.012, darkWood, sx - 0.118, 0.145, sz + 0.02));

  // Двускатная крыша пристроя с коньком и ветровыми досками (причелинами)
  const shedRoof = pitchedRoof(0.28, 0.12, 0.3, roofDark, sx, 0.256, sz);
  shedRoof.rotation.y = Math.PI / 2;
  m.add(shedRoof);
  m.add(box(0.31, 0.022, 0.022, darkWood, sx, 0.376, sz));

  for (const [bz, rot] of [
    [-0.07, -0.71],
    [0.07, 0.71],
  ]) {
    const barge = box(
      0.022,
      0.018,
      0.185,
      darkWood,
      sx - 0.144,
      0.315,
      sz + bz,
    );
    barge.rotation.x = rot;
    m.add(barge);
  }

  // 8. Поддон с мешками муки/зерна, окованные жёрнова с отверстием и ручная тележка (спереди)
  m.add(box(0.32, 0.025, 0.16, plankGold, 0.2, 0.052, 0.3));
  m.add(cyl(0.046, 0.052, 0.11, 8, plasterWall, 0.12, 0.115, 0.3));
  m.add(cyl(0.046, 0.052, 0.1, 8, 0xffffff, 0.22, 0.11, 0.29));
  m.add(cyl(0.044, 0.048, 0.095, 8, 0xfde68a, 0.31, 0.107, 0.32));

  // Ручная двухколёсная тележка мельника
  m.add(box(0.14, 0.036, 0.12, oakWood, -0.28, 0.092, 0.31));
  m.add(cyl(0.036, 0.042, 0.085, 8, 0xffffff, -0.28, 0.15, 0.31));
  for (const ox of [-0.36, -0.2]) {
    const w = cyl(0.042, 0.042, 0.016, 12, darkWood, ox, 0.082, 0.31);
    w.rotation.z = Math.PI / 2;
    m.add(w);
  }
  m.add(box(0.014, 0.014, 0.09, darkWood, -0.31, 0.082, 0.38));
  m.add(box(0.014, 0.014, 0.09, darkWood, -0.25, 0.082, 0.38));

  return m;
}

function buildModernFlourMill() {
  const m = new THREE.Group();
  const asphalt = 0x64748b;
  const concrete = 0xcbd5e1;
  const wallWhite = 0xf8fafc;
  const accentBlue = 0x0284c7;
  const steel = 0x334155;
  const iron = 0x1e293b;
  const copper = 0xd97706;

  // 1. Асфальтовый двор электрического мукомольного комбината
  m.add(box(0.88, 0.03, 0.88, asphalt, 0, 0.015, 0));

  // 2. Трёхэтажный вальцовый корпус мельницы (слева-сзади)
  m.add(box(0.5, 0.56, 0.48, wallWhite, -0.15, 0.3, -0.12));
  m.add(box(0.52, 0.04, 0.5, accentBlue, -0.15, 0.56, -0.12));
  m.add(pitchedRoof(0.54, 0.14, 0.52, steel, -0.15, 0.58, -0.12));

  // Окна этажей вальцового цеха
  for (const fy of [0.26, 0.45]) {
    for (const dx of [-0.26, -0.04]) {
      m.add(box(0.13, 0.1, 0.025, 0xbae6fd, dx, fy, 0.125, 0x38bdf8));
    }
  }

  // 3. Два высоких бетонных зерновых силоса и норийная башня (справа-сзади)
  for (const sz of [-0.24, -0.02]) {
    m.add(cyl(0.095, 0.095, 0.78, 16, concrete, 0.27, 0.41, sz));
    m.add(cone(0.105, 0.1, 16, accentBlue, 0.27, 0.85, sz));
  }
  // Верхняя галерея над силосами
  m.add(box(0.46, 0.07, 0.12, steel, 0.06, 0.77, -0.13));

  // 4. Трансформаторная будка электропривода вальцов (справа спереди)
  m.add(box(0.18, 0.18, 0.18, steel, 0.3, 0.11, 0.26));
  for (const dz of [0.21, 0.31]) {
    m.add(cyl(0.014, 0.018, 0.07, 8, copper, 0.3, 0.235, dz));
  }
  m.add(box(0.024, 0.48, 0.024, iron, 0.36, 0.26, 0.36));

  // 5. Рампа погрузки и паллеты с белыми мешками муки (слева спереди)
  m.add(box(0.46, 0.06, 0.18, concrete, -0.14, 0.05, 0.28));
  m.add(box(0.48, 0.022, 0.18, accentBlue, -0.14, 0.26, 0.28));

  for (const [mx, my, col] of [
    [-0.26, 0.11, 0xffffff],
    [-0.14, 0.11, 0xfef3c7],
    [-0.02, 0.11, 0xffffff],
    [-0.2, 0.16, 0xf8fafc],
    [-0.08, 0.16, 0xffffff],
  ]) {
    m.add(box(0.1, 0.045, 0.12, col, mx, my, 0.29));
  }

  return m;
}

export function buildWindmill(g) {
  const medieval = buildMedievalWindmill(g);
  const modern = buildModernFlourMill();
  modern.visible = false;

  g.add(medieval, modern);
  g.userData.eraModels = {
    medieval,
    industrial: medieval,
    modern,
  };

  return 1.32;
}
