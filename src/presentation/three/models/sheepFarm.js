import { box, cyl, pitchedRoof } from "../meshPrimitives.js";

export function buildSheepFarm(g) {
  const darkWood = 0x451a03;
  const oakWood = 0x78350f;
  const barnTimber = 0xb45309;
  const roofTerracotta = 0x9a3412;
  const hayGold = 0xfacc15;
  const woolWhite = 0xf8fafc;
  const meadowGreen = 0x65a30d;

  // 1. Луговой настил выгона
  g.add(box(0.88, 0.03, 0.88, meadowGreen, 0, 0.015, 0));

  // 2. Хлев с сеновалом (слева-сзади)
  g.add(box(0.46, 0.06, 0.42, 0x64748b, -0.18, 0.05, -0.2));
  g.add(box(0.42, 0.28, 0.38, barnTimber, -0.18, 0.22, -0.2));

  // Угловые стойки и обвязка хлева
  for (const dx of [-0.38, 0.02]) {
    for (const dz of [-0.38, -0.02]) {
      g.add(box(0.035, 0.29, 0.035, darkWood, dx, 0.22, dz));
    }
  }

  // Двускатная крыша с чердачным окном сеновала
  g.add(pitchedRoof(0.5, 0.24, 0.44, roofTerracotta, -0.18, 0.36, -0.2));
  g.add(box(0.03, 0.03, 0.46, darkWood, -0.18, 0.6, -0.2));
  // Слуховой проём сеновала с выглядывающим сеном
  g.add(box(0.11, 0.1, 0.03, hayGold, -0.18, 0.45, 0.015));

  // Открытые ворота в овчарню
  g.add(box(0.16, 0.2, 0.03, 0x27272a, -0.18, 0.17, -0.008));

  // 3. Стог золотистого сена и тюки шерсти (справа-сзади)
  g.add(cyl(0.12, 0.14, 0.18, 10, hayGold, 0.24, 0.11, -0.24));
  g.add(cyl(0.03, 0.12, 0.12, 10, 0xeab308, 0.24, 0.25, -0.24));

  // Мешки с состриженной шерстью и стопка шкур у хлева
  g.add(cyl(0.055, 0.06, 0.11, 8, woolWhite, 0.08, 0.08, -0.06));
  g.add(box(0.13, 0.05, 0.1, 0x92400e, 0.08, 0.05, -0.22));

  // 4. Деревянная ограда загона (столбики и двойные жерди)
  const posts = [
    [-0.4, 0.08],
    [-0.4, 0.4],
    [-0.12, 0.4],
    [0.16, 0.4],
    [0.4, 0.4],
    [0.4, 0.12],
    [0.4, -0.16],
    [0.4, -0.4],
    [0.14, -0.4],
  ];
  for (const [px, pz] of posts) {
    g.add(box(0.03, 0.14, 0.03, darkWood, px, 0.09, pz));
  }
  // Нижняя и верхняя жерди по переднему и правому краям
  for (const ry of [0.065, 0.125]) {
    g.add(box(0.82, 0.018, 0.018, oakWood, 0, ry, 0.4));
    g.add(box(0.018, 0.018, 0.82, oakWood, 0.4, ry, 0));
    g.add(box(0.018, 0.018, 0.34, oakWood, -0.4, ry, 0.24));
    g.add(box(0.3, 0.018, 0.018, oakWood, 0.26, ry, -0.4));
  }

  // 5. Кормушка с сеном и деревянная поилка с водой в загоне
  g.add(box(0.18, 0.06, 0.08, oakWood, -0.24, 0.05, 0.26));
  g.add(box(0.15, 0.04, 0.06, hayGold, -0.24, 0.09, 0.26));

  g.add(box(0.16, 0.055, 0.08, oakWood, 0.26, 0.048, -0.02));
  g.add(box(0.13, 0.01, 0.055, 0x38bdf8, 0.26, 0.075, -0.02));

  // 6. Отара овец (три взрослые овечки и ягнёнок)
  const flock = [
    { x: 0.12, z: 0.16, rot: 0.4, scale: 1.0 },
    { x: -0.06, z: 0.22, rot: -0.6, scale: 1.0 },
    { x: 0.22, z: 0.28, rot: 2.3, scale: 0.95 },
    { x: 0.04, z: 0.29, rot: 0.1, scale: 0.68 },
  ];

  for (const s of flock) {
    const dirX = Math.cos(s.rot);
    const dirZ = Math.sin(s.rot);
    const w = 0.14 * s.scale;
    const h = 0.11 * s.scale;
    const d = 0.095 * s.scale;
    const bodyY = 0.045 + h * 0.5;

    // Пышное белое руно
    g.add(box(w, h, d, woolWhite, s.x, bodyY, s.z));
    // Голова и ушки овечки
    g.add(
      box(
        0.055 * s.scale,
        0.065 * s.scale,
        0.06 * s.scale,
        0x334155,
        s.x + dirX * (w * 0.55),
        bodyY + 0.02 * s.scale,
        s.z + dirZ * (w * 0.55),
      ),
    );
  }

  return 0.72;
}
