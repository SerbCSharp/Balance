import * as THREE from "three";
import { box, cyl, pitchedRoof } from "../meshPrimitives.js";

function buildMedievalBakery() {
  const m = new THREE.Group();
  const beamColor = 0x451a03;
  const wallColor = 0xfef3c7;
  const roofColor = 0xc2410c;
  const brickColor = 0x991b1b;
  const darkBrick = 0x7f1d1d;
  const breadGold = 0xd97706;
  const breadCrust = 0xf59e0b;

  m.add(box(0.88, 0.03, 0.88, 0x94a3b8, 0, 0.015, 0));

  m.add(box(0.54, 0.09, 0.54, 0x64748b, -0.13, 0.065, -0.1));
  m.add(box(0.5, 0.34, 0.5, wallColor, -0.13, 0.28, -0.1));

  m.add(box(0.52, 0.035, 0.52, beamColor, -0.13, 0.28, -0.1));
  m.add(box(0.52, 0.035, 0.52, beamColor, -0.13, 0.44, -0.1));
  for (const dx of [-0.37, -0.13, 0.11]) {
    for (const dz of [-0.34, 0.14]) {
      m.add(box(0.035, 0.35, 0.035, beamColor, dx, 0.28, dz));
    }
  }

  m.add(pitchedRoof(0.6, 0.3, 0.58, roofColor, -0.13, 0.45, -0.1));
  m.add(box(0.04, 0.04, 0.6, beamColor, -0.13, 0.75, -0.1));

  m.add(box(0.12, 0.22, 0.03, 0x78350f, -0.24, 0.22, 0.162));
  m.add(box(0.11, 0.11, 0.03, 0xfef08a, -0.02, 0.32, 0.155, 0xf59e0b));

  m.add(box(0.28, 0.32, 0.34, brickColor, 0.27, 0.18, -0.06));
  m.add(box(0.3, 0.04, 0.36, 0x64748b, 0.27, 0.35, -0.06));
  m.add(box(0.15, 0.12, 0.04, 0xf97316, 0.27, 0.18, 0.115, 0xef4444));
  m.add(box(0.09, 0.07, 0.045, 0xfef08a, 0.27, 0.16, 0.12, 0xf59e0b));

  m.add(box(0.18, 0.32, 0.18, darkBrick, 0.27, 0.52, -0.12));
  m.add(box(0.14, 0.22, 0.14, brickColor, 0.27, 0.78, -0.12));
  m.add(box(0.18, 0.035, 0.18, 0x64748b, 0.27, 0.89, -0.12));

  const awning = box(0.34, 0.025, 0.2, roofColor, -0.12, 0.36, 0.24);
  awning.rotation.x = 0.22;
  m.add(awning);

  m.add(box(0.3, 0.12, 0.16, 0x78350f, -0.12, 0.08, 0.28));
  m.add(box(0.28, 0.02, 0.14, 0xfde68a, -0.12, 0.145, 0.28));

  for (const bx of [-0.2, -0.12, -0.04]) {
    m.add(box(0.055, 0.035, 0.08, breadGold, bx, 0.17, 0.26));
    m.add(box(0.045, 0.025, 0.06, breadCrust, bx, 0.185, 0.26));
  }
  m.add(box(0.18, 0.03, 0.045, breadCrust, -0.12, 0.165, 0.32));

  m.add(cyl(0.055, 0.065, 0.13, 8, 0xf8fafc, -0.34, 0.085, 0.24));
  m.add(cyl(0.055, 0.065, 0.12, 8, 0xfef3c7, -0.33, 0.08, 0.35));

  m.add(box(0.22, 0.13, 0.14, 0x78350f, 0.24, 0.085, 0.3));
  m.add(box(0.2, 0.02, 0.15, beamColor, 0.24, 0.155, 0.3));

  return m;
}

function buildIndustrialBakery() {
  const m = new THREE.Group();
  const brick = 0x991b1b;
  const darkBrick = 0x7f1d1d;
  const stone = 0x64748b;
  const trim = 0xe2e8f0;
  const steel = 0x334155;
  const iron = 0x1e293b;
  const oak = 0x78350f;
  const breadGold = 0xd97706;
  const breadCrust = 0xf59e0b;

  m.add(box(0.88, 0.03, 0.88, 0x94a3b8, 0, 0.015, 0));
  m.add(box(0.68, 0.08, 0.54, stone, -0.08, 0.06, -0.1));

  m.add(box(0.64, 0.44, 0.5, brick, -0.08, 0.31, -0.1));
  for (const dx of [-0.38, -0.08, 0.22]) {
    m.add(box(0.045, 0.46, 0.53, darkBrick, dx, 0.31, -0.1));
  }
  m.add(box(0.68, 0.03, 0.54, trim, -0.08, 0.54, -0.1));

  for (const dx of [-0.23, 0.07]) {
    m.add(box(0.13, 0.14, 0.025, 0xfef08a, dx, 0.41, 0.155, 0xf59e0b));
    m.add(box(0.14, 0.018, 0.03, trim, dx, 0.485, 0.155));
    m.add(box(0.014, 0.145, 0.03, iron, dx, 0.41, 0.155));
  }

  m.add(pitchedRoof(0.72, 0.22, 0.56, steel, -0.08, 0.55, -0.1));
  m.add(box(0.32, 0.06, 0.16, iron, -0.08, 0.77, -0.1));
  m.add(pitchedRoof(0.36, 0.06, 0.18, trim, -0.08, 0.8, -0.1));

  m.add(box(0.2, 0.3, 0.2, darkBrick, 0.32, 0.17, -0.18));
  m.add(cyl(0.052, 0.072, 0.68, 12, brick, 0.32, 0.64, -0.18));
  m.add(cyl(0.072, 0.072, 0.03, 12, trim, 0.32, 0.98, -0.18));

  m.add(box(0.14, 0.21, 0.028, iron, -0.23, 0.205, 0.162));
  const canopy = box(0.46, 0.025, 0.18, steel, -0.14, 0.33, 0.23);
  canopy.rotation.x = 0.16;
  m.add(canopy);

  m.add(box(0.42, 0.07, 0.18, oak, -0.15, 0.065, 0.3));
  for (const [lx, ly] of [
    [-0.25, 0.125],
    [-0.08, 0.125],
    [-0.17, 0.185],
  ]) {
    m.add(box(0.14, 0.045, 0.12, 0x92400e, lx, ly, 0.3));
    m.add(box(0.11, 0.025, 0.09, breadGold, lx, ly + 0.03, 0.3));
    m.add(box(0.09, 0.015, 0.07, breadCrust, lx, ly + 0.042, 0.3));
  }

  m.add(cyl(0.055, 0.062, 0.12, 8, 0xf8fafc, 0.15, 0.09, 0.31));
  m.add(cyl(0.055, 0.062, 0.11, 8, 0xfef3c7, 0.26, 0.085, 0.33));
  m.add(box(0.18, 0.12, 0.14, oak, 0.34, 0.09, 0.18));

  return m;
}

function buildModernBakery() {
  const m = new THREE.Group();
  const asphalt = 0x64748b;
  const concrete = 0xcbd5e1;
  const wallWhite = 0xf8fafc;
  const accentOrange = 0xea580c;
  const steel = 0x334155;
  const breadGold = 0xd97706;
  const breadCrust = 0xf59e0b;

  // 1. Асфальтовый двор хлебозавода
  m.add(box(0.88, 0.03, 0.88, asphalt, 0, 0.015, 0));

  // 2. Светлый бетонно-панельный корпус электрического хлебозавода
  m.add(box(0.62, 0.46, 0.5, wallWhite, -0.1, 0.25, -0.1));
  m.add(box(0.64, 0.045, 0.52, accentOrange, -0.1, 0.46, -0.1));
  m.add(box(0.66, 0.03, 0.54, steel, -0.1, 0.495, -0.1));

  // Ленточное остекление пекарного цеха и вытяжной короб на крыше
  for (const dx of [-0.25, 0.05]) {
    m.add(box(0.18, 0.14, 0.025, 0xfef08a, dx, 0.35, 0.155, 0xf59e0b));
  }
  m.add(box(0.28, 0.07, 0.2, concrete, -0.1, 0.545, -0.12));

  // 3. Два силосных бункера бестарного хранения муки (справа-сзади)
  for (const [sx, sz] of [
    [0.31, -0.22],
    [0.31, -0.02],
  ]) {
    m.add(cyl(0.075, 0.075, 0.56, 14, concrete, sx, 0.3, sz));
    m.add(cyl(0.08, 0.08, 0.025, 14, accentOrange, sx, 0.58, sz));
  }

  // 4. Крытая рампа экспедиции и пластиковые/деревянные лотки со свежим хлебом
  m.add(box(0.56, 0.07, 0.2, concrete, -0.1, 0.065, 0.27));
  m.add(box(0.58, 0.024, 0.2, accentOrange, -0.1, 0.32, 0.27));

  for (const [lx, ly] of [
    [-0.24, 0.125],
    [-0.08, 0.125],
    [-0.16, 0.185],
    [0.12, 0.125],
  ]) {
    m.add(box(0.13, 0.042, 0.11, 0x0284c7, lx, ly, 0.29));
    m.add(box(0.1, 0.022, 0.08, breadGold, lx, ly + 0.028, 0.29));
    m.add(box(0.08, 0.014, 0.06, breadCrust, lx, ly + 0.04, 0.29));
  }

  return m;
}

export function buildBakery(g) {
  const medieval = buildMedievalBakery();
  const industrial = buildIndustrialBakery();
  const modern = buildModernBakery();
  industrial.visible = false;
  modern.visible = false;

  g.add(medieval, industrial, modern);
  g.userData.modernAfterTech = "electrification";
  g.userData.eraModels = {
    medieval,
    industrial,
    modern,
  };
  g.userData.eraChimneys = {
    medieval: [{ x: 0.27, y: 0.92, z: -0.12, color: "light" }],
    industrial: [{ x: 0.32, y: 1.02, z: -0.18, color: "light" }],
    modern: [],
  };
  g.userData.chimneys = g.userData.eraChimneys.medieval;

  return 0.96;
}
