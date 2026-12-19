import { box, cyl, pitchedRoof } from "../meshPrimitives.js";

export function buildCoalPowerPlant(g) {
  const concrete = 0x94a3b8;
  const darkConcrete = 0x64748b;
  const brick = 0x991b1b;
  const steel = 0x334155;
  const iron = 0x1e293b;
  const copper = 0xd97706;
  const towerWhite = 0xf1f5f9;
  const towerStripe = 0xdc2626;

  // 1. Бетонная площадка электростанции
  g.add(box(0.9, 0.03, 0.9, darkConcrete, 0, 0.015, 0));

  // 2. Главный турбинно-котельный корпус (слева-сзади: x = -0.43..+0.13, z = -0.37..+0.13)
  g.add(box(0.56, 0.44, 0.5, brick, -0.15, 0.24, -0.12));
  // Пилястры выступают за боковые и торцевые стены корпуса, без z-fighting
  for (const dx of [-0.415, -0.15, 0.115]) {
    g.add(box(0.04, 0.46, 0.53, iron, dx, 0.24, -0.12));
  }
  g.add(box(0.58, 0.03, 0.52, concrete, -0.15, 0.47, -0.12));
  g.add(pitchedRoof(0.6, 0.14, 0.52, steel, -0.15, 0.485, -0.12));

  // Высокие индустриальные окна турбинного зала (вынесены перед фасадом z = 0.13)
  for (const dx of [-0.28, -0.02]) {
    g.add(box(0.14, 0.24, 0.02, 0xfef08a, dx, 0.28, 0.138, 0xf59e0b));
    g.add(box(0.014, 0.245, 0.02, iron, dx, 0.28, 0.144));
  }

  // 3. Градирня охлаждения воды (справа по центру)
  g.add(cyl(0.12, 0.165, 0.34, 16, concrete, 0.29, 0.19, -0.06));
  g.add(cyl(0.14, 0.12, 0.24, 16, towerWhite, 0.29, 0.48, -0.06));
  g.add(cyl(0.145, 0.145, 0.025, 16, steel, 0.29, 0.6, -0.06));

  // 4. Высокая дымовая труба с сигнальной окраской (в правом дальнем углу, без пересечения с цехом и градирней)
  g.add(box(0.16, 0.28, 0.16, iron, 0.28, 0.16, -0.32));
  g.add(cyl(0.052, 0.075, 0.86, 14, towerWhite, 0.28, 0.72, -0.32));
  g.add(cyl(0.057, 0.061, 0.12, 14, towerStripe, 0.28, 1.02, -0.32));
  g.add(cyl(0.065, 0.069, 0.12, 14, towerStripe, 0.28, 0.74, -0.32));

  // 5. Повышающий трансформатор и портал ЛЭП (справа спереди)
  g.add(box(0.24, 0.16, 0.18, steel, 0.27, 0.11, 0.24));
  for (const dx of [0.21, 0.27, 0.33]) {
    g.add(cyl(0.016, 0.022, 0.09, 8, copper, dx, 0.23, 0.24));
  }
  for (const dx of [0.18, 0.36]) {
    g.add(box(0.022, 0.38, 0.022, iron, dx, 0.21, 0.36));
  }
  g.add(box(0.24, 0.022, 0.022, iron, 0.27, 0.38, 0.36));

  // 6. Угольный склад и конвейер топливоподачи (слева спереди)
  g.add(box(0.32, 0.08, 0.2, darkConcrete, -0.24, 0.06, 0.3));
  g.add(box(0.28, 0.07, 0.16, 0x18181b, -0.24, 0.12, 0.3));
  g.add(box(0.18, 0.05, 0.11, 0x27272a, -0.24, 0.17, 0.3));

  const conveyor = box(0.07, 0.06, 0.24, steel, -0.24, 0.24, 0.21);
  conveyor.rotation.x = -0.55;
  g.add(conveyor);

  g.userData.chimneys = [
    { x: 0.28, y: 1.18, z: -0.32, color: "dark", scale: 1.1 },
    { x: 0.29, y: 0.63, z: -0.06, color: "light", scale: 1.25 },
  ];

  return 1.24;
}
