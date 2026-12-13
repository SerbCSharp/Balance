import { box, cyl, pitchedRoof } from "../meshPrimitives.js";

export function buildTenementHouse(g) {
  const brick = 0x991b1b;
  const darkBrick = 0x7f1d1d;
  const stone = 0x64748b;
  const trim = 0xcbd5e1;
  const slate = 0x334155;
  const iron = 0x1e293b;
  const oak = 0x78350f;

  // 1. Мощёный городской тротуар и цоколь
  g.add(box(0.9, 0.03, 0.9, 0x94a3b8, 0, 0.015, 0));
  g.add(box(0.8, 0.08, 0.72, stone, 0, 0.07, -0.02));

  // 2. Первый (рустованный каменный) этаж + 3 кирпичных этажа (итого 4 этажа)
  g.add(box(0.76, 0.28, 0.68, 0xe2e8f0, 0, 0.25, -0.02));
  g.add(box(0.76, 0.78, 0.68, brick, 0, 0.78, -0.02));

  // Угловые пилястры и межэтажные каменные карнизы
  for (const dx of [-0.365, 0.365]) {
    g.add(box(0.045, 0.78, 0.7, darkBrick, dx, 0.78, -0.02));
  }
  for (const cy of [0.39, 0.65, 0.91, 1.17]) {
    g.add(box(0.8, 0.026, 0.72, trim, 0, cy, -0.02));
  }

  // 3. Мансардный этаж, крыша и слуховые окна
  g.add(box(0.68, 0.16, 0.6, slate, 0, 1.26, -0.02));
  g.add(pitchedRoof(0.74, 0.2, 0.66, 0x475569, 0, 1.34, -0.02));
  g.add(box(0.035, 0.035, 0.68, iron, 0, 1.54, -0.02));

  // Два слуховых окна мансарды спереди
  for (const wx of [-0.18, 0.18]) {
    g.add(box(0.11, 0.11, 0.1, trim, wx, 1.26, 0.27));
    g.add(pitchedRoof(0.13, 0.06, 0.12, slate, wx, 1.315, 0.27));
    g.add(box(0.065, 0.075, 0.02, 0xfef08a, wx, 1.26, 0.322, 0xf59e0b));
  }

  // Две кирпичные дымовые трубы с колпаками
  for (const cx of [-0.22, 0.22]) {
    g.add(box(0.11, 0.32, 0.11, darkBrick, cx, 1.48, -0.18));
    g.add(box(0.14, 0.028, 0.14, trim, cx, 1.65, -0.18));
  }

  // 4. Парадный подъезд со ступенями, козырьком и уличным фонарём
  g.add(box(0.24, 0.035, 0.1, trim, 0, 0.048, 0.36));
  g.add(box(0.16, 0.24, 0.025, oak, 0, 0.23, 0.322));
  g.add(box(0.22, 0.025, 0.12, iron, 0, 0.36, 0.36));

  // 5. Окна 1-го этажа и 3 ряда окон верхних этажей (фасад и боковые стены)
  for (const wx of [-0.23, 0.23]) {
    g.add(box(0.11, 0.14, 0.02, 0xfef08a, wx, 0.26, 0.322, 0xf59e0b));
    g.add(box(0.13, 0.022, 0.026, trim, wx, 0.34, 0.322));
  }

  const floorYs = [0.52, 0.78, 1.04];
  const frontXs = [-0.23, 0, 0.23];
  for (const fy of floorYs) {
    for (const wx of frontXs) {
      g.add(box(0.105, 0.14, 0.02, 0xfef08a, wx, fy, 0.322, 0xf59e0b));
      g.add(box(0.125, 0.02, 0.026, trim, wx, fy + 0.08, 0.322));
      g.add(box(0.12, 0.016, 0.028, trim, wx, fy - 0.075, 0.322));
    }
    for (const wz of [-0.17, 0.13]) {
      g.add(box(0.02, 0.13, 0.1, 0xfef08a, -0.382, fy, wz, 0xf59e0b));
      g.add(box(0.02, 0.13, 0.1, 0xfef08a, 0.382, fy, wz, 0xf59e0b));
    }
  }

  // 6. Чугунный балкон на 2-м этаже над подъездом
  g.add(box(0.26, 0.022, 0.09, iron, 0, 0.43, 0.365));
  g.add(box(0.26, 0.075, 0.015, iron, 0, 0.475, 0.405));
  for (const bx of [-0.125, 0.125]) {
    g.add(box(0.015, 0.075, 0.085, iron, bx, 0.475, 0.365));
  }

  // Водосточная труба и уличный фонарь у входа
  g.add(cyl(0.014, 0.014, 1.12, 8, iron, -0.34, 0.6, 0.33));
  g.add(box(0.024, 0.34, 0.024, iron, 0.33, 0.2, 0.39));
  g.add(box(0.048, 0.055, 0.048, 0xfef08a, 0.33, 0.39, 0.39, 0xf59e0b));

  g.userData.chimneys = [
    { x: -0.22, y: 1.68, z: -0.18, color: "light" },
    { x: 0.22, y: 1.68, z: -0.18, color: "light" },
  ];

  return 1.74;
}
