import * as THREE from "three";
import { box, cyl, pitchedRoof } from "../meshPrimitives.js";

function buildMedievalIronMine() {
  const m = new THREE.Group();

  m.add(box(0.88, 0.03, 0.88, 0x64748b, 0, 0.015, 0));

  m.add(box(0.86, 0.46, 0.48, 0x475569, 0, 0.24, -0.18));
  m.add(box(0.62, 0.36, 0.36, 0x64748b, -0.1, 0.56, -0.22));
  m.add(box(0.38, 0.28, 0.28, 0x475569, -0.18, 0.82, -0.24));
  m.add(box(0.36, 0.26, 0.28, 0x64748b, 0.22, 0.5, -0.2));

  m.add(box(0.18, 0.24, 0.06, 0x9a3412, -0.28, 0.22, 0.05));
  m.add(box(0.14, 0.16, 0.06, 0xb45309, -0.26, 0.44, -0.02));
  m.add(box(0.16, 0.22, 0.06, 0x9a3412, 0.3, 0.22, 0.05));

  m.add(box(0.32, 0.32, 0.16, 0x1e293b, 0.06, 0.18, 0.08));

  m.add(box(0.055, 0.34, 0.16, 0x78350f, -0.11, 0.19, 0.11));
  m.add(box(0.055, 0.34, 0.16, 0x78350f, 0.23, 0.19, 0.11));
  m.add(box(0.42, 0.06, 0.18, 0x92400e, 0.06, 0.37, 0.11));

  const leftStrut = box(0.04, 0.32, 0.04, 0x451a03, -0.16, 0.17, 0.15);
  leftStrut.rotation.z = -0.22;
  m.add(leftStrut);

  const rightStrut = box(0.04, 0.32, 0.04, 0x451a03, 0.28, 0.17, 0.15);
  rightStrut.rotation.z = 0.22;
  m.add(rightStrut);

  m.add(box(0.05, 0.06, 0.05, 0xfef08a, 0.06, 0.31, 0.15, 0xf59e0b));

  for (let z = 0.16; z <= 0.42; z += 0.065) {
    m.add(box(0.24, 0.015, 0.025, 0x451a03, 0.06, 0.032, z));
  }
  m.add(box(0.02, 0.02, 0.34, 0x94a3b8, -0.01, 0.045, 0.27));
  m.add(box(0.02, 0.02, 0.34, 0x94a3b8, 0.13, 0.045, 0.27));

  m.add(box(0.18, 0.12, 0.22, 0x64748b, 0.06, 0.12, 0.31));
  m.add(box(0.2, 0.02, 0.24, 0x475569, 0.06, 0.18, 0.31));
  m.add(box(0.15, 0.05, 0.18, 0xb45309, 0.06, 0.2, 0.31));
  m.add(box(0.1, 0.04, 0.12, 0xd97706, 0.06, 0.23, 0.31));

  for (const dx of [-0.03, 0.15]) {
    for (const dz of [0.24, 0.38]) {
      const wheel = cyl(0.032, 0.032, 0.02, 8, 0x334155, dx, 0.065, dz);
      wheel.rotation.z = Math.PI / 2;
      m.add(wheel);
    }
  }

  for (const dx of [-0.38, -0.18]) {
    for (const dz of [0.16, 0.38]) {
      m.add(box(0.03, 0.28, 0.03, 0x451a03, dx, 0.16, dz));
    }
  }
  m.add(pitchedRoof(0.28, 0.11, 0.28, 0x78350f, -0.28, 0.3, 0.27));

  m.add(box(0.18, 0.09, 0.18, 0x9a3412, -0.28, 0.065, 0.27));
  m.add(box(0.12, 0.07, 0.12, 0xc2410c, -0.28, 0.13, 0.27));

  return m;
}

function buildIndustrialIronMine() {
  const m = new THREE.Group();
  const iron = 0x1e293b;
  const steel = 0x475569;
  const brick = 0x991b1b;

  m.add(box(0.88, 0.03, 0.88, 0x475569, 0, 0.015, 0));

  m.add(box(0.86, 0.44, 0.46, 0x475569, 0, 0.23, -0.19));
  m.add(box(0.6, 0.34, 0.34, 0x64748b, -0.11, 0.54, -0.23));
  m.add(box(0.36, 0.24, 0.26, 0x334155, -0.2, 0.78, -0.25));
  m.add(box(0.18, 0.22, 0.055, 0x9a3412, -0.28, 0.2, 0.048));
  m.add(box(0.16, 0.2, 0.055, 0xb45309, 0.3, 0.2, 0.048));

  for (const dx of [-0.07, 0.21]) {
    for (const dz of [-0.04, 0.16]) {
      m.add(box(0.032, 0.74, 0.032, iron, dx, 0.38, dz));
    }
  }
  m.add(box(0.32, 0.035, 0.24, iron, 0.07, 0.75, 0.06));
  m.add(pitchedRoof(0.36, 0.12, 0.28, steel, 0.07, 0.77, 0.06));
  const sheave = cyl(0.1, 0.1, 0.024, 14, 0xd97706, 0.07, 0.67, 0.06);
  sheave.rotation.z = Math.PI / 2;
  m.add(sheave);

  m.add(box(0.26, 0.28, 0.18, 0x0f172a, 0.07, 0.16, 0.06));
  m.add(box(0.32, 0.045, 0.2, 0x94a3b8, 0.07, 0.31, 0.07));

  m.add(box(0.22, 0.24, 0.26, brick, 0.33, 0.14, 0.12));
  m.add(pitchedRoof(0.26, 0.1, 0.3, steel, 0.33, 0.26, 0.12));
  m.add(cyl(0.025, 0.032, 0.36, 8, iron, 0.37, 0.44, 0.06));

  for (let z = 0.16; z <= 0.42; z += 0.065) {
    m.add(box(0.22, 0.014, 0.024, 0x451a03, 0.07, 0.032, z));
  }
  m.add(box(0.018, 0.02, 0.32, 0x94a3b8, 0.01, 0.045, 0.28));
  m.add(box(0.018, 0.02, 0.32, 0x94a3b8, 0.13, 0.045, 0.28));

  m.add(box(0.18, 0.12, 0.2, steel, 0.07, 0.11, 0.31));
  m.add(box(0.15, 0.05, 0.16, 0xb45309, 0.07, 0.18, 0.31));
  m.add(box(0.1, 0.04, 0.11, 0xd97706, 0.07, 0.21, 0.31));

  m.add(box(0.24, 0.1, 0.2, steel, -0.27, 0.07, 0.29));
  m.add(box(0.2, 0.07, 0.16, 0x9a3412, -0.27, 0.13, 0.29));
  m.add(box(0.14, 0.05, 0.11, 0xc2410c, -0.27, 0.175, 0.29));

  return m;
}

function buildModernIronMine() {
  const m = new THREE.Group();
  const iron = 0x1e293b;
  const steel = 0x334155;
  const wallWhite = 0xf8fafc;
  const accentBlue = 0x0284c7;
  const copper = 0xd97706;

  // 1. Бетонно-щебёночная площадка шахты
  m.add(box(0.88, 0.03, 0.88, 0x475569, 0, 0.015, 0));

  // 2. Скальный массив с выходами руды
  m.add(box(0.86, 0.44, 0.46, 0x475569, 0, 0.23, -0.19));
  m.add(box(0.6, 0.34, 0.34, 0x64748b, -0.11, 0.54, -0.23));
  m.add(box(0.36, 0.24, 0.26, 0x334155, -0.2, 0.78, -0.25));
  m.add(box(0.18, 0.22, 0.055, 0x9a3412, -0.28, 0.2, 0.048));
  m.add(box(0.16, 0.2, 0.055, 0xb45309, 0.3, 0.2, 0.048));

  // 3. Современный стальной надшахтный копёр с синей облицовкой
  for (const dx of [-0.07, 0.21]) {
    for (const dz of [-0.04, 0.16]) {
      m.add(box(0.032, 0.76, 0.032, steel, dx, 0.39, dz));
    }
  }
  m.add(box(0.34, 0.06, 0.26, accentBlue, 0.07, 0.77, 0.06));
  const sheave = cyl(0.1, 0.1, 0.024, 14, 0xeab308, 0.07, 0.68, 0.06);
  sheave.rotation.z = Math.PI / 2;
  m.add(sheave);

  // Бетонный портал ствола с освещением
  m.add(box(0.26, 0.28, 0.18, 0x0f172a, 0.07, 0.16, 0.06));
  m.add(box(0.32, 0.045, 0.2, 0xcbd5e1, 0.07, 0.31, 0.07));

  // 4. Бетонный машинный зал электроподъёмника и трансформатор (справа, без дымовой трубы)
  m.add(box(0.22, 0.26, 0.26, wallWhite, 0.33, 0.15, 0.12));
  m.add(box(0.24, 0.035, 0.28, accentBlue, 0.33, 0.29, 0.12));
  for (const dz of [0.06, 0.18]) {
    m.add(cyl(0.015, 0.02, 0.08, 8, copper, 0.35, 0.34, dz));
  }

  // 5. Конвейерная галерея выдачи руды и накопительный бункер (спереди)
  const conveyor = box(0.12, 0.05, 0.34, steel, 0.07, 0.1, 0.26);
  conveyor.rotation.x = 0.24;
  m.add(conveyor);
  m.add(box(0.16, 0.05, 0.18, 0xb45309, 0.07, 0.15, 0.31));

  m.add(box(0.24, 0.12, 0.2, steel, -0.27, 0.08, 0.29));
  m.add(box(0.2, 0.07, 0.16, 0x9a3412, -0.27, 0.15, 0.29));
  m.add(box(0.14, 0.05, 0.11, 0xc2410c, -0.27, 0.195, 0.29));

  return m;
}

export function buildIronMine(g) {
  const medieval = buildMedievalIronMine();
  const industrial = buildIndustrialIronMine();
  const modern = buildModernIronMine();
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
    medieval: [],
    industrial: [{ x: 0.37, y: 0.64, z: 0.06, color: "dark", scale: 0.6 }],
    modern: [],
  };
  g.userData.chimneys = g.userData.eraChimneys.medieval;

  return 0.96;
}
