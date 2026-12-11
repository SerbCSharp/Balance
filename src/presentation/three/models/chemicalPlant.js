import { box, cyl, pitchedRoof } from "../meshPrimitives.js";

export function buildChemicalPlant(g) {
  const brick = 0x991b1b;
  const darkBrick = 0x7f1d1d;
  const iron = 0x334155;
  const glass = 0xbae6fd;
  const acidGreen = 0x84cc16;
  const copper = 0xd97706;

  // 1. Кислотоупорный каменный двор
  g.add(box(0.88, 0.03, 0.88, 0x64748b, 0, 0.015, 0));

  // 2. Главный лабораторно-производственный корпус с большими окнами
  g.add(box(0.56, 0.4, 0.48, brick, -0.14, 0.22, -0.12));
  g.add(pitchedRoof(0.62, 0.24, 0.54, iron, -0.14, 0.42, -0.12));
  for (const dx of [-0.26, -0.02]) {
    g.add(box(0.13, 0.18, 0.028, glass, dx, 0.26, 0.125, 0x38bdf8));
  }

  // 3. Поглотительные башни (скрубберы) и дымовая труба (справа-сзади)
  for (const [tx, tz, h] of [
    [0.24, -0.16, 0.68],
    [0.37, -0.08, 0.56],
  ]) {
    g.add(cyl(0.065, 0.075, h, 12, 0x94a3b8, tx, h / 2 + 0.02, tz));
    g.add(cyl(0.075, 0.075, 0.02, 12, iron, tx, h * 0.65, tz));
  }
  // Соединительные медные трубы между башнями и цехом
  const pipe1 = cyl(0.018, 0.018, 0.26, 8, copper, 0.12, 0.46, -0.14);
  pipe1.rotation.z = Math.PI / 2;
  g.add(pipe1);

  g.add(cyl(0.055, 0.075, 0.72, 10, darkBrick, 0.35, 0.38, -0.28));

  // 4. Стеклянные реакторы-колбы на станине (слева спереди)
  g.add(box(0.32, 0.08, 0.18, iron, -0.22, 0.06, 0.3));
  for (const rx of [-0.3, -0.14]) {
    g.add(cyl(0.055, 0.055, 0.14, 12, glass, rx, 0.17, 0.3));
    g.add(cyl(0.046, 0.046, 0.08, 12, acidGreen, rx, 0.14, 0.3));
    g.add(cyl(0.02, 0.02, 0.06, 8, copper, rx, 0.26, 0.3));
  }

  // 5. Плетёные бутыли (демеджоны) с кислотой/химикатами (справа спереди)
  for (const [bx, bz] of [
    [0.14, 0.28],
    [0.26, 0.3],
    [0.2, 0.38],
  ]) {
    g.add(cyl(0.048, 0.042, 0.11, 10, 0x92400e, bx, 0.08, bz));
    g.add(cyl(0.025, 0.042, 0.04, 10, glass, bx, 0.15, bz));
  }

  g.userData.chimneys = [{ x: 0.35, y: 0.78, z: -0.28, color: "light" }];
  return 0.88;
}
