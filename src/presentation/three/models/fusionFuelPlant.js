import { box, cyl, pitchedRoof } from "../meshPrimitives.js";

export function buildFusionFuelPlant(g) {
  const concrete = 0x94a3b8;
  const wallWhite = 0xf8fafc;
  const plasmaCyan = 0x38bdf8;
  const deepBlue = 0x0284c7;
  const violet = 0xa855f7;
  const steel = 0x334155;

  // 1. Площадка завода изотопного топлива
  g.add(box(0.9, 0.03, 0.9, concrete, 0, 0.015, 0));

  // 2. Герметичный корпус криогенного синтеза (слева-сзади)
  g.add(box(0.6, 0.42, 0.48, wallWhite, -0.12, 0.23, -0.14));
  g.add(box(0.62, 0.045, 0.5, violet, -0.12, 0.42, -0.14, 0x7e22ce));
  g.add(pitchedRoof(0.64, 0.13, 0.52, steel, -0.12, 0.445, -0.14));

  g.add(box(0.38, 0.15, 0.025, 0xbae6fd, -0.12, 0.25, 0.105, plasmaCyan));

  // 3. Колонна сепарации лития и дейтерия (справа-сзади)
  g.add(cyl(0.085, 0.095, 0.58, 16, steel, 0.31, 0.32, -0.16));
  g.add(cyl(0.098, 0.098, 0.028, 16, plasmaCyan, 0.31, 0.48, -0.16));

  // 4. Светящиеся термоядерные ячейки в контейнерах (спереди)
  g.add(box(0.56, 0.04, 0.22, steel, 0, 0.045, 0.29));
  for (const cx of [-0.18, 0, 0.18]) {
    g.add(cyl(0.048, 0.048, 0.16, 14, steel, cx, 0.145, 0.29));
    g.add(cyl(0.052, 0.052, 0.065, 14, plasmaCyan, cx, 0.145, 0.29, deepBlue));
  }

  return 0.68;
}
