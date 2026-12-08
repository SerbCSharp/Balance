import { box, cyl, cone, pitchedRoof } from "../meshPrimitives.js";

// 1. Бюргерский дом (двухэтажный фахверк с эркером и черепичной крышей)
export function buildBurgherHouse(g) {
  const beam = 0x451a03;
  g.add(box(0.86, 0.03, 0.86, 0xcbd5e1, 0, 0.015, 0));
  g.add(box(0.68, 0.12, 0.62, 0x64748b, -0.04, 0.08, -0.04));
  g.add(box(0.64, 0.3, 0.58, 0xf1f5f9, -0.04, 0.29, -0.04));
  g.add(box(0.7, 0.3, 0.64, 0xfef3c7, -0.04, 0.59, -0.04));
  g.add(box(0.72, 0.035, 0.66, beam, -0.04, 0.44, -0.04));
  g.add(box(0.72, 0.035, 0.66, beam, -0.04, 0.74, -0.04));
  for (const dx of [-0.37, -0.04, 0.29]) {
    for (const dz of [-0.34, 0.26]) {
      g.add(box(0.035, 0.6, 0.035, beam, dx, 0.44, dz));
    }
  }
  g.add(pitchedRoof(0.78, 0.36, 0.7, 0xb91c1c, -0.04, 0.75, -0.04));
  g.add(box(0.04, 0.04, 0.72, beam, -0.04, 1.11, -0.04));
  g.add(box(0.11, 0.36, 0.11, 0x7f1d1d, 0.2, 0.96, -0.18));

  g.add(box(0.14, 0.24, 0.03, 0x78350f, -0.18, 0.25, 0.26));
  g.add(box(0.22, 0.22, 0.12, 0xf8fafc, 0.1, 0.58, 0.32));
  g.add(pitchedRoof(0.26, 0.12, 0.16, 0x991b1b, 0.1, 0.69, 0.32));
  g.add(box(0.1, 0.11, 0.025, 0xfef08a, 0.1, 0.58, 0.385, 0xf59e0b));
  g.add(box(0.1, 0.11, 0.025, 0xfef08a, -0.2, 0.58, 0.285, 0xf59e0b));

  g.userData.chimneys = [{ x: 0.2, y: 1.15, z: -0.18, color: "light" }];
  return 1.2;
}

// 2. Доменная печь
export function buildBlastFurnace(g) {
  g.add(box(0.88, 0.03, 0.88, 0x475569, 0, 0.015, 0));
  g.add(box(0.54, 0.22, 0.54, 0x64748b, -0.12, 0.13, -0.1));
  g.add(cyl(0.18, 0.26, 0.78, 12, 0x991b1b, -0.12, 0.62, -0.1));
  g.add(cyl(0.22, 0.18, 0.16, 12, 0x475569, -0.12, 1.08, -0.1));
  for (const hy of [0.36, 0.62, 0.88]) {
    g.add(cyl(0.245, 0.25, 0.03, 12, 0x334155, -0.12, hy, -0.1));
  }
  g.add(box(0.18, 0.14, 0.05, 0xf97316, -0.12, 0.16, 0.16, 0xef4444));
  g.add(box(0.12, 0.02, 0.34, 0xf59e0b, -0.12, 0.05, 0.32, 0xef4444));
  const hoist = box(0.14, 0.96, 0.1, 0x78350f, 0.24, 0.54, -0.1);
  hoist.rotation.z = 0.28;
  g.add(hoist);
  g.add(box(0.28, 0.14, 0.28, 0x78350f, 0.28, 0.09, 0.22));
  g.add(box(0.22, 0.08, 0.22, 0xb45309, 0.28, 0.18, 0.22));

  g.userData.chimneys = [{ x: -0.12, y: 1.18, z: -0.1, color: "dark" }];
  return 1.24;
}

// 3. Кричный горн (передел чугуна в ковкое железо)
export function buildFineryForge(g) {
  g.add(box(0.88, 0.03, 0.88, 0x64748b, 0, 0.015, 0));
  g.add(box(0.56, 0.36, 0.48, 0x94a3b8, -0.12, 0.21, -0.12));
  g.add(pitchedRoof(0.62, 0.24, 0.54, 0x7f1d1d, -0.12, 0.39, -0.12));

  // Передельный горн и труба выжигания углерода
  g.add(box(0.24, 0.34, 0.26, 0x64748b, 0.25, 0.2, -0.14));
  g.add(box(0.14, 0.11, 0.04, 0xf97316, 0.25, 0.18, 0.0, 0xef4444));
  g.add(box(0.18, 0.44, 0.18, 0x7f1d1d, 0.25, 0.59, -0.14));
  g.add(box(0.21, 0.04, 0.21, 0x475569, 0.25, 0.82, -0.14));

  // Кричный молот на колоде и полосы ковкого железа
  g.add(cyl(0.08, 0.09, 0.14, 8, 0x78350f, -0.16, 0.1, 0.28));
  g.add(box(0.26, 0.045, 0.045, 0x451a03, -0.06, 0.2, 0.28));
  g.add(box(0.08, 0.11, 0.07, 0x334155, -0.16, 0.21, 0.28));

  g.add(box(0.24, 0.03, 0.16, 0x78350f, 0.2, 0.045, 0.3));
  g.add(box(0.18, 0.05, 0.11, 0xcbd5e1, 0.2, 0.085, 0.3));
  g.add(box(0.14, 0.045, 0.09, 0xe2e8f0, 0.2, 0.13, 0.3));

  g.userData.chimneys = [{ x: 0.25, y: 0.86, z: -0.14, color: "dark" }];
  return 0.92;
}

// 4. Литейный двор
export function buildFoundry(g) {
  g.add(box(0.88, 0.03, 0.88, 0x64748b, 0, 0.015, 0));
  g.add(box(0.76, 0.38, 0.52, 0x991b1b, 0, 0.22, -0.14));
  g.add(pitchedRoof(0.82, 0.28, 0.58, 0x475569, 0, 0.41, -0.14));
  g.add(box(0.2, 0.42, 0.2, 0x7f1d1d, 0.26, 0.72, -0.22));
  g.add(box(0.32, 0.12, 0.24, 0x78350f, -0.2, 0.09, 0.26));
  g.add(box(0.26, 0.04, 0.18, 0xf97316, -0.2, 0.16, 0.26, 0xef4444));
  g.add(cyl(0.08, 0.08, 0.16, 10, 0x334155, 0.2, 0.11, 0.28));
  g.add(cyl(0.08, 0.08, 0.16, 10, 0x475569, 0.34, 0.11, 0.28));

  g.userData.chimneys = [{ x: 0.26, y: 0.95, z: -0.22, color: "dark" }];
  return 1.02;
}

// 5. Сукновальня
export function buildFullingMill(g) {
  g.add(box(0.88, 0.03, 0.88, 0x94a3b8, 0, 0.015, 0));
  g.add(box(0.56, 0.36, 0.5, 0xf8fafc, -0.12, 0.21, -0.12));
  g.add(pitchedRoof(0.62, 0.28, 0.56, 0x0369a1, -0.12, 0.39, -0.12));
  const wheel = cyl(0.22, 0.22, 0.08, 12, 0x78350f, 0.22, 0.24, -0.12);
  wheel.rotation.z = Math.PI / 2;
  g.add(wheel);
  for (const dx of [-0.24, 0.12]) {
    g.add(box(0.26, 0.24, 0.02, 0x2563eb, dx, 0.16, 0.3));
    g.add(box(0.28, 0.025, 0.03, 0x451a03, dx, 0.29, 0.3));
  }
  return 0.76;
}

// 6. Ткацкая мануфактура
export function buildWeaverManufactory(g) {
  g.add(box(0.88, 0.03, 0.88, 0xcbd5e1, 0, 0.015, 0));
  g.add(box(0.78, 0.42, 0.54, 0xfef3c7, 0, 0.24, -0.1));
  g.add(pitchedRoof(0.84, 0.3, 0.6, 0xbe123c, 0, 0.45, -0.1));
  for (const dx of [-0.24, 0, 0.24]) {
    g.add(box(0.11, 0.14, 0.025, 0xfef08a, dx, 0.28, 0.175, 0xf59e0b));
  }
  g.add(box(0.56, 0.12, 0.2, 0x78350f, 0, 0.09, 0.3));
  g.add(box(0.14, 0.08, 0.14, 0xec4899, -0.16, 0.18, 0.3));
  g.add(box(0.14, 0.08, 0.14, 0x3b82f6, 0, 0.18, 0.3));
  g.add(box(0.14, 0.08, 0.14, 0x10b981, 0.16, 0.18, 0.3));
  return 0.84;
}

// 7. Хлопкопрядильня
export function buildCottonMill(g) {
  g.add(box(0.88, 0.03, 0.88, 0xcbd5e1, 0, 0.015, 0));
  g.add(box(0.74, 0.4, 0.52, 0xf8fafc, 0, 0.23, -0.1));
  g.add(pitchedRoof(0.8, 0.28, 0.58, 0x0284c7, 0, 0.43, -0.1));
  for (const dx of [-0.24, -0.08]) {
    g.add(box(0.13, 0.12, 0.14, 0xffffff, dx, 0.09, 0.3));
  }
  g.add(box(0.14, 0.1, 0.14, 0xf43f5e, 0.14, 0.08, 0.3));
  g.add(box(0.14, 0.1, 0.14, 0xfbbf24, 0.3, 0.08, 0.3));
  return 0.8;
}

// 8. Бумажная мельница
export function buildPaperMill(g) {
  g.add(box(0.88, 0.03, 0.88, 0x94a3b8, 0, 0.015, 0));
  g.add(box(0.62, 0.38, 0.52, 0xf1f5f9, -0.08, 0.22, -0.1));
  g.add(pitchedRoof(0.68, 0.3, 0.58, 0x0d9488, -0.08, 0.41, -0.1));
  const wheel = cyl(0.24, 0.24, 0.08, 12, 0x78350f, 0.28, 0.26, -0.1);
  wheel.rotation.z = Math.PI / 2;
  g.add(wheel);
  g.add(box(0.24, 0.14, 0.18, 0xffffff, -0.18, 0.1, 0.3));
  g.add(box(0.24, 0.12, 0.18, 0xfef3c7, 0.12, 0.09, 0.3));
  return 0.8;
}

// 9. Печатный двор
export function buildPrintingPress(g) {
  g.add(box(0.88, 0.03, 0.88, 0xcbd5e1, 0, 0.015, 0));
  g.add(box(0.74, 0.44, 0.54, 0xfef3c7, 0, 0.25, -0.08));
  g.add(pitchedRoof(0.8, 0.32, 0.6, 0x7c2d12, 0, 0.47, -0.08));
  g.add(box(0.32, 0.12, 0.18, 0x78350f, -0.18, 0.09, 0.3));
  g.add(box(0.1, 0.08, 0.12, 0xdc2626, -0.24, 0.18, 0.3));
  g.add(box(0.1, 0.08, 0.12, 0x2563eb, -0.12, 0.18, 0.3));
  g.add(box(0.2, 0.24, 0.18, 0x451a03, 0.22, 0.15, 0.3));
  return 0.88;
}

// 10. Университет (с куполом обсерватории и башнями)
export function buildUniversity(g) {
  g.add(box(0.9, 0.03, 0.9, 0xcbd5e1, 0, 0.015, 0));
  g.add(box(0.82, 0.46, 0.54, 0xf8fafc, 0, 0.26, -0.08));
  g.add(pitchedRoof(0.86, 0.28, 0.58, 0x1e40af, 0, 0.49, -0.08));
  g.add(cyl(0.22, 0.24, 0.24, 14, 0xf1f5f9, 0, 0.66, -0.08));
  g.add(cone(0.24, 0.26, 14, 0xf59e0b, 0, 0.91, -0.08));
  g.add(box(0.22, 0.64, 0.22, 0xf8fafc, -0.3, 0.35, 0.12));
  g.add(cone(0.16, 0.28, 4, 0x1d4ed8, -0.3, 0.81, 0.12));
  return 1.12;
}

// 11. Песчаный карьер
export function buildSandQuarry(g) {
  g.add(box(0.88, 0.03, 0.88, 0xfde047, 0, 0.015, 0));
  g.add(box(0.82, 0.3, 0.4, 0xfef08a, 0, 0.16, -0.2));
  g.add(box(0.54, 0.22, 0.28, 0xfacc15, -0.1, 0.4, -0.24));
  const screen = box(0.24, 0.02, 0.28, 0x78350f, 0.2, 0.16, 0.22);
  screen.rotation.x = 0.45;
  g.add(screen);
  g.add(box(0.24, 0.1, 0.2, 0xffffff, -0.2, 0.08, 0.24));
  return 0.6;
}

// 12. Стеклодувная мастерская
export function buildGlassworks(g) {
  g.add(box(0.88, 0.03, 0.88, 0x94a3b8, 0, 0.015, 0));
  g.add(box(0.58, 0.36, 0.5, 0xf1f5f9, -0.12, 0.21, -0.1));
  g.add(pitchedRoof(0.64, 0.28, 0.56, 0x0ea5e9, -0.12, 0.39, -0.1));
  g.add(cyl(0.16, 0.2, 0.56, 12, 0x991b1b, 0.28, 0.3, -0.14));
  g.add(box(0.12, 0.1, 0.04, 0xf97316, 0.28, 0.18, 0.05, 0xef4444));
  g.add(box(0.24, 0.14, 0.16, 0x78350f, -0.14, 0.1, 0.3));
  g.add(box(0.2, 0.16, 0.04, 0xbae6fd, -0.14, 0.22, 0.3));
  g.userData.chimneys = [{ x: 0.28, y: 0.62, z: -0.14, color: "light" }];
  return 0.76;
}

// 13. Оптическая мастерская
export function buildOptician(g) {
  g.add(box(0.88, 0.03, 0.88, 0xcbd5e1, 0, 0.015, 0));
  g.add(box(0.62, 0.38, 0.5, 0xf8fafc, -0.06, 0.22, -0.08));
  g.add(pitchedRoof(0.68, 0.28, 0.56, 0x4f46e5, -0.06, 0.41, -0.08));
  const scope = cyl(0.03, 0.045, 0.34, 10, 0xf59e0b, 0.24, 0.56, 0.18);
  scope.rotation.x = Math.PI / 3;
  g.add(scope);
  g.add(box(0.04, 0.24, 0.04, 0x451a03, 0.24, 0.42, 0.18));
  return 0.78;
}

// 14. Селитряная варница
export function buildSaltpeterWorks(g) {
  g.add(box(0.88, 0.03, 0.88, 0x78716c, 0, 0.015, 0));
  g.add(box(0.52, 0.32, 0.46, 0xfef3c7, -0.14, 0.19, -0.12));
  g.add(pitchedRoof(0.58, 0.24, 0.52, 0x65a30d, -0.14, 0.35, -0.12));
  g.add(cyl(0.15, 0.13, 0.2, 10, 0x334155, 0.26, 0.13, -0.1));
  g.add(box(0.24, 0.1, 0.18, 0xf8fafc, 0.06, 0.08, 0.3));
  g.userData.chimneys = [{ x: 0.26, y: 0.28, z: -0.1, color: "light" }];
  return 0.68;
}

// 15. Серный рудник
export function buildSulfurMine(g) {
  g.add(box(0.88, 0.03, 0.88, 0x78716c, 0, 0.015, 0));
  g.add(box(0.84, 0.44, 0.46, 0x57534e, 0, 0.23, -0.18));
  g.add(box(0.54, 0.32, 0.32, 0x78716c, -0.12, 0.54, -0.22));
  g.add(box(0.2, 0.22, 0.06, 0xfacc15, -0.26, 0.22, 0.05));
  g.add(box(0.18, 0.2, 0.06, 0xeab308, 0.28, 0.22, 0.05));
  g.add(box(0.28, 0.14, 0.2, 0xfef08a, -0.16, 0.1, 0.28));
  g.add(box(0.24, 0.24, 0.16, 0x1e293b, 0.12, 0.15, 0.08));
  return 0.82;
}

// 16. Пороховая мельница
export function buildPowderMill(g) {
  g.add(box(0.88, 0.03, 0.88, 0x64748b, 0, 0.015, 0));
  g.add(box(0.64, 0.38, 0.52, 0x94a3b8, -0.06, 0.22, -0.1));
  g.add(pitchedRoof(0.7, 0.26, 0.58, 0x334155, -0.06, 0.41, -0.1));
  for (const dx of [-0.22, -0.06, 0.1]) {
    g.add(cyl(0.055, 0.055, 0.14, 10, 0x451a03, dx, 0.1, 0.3));
  }
  return 0.76;
}
