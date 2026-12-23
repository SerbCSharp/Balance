import * as THREE from "three";
import { box, cyl, pitchedRoof } from "../meshPrimitives.js";

function buildModernElectricMotorPlant() {
  const m = new THREE.Group();
  const concrete = 0x94a3b8;
  const wallLight = 0xf1f5f9;
  const brick = 0x991b1b;
  const steel = 0x334155;
  const iron = 0x1e293b;
  const copper = 0xd97706;
  const motorBlue = 0x2563eb;

  // 1. Бетонный заводской двор
  m.add(box(0.9, 0.03, 0.9, concrete, 0, 0.015, 0));

  // 2. Главный сборочный корпус с кирпичным цоколем и остеклением (слева-сзади)
  m.add(box(0.66, 0.14, 0.52, brick, -0.08, 0.09, -0.12));
  m.add(box(0.66, 0.28, 0.52, wallLight, -0.08, 0.3, -0.12));
  for (const dx of [-0.39, -0.08, 0.23]) {
    m.add(box(0.05, 0.44, 0.55, steel, dx, 0.24, -0.12));
  }

  // Ленточные окна цеха
  for (const dx of [-0.24, 0.08]) {
    m.add(box(0.2, 0.14, 0.025, 0xbae6fd, dx, 0.31, 0.145, 0x38bdf8));
    m.add(box(0.014, 0.145, 0.032, iron, dx, 0.31, 0.153));
  }

  // Пилообразная (шедовая) световая кровля из 3 пролётов
  for (const rz of [-0.28, -0.12, 0.04]) {
    m.add(pitchedRoof(0.68, 0.12, 0.15, steel, -0.08, 0.44, rz));
  }

  // 3. Административно-конструкторская пристройка справа
  m.add(box(0.2, 0.48, 0.44, brick, 0.36, 0.26, -0.14));
  m.add(box(0.22, 0.03, 0.46, concrete, 0.36, 0.51, -0.14));
  m.add(box(0.11, 0.12, 0.025, 0xfef08a, 0.36, 0.38, 0.085, 0xf59e0b));

  // 4. Катушки с медной обмоточной проволокой на поддоне (слева спереди)
  m.add(box(0.32, 0.025, 0.18, 0x78350f, -0.22, 0.04, 0.31));
  for (const sx of [-0.3, -0.14]) {
    const spool = cyl(0.065, 0.065, 0.09, 12, copper, sx, 0.115, 0.31);
    spool.rotation.z = Math.PI / 2;
    m.add(spool);
    for (const fx of [sx - 0.048, sx + 0.048]) {
      const flange = cyl(0.08, 0.08, 0.014, 12, 0x78350f, fx, 0.115, 0.31);
      flange.rotation.z = Math.PI / 2;
      m.add(flange);
    }
  }

  // 5. Готовые промышленные электродвигатели на погрузочной платформе (справа спереди)
  m.add(box(0.34, 0.05, 0.22, concrete, 0.22, 0.05, 0.3));
  for (const mx of [0.13, 0.31]) {
    const body = cyl(0.055, 0.055, 0.13, 12, motorBlue, mx, 0.135, 0.3);
    body.rotation.x = Math.PI / 2;
    m.add(body);
    const shaft = cyl(0.014, 0.014, 0.18, 8, 0xcbd5e1, mx, 0.135, 0.3);
    shaft.rotation.x = Math.PI / 2;
    m.add(shaft);
  }

  return m;
}

function buildFuturisticElectricMotorPlant() {
  const m = new THREE.Group();
  const concrete = 0x94a3b8;
  const wallWhite = 0xf8fafc;
  const motorCyan = 0x38bdf8;
  const deepBlue = 0x0284c7;
  const steel = 0x334155;
  const copper = 0xd97706;

  // 1. Бетонная площадка завода сверхпроводящих приводов
  m.add(box(0.9, 0.03, 0.9, concrete, 0, 0.015, 0));

  // 2. Главный сборочный корпус с панорамным остеклением и синим карнизом (слева-сзади)
  m.add(box(0.62, 0.42, 0.5, wallWhite, -0.1, 0.23, -0.12));
  m.add(box(0.64, 0.045, 0.52, motorCyan, -0.1, 0.428, -0.12, deepBlue));
  m.add(pitchedRoof(0.66, 0.13, 0.54, steel, -0.1, 0.45, -0.12));

  // Стеклянный фасад сборочной линии
  m.add(box(0.44, 0.2, 0.025, 0xbae6fd, -0.1, 0.24, 0.135, motorCyan));
  for (const dx of [-0.31, -0.1, 0.11]) {
    m.add(box(0.024, 0.43, 0.53, steel, dx, 0.23, -0.12));
  }

  // 3. Башня испытаний и силовых инверторов справа-сзади
  m.add(box(0.2, 0.48, 0.44, wallWhite, 0.34, 0.26, -0.14));
  m.add(box(0.22, 0.04, 0.46, deepBlue, 0.34, 0.485, -0.14));
  m.add(box(0.11, 0.14, 0.025, 0xbae6fd, 0.34, 0.34, 0.085, motorCyan));

  // 4. Катушки с обмоткой на металлическом поддоне (слева спереди)
  m.add(box(0.32, 0.03, 0.18, steel, -0.22, 0.042, 0.31));
  for (const sx of [-0.3, -0.14]) {
    const spool = cyl(0.062, 0.062, 0.09, 14, copper, sx, 0.115, 0.31);
    spool.rotation.z = Math.PI / 2;
    m.add(spool);
    for (const fx of [sx - 0.048, sx + 0.048]) {
      const flange = cyl(0.078, 0.078, 0.014, 14, steel, fx, 0.115, 0.31);
      flange.rotation.z = Math.PI / 2;
      m.add(flange);
    }
  }

  // 5. Высокотехнологичные электродвигатели нового поколения на отгрузке (справа спереди)
  m.add(box(0.36, 0.045, 0.22, steel, 0.22, 0.05, 0.3));
  for (const mx of [0.13, 0.31]) {
    const body = cyl(0.058, 0.058, 0.14, 14, wallWhite, mx, 0.135, 0.3);
    body.rotation.x = Math.PI / 2;
    m.add(body);
    const band = cyl(0.062, 0.062, 0.03, 14, motorCyan, mx, 0.135, 0.3);
    band.rotation.x = Math.PI / 2;
    m.add(band);
    const shaft = cyl(0.014, 0.014, 0.19, 10, 0xcbd5e1, mx, 0.135, 0.3);
    shaft.rotation.x = Math.PI / 2;
    m.add(shaft);
  }

  return m;
}

export function buildElectricMotorPlant(g) {
  const modern = buildModernElectricMotorPlant();
  const futuristic = buildFuturisticElectricMotorPlant();
  futuristic.visible = false;

  g.add(modern, futuristic);
  g.userData.eraModels = {
    medieval: modern,
    industrial: modern,
    modern,
    futuristic,
  };

  return 0.64;
}
