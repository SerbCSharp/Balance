import * as THREE from "three";
import { box, cyl, pitchedRoof } from "../meshPrimitives.js";

function buildModernSiliconPlant() {
  const m = new THREE.Group();
  const concrete = 0x64748b;
  const steel = 0x334155;
  const iron = 0x1e293b;
  const wallLight = 0xe2e8f0;
  const copper = 0xd97706;
  const siliconGloss = 0x38bdf8;
  const ingotSilver = 0x94a3b8;

  // 1. Бетонный двор завода
  m.add(box(0.9, 0.03, 0.9, concrete, 0, 0.015, 0));

  // 2. Высокий плавильный цех с электродуговой печью (слева-сзади)
  m.add(box(0.56, 0.46, 0.5, wallLight, -0.14, 0.25, -0.12));
  // Пилястры шириной 0.05 выступают за боковые грани стен (-0.42 и +0.14) на 0.005
  for (const dx of [-0.4, -0.14, 0.12]) {
    m.add(box(0.05, 0.48, 0.53, steel, dx, 0.25, -0.12));
  }
  m.add(pitchedRoof(0.62, 0.2, 0.56, steel, -0.14, 0.48, -0.12));

  // Три мощных графитовых электрода и медные шины на крыше печи
  for (const dx of [-0.24, -0.14, -0.04]) {
    m.add(cyl(0.022, 0.022, 0.22, 8, iron, dx, 0.64, -0.12));
    m.add(box(0.018, 0.14, 0.018, copper, dx, 0.72, -0.04));
  }
  m.add(box(0.28, 0.024, 0.024, copper, -0.14, 0.78, -0.04));

  // Зарево электродуги в окне печи
  m.add(box(0.22, 0.12, 0.025, 0x38bdf8, -0.14, 0.22, 0.135, 0x0284c7));

  // 3. Силосные бункеры сырья (кварц/кокс) и вытяжная труба (справа-сзади)
  for (const [sx, sz] of [
    [0.24, -0.22],
    [0.37, -0.22],
  ]) {
    m.add(cyl(0.06, 0.06, 0.46, 12, ingotSilver, sx, 0.26, sz));
    m.add(cyl(0.015, 0.06, 0.08, 12, steel, sx, 0.53, sz));
  }
  m.add(cyl(0.045, 0.06, 0.68, 12, iron, 0.34, 0.37, -0.04));

  // 4. Охладительный стол и слитки очищенного кремния (спереди)
  m.add(box(0.36, 0.06, 0.22, steel, -0.18, 0.05, 0.3));
  for (const [ix, col] of [
    [-0.27, siliconGloss],
    [-0.18, ingotSilver],
    [-0.09, siliconGloss],
  ]) {
    m.add(cyl(0.036, 0.036, 0.14, 12, col, ix, 0.15, 0.3));
  }

  // Бункеры кварцевого песка и кокса (справа спереди)
  m.add(box(0.26, 0.09, 0.18, steel, 0.24, 0.065, 0.28));
  m.add(box(0.1, 0.06, 0.14, 0xfef9c3, 0.18, 0.12, 0.28));
  m.add(box(0.1, 0.06, 0.14, 0x27272a, 0.3, 0.12, 0.28));

  return m;
}

function buildFuturisticSiliconPlant() {
  const m = new THREE.Group();
  const concrete = 0x94a3b8;
  const wallWhite = 0xf8fafc;
  const siliconCyan = 0x38bdf8;
  const deepCyan = 0x0284c7;
  const steel = 0x334155;

  m.add(box(0.9, 0.03, 0.9, concrete, 0, 0.015, 0));
  m.add(box(0.56, 0.44, 0.48, wallWhite, -0.13, 0.24, -0.13));
  m.add(box(0.58, 0.045, 0.5, siliconCyan, -0.13, 0.44, -0.13, deepCyan));

  // Кварцево-водородный реактор восстановления кремния
  m.add(cyl(0.11, 0.12, 0.56, 16, 0xcbd5e1, 0.29, 0.31, -0.14));
  m.add(cyl(0.122, 0.122, 0.03, 16, siliconCyan, 0.29, 0.45, -0.14, deepCyan));

  m.add(box(0.46, 0.045, 0.2, steel, 0, 0.045, 0.3));
  for (const ix of [-0.14, 0, 0.14]) {
    m.add(cyl(0.036, 0.036, 0.14, 14, siliconCyan, ix, 0.14, 0.3, deepCyan));
  }

  return m;
}

export function buildSiliconPlant(g) {
  const modern = buildModernSiliconPlant();
  const futuristic = buildFuturisticSiliconPlant();
  futuristic.visible = false;

  g.add(modern, futuristic);
  g.userData.eraModels = {
    medieval: modern,
    industrial: modern,
    modern,
    futuristic,
  };
  g.userData.eraChimneys = {
    medieval: [{ x: 0.34, y: 0.74, z: -0.04, color: "light", scale: 0.75 }],
    industrial: [{ x: 0.34, y: 0.74, z: -0.04, color: "light", scale: 0.75 }],
    modern: [{ x: 0.34, y: 0.74, z: -0.04, color: "light", scale: 0.75 }],
    futuristic: [],
  };
  g.userData.chimneys = g.userData.eraChimneys.modern;

  return 0.84;
}
