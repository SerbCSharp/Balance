import * as THREE from "three";
import { box, cyl, pitchedRoof } from "../meshPrimitives.js";

function buildMedievalWarehouse() {
  const m = new THREE.Group();
  const darkWood = 0x451a03;
  const oakWood = 0x78350f;
  const warmTimber = 0xeab308;
  const lightWall = 0xfef3c7;
  const roofRed = 0xdc2626;
  const lightStone = 0x94a3b8;

  m.add(box(0.88, 0.03, 0.88, 0xcbd5e1, 0, 0.015, 0));
  m.add(box(0.82, 0.14, 0.72, lightStone, 0, 0.09, -0.04));

  m.add(box(0.76, 0.24, 0.66, warmTimber, 0, 0.28, -0.04));
  m.add(box(0.76, 0.18, 0.66, lightWall, 0, 0.49, -0.04));

  m.add(box(0.8, 0.035, 0.7, darkWood, 0, 0.4, -0.04));
  m.add(box(0.8, 0.035, 0.7, darkWood, 0, 0.57, -0.04));

  for (const dx of [-0.37, 0.37]) {
    for (const dz of [-0.36, 0.28]) {
      m.add(box(0.045, 0.42, 0.045, darkWood, dx, 0.37, dz));
    }
  }
  for (const dx of [-0.18, 0.18]) {
    m.add(box(0.035, 0.42, 0.68, darkWood, dx, 0.37, -0.04));
  }

  m.add(box(0.1, 0.09, 0.025, 0xfef08a, -0.27, 0.49, 0.295, 0xf59e0b));
  m.add(box(0.1, 0.09, 0.025, 0xfef08a, 0.27, 0.49, 0.295, 0xf59e0b));
  m.add(box(0.025, 0.09, 0.12, 0xfef08a, 0.385, 0.49, -0.04, 0xf59e0b));

  m.add(pitchedRoof(0.88, 0.38, 0.76, roofRed, 0, 0.58, -0.04));
  m.add(box(0.04, 0.04, 0.78, darkWood, 0, 0.96, -0.04));

  m.add(box(0.12, 0.12, 0.03, 0xfef08a, 0, 0.7, 0.34, 0xf59e0b));

  m.add(box(0.045, 0.045, 0.2, darkWood, 0, 0.86, 0.4));
  m.add(box(0.012, 0.16, 0.012, 0x334155, 0, 0.77, 0.47));
  m.add(box(0.11, 0.1, 0.11, 0xfde68a, 0, 0.66, 0.47));

  // Ворота и накладные брусья (разнесены по Z без Z-fighting)
  m.add(box(0.32, 0.35, 0.025, oakWood, 0, 0.28, 0.295));
  m.add(box(0.018, 0.35, 0.02, darkWood, 0, 0.28, 0.312));
  m.add(box(0.3, 0.025, 0.02, darkWood, 0, 0.36, 0.312));
  m.add(box(0.3, 0.025, 0.02, darkWood, 0, 0.2, 0.312));

  const canopy = box(0.38, 0.03, 0.16, roofRed, 0, 0.47, 0.36);
  canopy.rotation.x = 0.22;
  m.add(canopy);

  m.add(box(0.36, 0.08, 0.12, oakWood, 0, 0.06, 0.35));

  m.add(cyl(0.055, 0.055, 0.14, 10, oakWood, -0.32, 0.1, 0.36));
  m.add(cyl(0.055, 0.055, 0.14, 10, 0x92400e, -0.22, 0.1, 0.38));

  m.add(cyl(0.05, 0.06, 0.12, 8, 0xfef3c7, 0.24, 0.09, 0.37));
  m.add(cyl(0.05, 0.06, 0.11, 8, 0xfde047, 0.34, 0.085, 0.35));
  m.add(box(0.12, 0.11, 0.12, 0xf59e0b, 0.29, 0.18, 0.36));

  return m;
}

function buildIndustrialWarehouse() {
  const m = new THREE.Group();
  const brick = 0x991b1b;
  const darkBrick = 0x7f1d1d;
  const stone = 0x64748b;
  const trim = 0xcbd5e1;
  const steel = 0x334155;
  const iron = 0x1e293b;
  const timber = 0x78350f;

  m.add(box(0.9, 0.03, 0.9, 0x94a3b8, 0, 0.015, 0));
  m.add(box(0.84, 0.12, 0.76, stone, 0, 0.08, -0.02));
  m.add(box(0.86, 0.025, 0.78, trim, 0, 0.145, -0.02));

  m.add(box(0.78, 0.48, 0.62, brick, 0, 0.39, -0.06));
  for (const dx of [-0.38, -0.18, 0.18, 0.38]) {
    m.add(box(0.05, 0.5, 0.66, darkBrick, dx, 0.39, -0.06));
  }
  m.add(box(0.82, 0.03, 0.66, trim, 0, 0.64, -0.06));

  for (const dx of [-0.28, 0.28]) {
    m.add(box(0.12, 0.11, 0.025, 0xfef08a, dx, 0.5, 0.255, 0xf59e0b));
    m.add(box(0.125, 0.015, 0.032, iron, dx, 0.5, 0.262));
    m.add(box(0.015, 0.115, 0.032, iron, dx, 0.5, 0.262));
  }

  m.add(pitchedRoof(0.86, 0.26, 0.7, steel, 0, 0.65, -0.06));
  // Световой фонарь на крыше: стекло ниже каркаса по Y, чтобы не было Z-fighting
  m.add(box(0.36, 0.08, 0.42, iron, 0, 0.9, -0.06));
  m.add(box(0.32, 0.04, 0.44, 0xbae6fd, 0, 0.89, -0.06, 0x38bdf8));
  m.add(pitchedRoof(0.4, 0.07, 0.46, steel, 0, 0.94, -0.06));

  // Ворота и полотно разнесены по Z
  m.add(box(0.3, 0.32, 0.024, iron, 0, 0.31, 0.255));
  m.add(box(0.26, 0.28, 0.02, steel, 0, 0.31, 0.27));
  m.add(box(0.04, 0.05, 0.26, 0xd97706, 0, 0.56, 0.34));
  m.add(box(0.014, 0.14, 0.014, iron, 0, 0.48, 0.44));
  m.add(box(0.12, 0.1, 0.12, timber, 0, 0.37, 0.44));

  const canopy = box(0.76, 0.025, 0.18, steel, 0, 0.48, 0.33);
  canopy.rotation.x = 0.14;
  m.add(canopy);

  m.add(box(0.13, 0.12, 0.13, timber, -0.28, 0.21, 0.31));
  m.add(box(0.11, 0.1, 0.11, 0xd97706, -0.28, 0.32, 0.31));

  m.add(cyl(0.045, 0.045, 0.13, 10, iron, 0.24, 0.22, 0.31));
  m.add(cyl(0.045, 0.045, 0.13, 10, 0x1d4ed8, 0.34, 0.22, 0.31));

  return m;
}

function buildModernWarehouse() {
  const m = new THREE.Group();
  const asphalt = 0x475569;
  const concrete = 0xcbd5e1;
  const wallLight = 0xf8fafc;
  const trimBlue = 0x0284c7;
  const steel = 0x334155;
  const iron = 0x1e293b;
  const amber = 0xf59e0b;

  // 1. Асфальтовый двор и бетонная рампа
  m.add(box(0.9, 0.03, 0.9, asphalt, 0, 0.015, 0));
  m.add(box(0.84, 0.1, 0.74, concrete, 0, 0.07, -0.02));

  // 2. Каркасно-панельный логистический ангар XX века
  m.add(box(0.8, 0.46, 0.6, wallLight, 0, 0.35, -0.06));
  m.add(box(0.82, 0.05, 0.62, trimBlue, 0, 0.56, -0.06));
  for (const dx of [-0.39, -0.13, 0.13, 0.39]) {
    m.add(box(0.03, 0.48, 0.63, steel, dx, 0.35, -0.06));
  }

  // Пологая двускатная кровля со световыми фонарями
  m.add(pitchedRoof(0.86, 0.16, 0.66, steel, 0, 0.58, -0.06));
  for (const dx of [-0.2, 0.2]) {
    m.add(box(0.22, 0.04, 0.46, 0xbae6fd, dx, 0.69, -0.06, 0x38bdf8));
  }

  // Двое широких роллетных ворот с желтыми направляющими
  for (const dx of [-0.22, 0.22]) {
    m.add(box(0.22, 0.28, 0.025, steel, dx, 0.26, 0.245));
    m.add(box(0.24, 0.024, 0.035, amber, dx, 0.41, 0.245));
  }

  // Консольный козырёк над рампой
  m.add(box(0.78, 0.024, 0.16, trimBlue, 0, 0.46, 0.32));

  // 3. Паллеты с товарами и мачта уличного электроосвещения
  m.add(box(0.16, 0.02, 0.14, 0x78350f, -0.26, 0.13, 0.31));
  m.add(box(0.13, 0.11, 0.11, 0xe2e8f0, -0.26, 0.195, 0.31));
  m.add(box(0.13, 0.09, 0.11, amber, 0.26, 0.185, 0.31));

  m.add(cyl(0.015, 0.02, 0.54, 8, iron, 0.39, 0.29, 0.38));
  m.add(box(0.08, 0.022, 0.035, 0xfef08a, 0.36, 0.55, 0.38, amber));

  return m;
}

export function buildWarehouse(g) {
  const medieval = buildMedievalWarehouse();
  const industrial = buildIndustrialWarehouse();
  const modern = buildModernWarehouse();
  industrial.visible = false;
  modern.visible = false;

  g.add(medieval, industrial, modern);
  g.userData.eraModels = {
    medieval,
    industrial,
    modern,
  };

  return 1.06;
}
