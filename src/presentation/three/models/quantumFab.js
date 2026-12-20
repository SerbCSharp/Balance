import { box, cyl } from "../meshPrimitives.js";

export function buildQuantumFab(g) {
  const concrete = 0x94a3b8;
  const wallWhite = 0xf8fafc;
  const violet = 0xa855f7;
  const deepViolet = 0x7e22ce;
  const gold = 0xf59e0b;
  const steel = 0x1e293b;
  const cyan = 0x38bdf8;

  // 1. Антивибрационная плита квантовой фабрики
  g.add(box(0.9, 0.03, 0.9, concrete, 0, 0.015, 0));

  // 2. Главный экранированный корпус (слева-сзади)
  g.add(box(0.58, 0.44, 0.52, wallWhite, -0.13, 0.24, -0.1));
  g.add(box(0.6, 0.045, 0.54, violet, -0.13, 0.44, -0.1, deepViolet));
  g.add(box(0.36, 0.18, 0.025, 0xbae6fd, -0.13, 0.25, 0.165, cyan));

  // 3. Золочёный криостат разбавления под стеклянным кожухом (справа)
  g.add(cyl(0.15, 0.16, 0.06, 16, steel, 0.29, 0.06, 0.02));
  g.add(cyl(0.095, 0.095, 0.14, 16, gold, 0.29, 0.18, 0.02));
  g.add(cyl(0.075, 0.075, 0.14, 16, gold, 0.29, 0.33, 0.02));
  g.add(cyl(0.055, 0.055, 0.12, 16, gold, 0.29, 0.46, 0.02));
  g.add(cyl(0.11, 0.11, 0.024, 16, violet, 0.29, 0.53, 0.02, deepViolet));

  // 4. Транспортные капсулы квантовых ядер (спереди слева)
  g.add(box(0.4, 0.04, 0.18, steel, -0.15, 0.045, 0.31));
  for (const qx of [-0.26, -0.15, -0.04]) {
    g.add(cyl(0.036, 0.036, 0.1, 12, cyan, qx, 0.115, 0.31, 0x0284c7));
  }

  return 0.64;
}
