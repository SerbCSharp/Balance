import * as THREE from "three";
import { box, cyl, cone, pitchedRoof } from "../meshPrimitives.js";

function buildMedievalWindmill(g) {
  const m = new THREE.Group();
  const beam = 0x451a03;
  const oak = 0x78350f;
  const plank = 0x92400e;
  const stone = 0x64748b;
  const trim = 0x94a3b8;
  const brick = 0x991b1b;
  const sailCloth = 0xfef3c7;

  // 1. Мощёный двор мельницы
  m.add(box(0.88, 0.03, 0.88, 0xcbd5e1, 0, 0.015, 0));

  // 2. Каменное основание и конусная кирпично-деревянная башня
  m.add(cyl(0.24, 0.27, 0.24, 12, stone, -0.05, 0.15, -0.06));
  m.add(cyl(0.255, 0.255, 0.025, 12, trim, -0.05, 0.275, -0.06));

  m.add(cyl(0.16, 0.23, 0.56, 12, brick, -0.05, 0.56, -0.06));
  for (const hy of [0.44, 0.66]) {
    m.add(cyl(0.205, 0.215, 0.022, 12, beam, -0.05, hy, -0.06));
  }

  m.add(box(0.11, 0.2, 0.04, oak, -0.05, 0.14, 0.195));
  m.add(box(0.08, 0.09, 0.03, 0xfef08a, -0.05, 0.54, 0.125, 0xf59e0b));

  // 3. Поворотная шапка мельницы с конической крышей и хвостом-водилом
  m.add(cyl(0.165, 0.17, 0.1, 12, oak, -0.05, 0.89, -0.06));
  m.add(cone(0.19, 0.18, 12, 0x334155, -0.05, 1.03, -0.06));

  const tailPole = cyl(0.012, 0.016, 0.54, 6, beam, -0.05, 0.66, -0.26);
  tailPole.rotation.x = 0.52;
  m.add(tailPole);

  // 4. Крыльевой вал и 4 решетчатых крыла с парусиной (крутятся по Z)
  const shaft = cyl(0.024, 0.028, 0.22, 8, beam, -0.05, 0.89, 0.11);
  shaft.rotation.x = Math.PI / 2;
  m.add(shaft);

  const rotor = new THREE.Group();
  rotor.position.set(-0.05, 0.89, 0.21);

  const hub = cyl(0.042, 0.042, 0.05, 10, oak, 0, 0, 0);
  hub.rotation.x = Math.PI / 2;
  rotor.add(hub);

  for (let i = 0; i < 4; i++) {
    const blade = new THREE.Group();
    blade.rotation.z = (i * Math.PI) / 2;

    blade.add(box(0.022, 0.54, 0.022, beam, 0, 0.27, 0));
    blade.add(box(0.12, 0.4, 0.008, sailCloth, 0.055, 0.33, 0.006));
    for (const ry of [0.16, 0.28, 0.4, 0.51]) {
      blade.add(box(0.13, 0.014, 0.016, plank, 0.055, ry, -0.004));
    }

    rotor.add(blade);
  }

  m.add(rotor);
  g.userData.rotor = rotor;
  g.userData.rotorAxis = "z";

  // 5. Поддон с мешками зерна и белой муки у входа
  m.add(box(0.32, 0.025, 0.16, plank, 0.18, 0.042, 0.29));
  m.add(cyl(0.048, 0.054, 0.11, 8, 0xfef3c7, 0.1, 0.105, 0.29));
  m.add(cyl(0.048, 0.054, 0.1, 8, 0xf8fafc, 0.21, 0.1, 0.28));
  m.add(cyl(0.045, 0.05, 0.095, 8, 0xfde68a, 0.3, 0.098, 0.31));

  const spareStone = cyl(0.095, 0.095, 0.038, 12, trim, -0.34, 0.12, 0.06);
  spareStone.rotation.z = Math.PI / 2 - 0.18;
  m.add(spareStone);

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

  return 1.18;
}
