import { box, cyl, pitchedRoof } from "../meshPrimitives.js";

export function buildNuclearPowerPlant(g) {
  const concrete = 0x94a3b8;
  const darkConcrete = 0x64748b;
  const domeWhite = 0xf8fafc;
  const accentBlue = 0x0284c7;
  const steel = 0x334155;
  const iron = 0x1e293b;
  const copper = 0xd97706;

  // 1. Усиленная железобетонная плита АЭС
  g.add(box(0.92, 0.03, 0.92, darkConcrete, 0, 0.015, 0));

  // 2. Цилиндрический защитный контейнмент реактора с полусферическим куполом (слева-сзади)
  g.add(cyl(0.21, 0.21, 0.56, 20, domeWhite, -0.21, 0.31, -0.16));
  g.add(cyl(0.215, 0.215, 0.04, 20, accentBlue, -0.21, 0.52, -0.16));
  // Ступенчатый сферический купол контейнмента
  g.add(cyl(0.18, 0.21, 0.08, 20, domeWhite, -0.21, 0.63, -0.16));
  g.add(cyl(0.12, 0.18, 0.06, 20, domeWhite, -0.21, 0.7, -0.16));
  g.add(cyl(0.05, 0.12, 0.035, 16, concrete, -0.21, 0.745, -0.16));

  // Вентиляционная труба реакторного отделения
  g.add(cyl(0.022, 0.03, 0.78, 10, steel, -0.02, 0.42, -0.34));

  // 3. Большая гиперболоидная градирня (справа-сзади)
  g.add(cyl(0.16, 0.22, 0.42, 20, concrete, 0.24, 0.24, -0.18));
  g.add(cyl(0.19, 0.16, 0.34, 20, domeWhite, 0.24, 0.62, -0.18));
  g.add(cyl(0.195, 0.195, 0.03, 20, accentBlue, 0.24, 0.78, -0.18));

  // 4. Машинный зал паровых турбин (слева спереди)
  g.add(box(0.46, 0.28, 0.32, domeWhite, -0.18, 0.17, 0.24));
  g.add(pitchedRoof(0.48, 0.1, 0.34, steel, -0.18, 0.31, 0.24));
  g.add(box(0.32, 0.09, 0.025, 0xbae6fd, -0.18, 0.2, 0.405, 0x38bdf8));

  // 5. Мощная открытая распределительная подстанция 500 МВт (справа спереди)
  g.add(box(0.32, 0.18, 0.22, steel, 0.25, 0.12, 0.25));
  for (const dx of [0.16, 0.25, 0.34]) {
    g.add(cyl(0.018, 0.024, 0.11, 8, copper, dx, 0.26, 0.25));
  }
  for (const dx of [0.14, 0.36]) {
    g.add(box(0.024, 0.42, 0.024, iron, dx, 0.23, 0.39));
  }
  g.add(box(0.28, 0.024, 0.024, iron, 0.25, 0.42, 0.39));

  // Чистый водяной пар из градирни
  g.userData.chimneys = [
    { x: 0.24, y: 0.82, z: -0.18, color: "light", scale: 1.45 },
  ];

  return 0.88;
}
