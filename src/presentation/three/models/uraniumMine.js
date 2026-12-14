import { box, cyl, pitchedRoof } from "../meshPrimitives.js";

export function buildUraniumMine(g) {
  const concrete = 0x64748b;
  const darkRock = 0x334155;
  const steel = 0x475569;
  const iron = 0x1e293b;
  const wallWhite = 0xf8fafc;
  const hazardYellow = 0xfacc15;
  const uraniumGlow = 0x84cc16;

  // 1. Бетонированная площадка рудника
  g.add(box(0.88, 0.03, 0.88, concrete, 0, 0.015, 0));

  // 2. Скальный массив с изумрудно-зеленоватыми прожилками урановой руды
  g.add(box(0.86, 0.44, 0.46, darkRock, 0, 0.23, -0.19));
  g.add(box(0.58, 0.34, 0.34, steel, -0.11, 0.54, -0.23));
  g.add(box(0.36, 0.24, 0.26, darkRock, -0.2, 0.78, -0.25));
  g.add(box(0.18, 0.2, 0.055, uraniumGlow, -0.27, 0.2, 0.048, 0x65a30d));
  g.add(box(0.16, 0.18, 0.055, uraniumGlow, 0.29, 0.2, 0.048, 0x65a30d));

  // 3. Герметичный надшахтный копёр с желто-чёрной маркировкой
  for (const dx of [-0.07, 0.21]) {
    for (const dz of [-0.04, 0.16]) {
      g.add(box(0.034, 0.78, 0.034, iron, dx, 0.4, dz));
    }
  }
  g.add(box(0.34, 0.06, 0.26, hazardYellow, 0.07, 0.78, 0.06));
  const sheave = cyl(0.1, 0.1, 0.024, 14, steel, 0.07, 0.69, 0.06);
  sheave.rotation.z = Math.PI / 2;
  g.add(sheave);

  // Закрытый шлюзовой портал ствола
  g.add(box(0.28, 0.28, 0.2, wallWhite, 0.07, 0.16, 0.06));
  g.add(box(0.18, 0.2, 0.025, iron, 0.07, 0.13, 0.165));
  g.add(box(0.2, 0.025, 0.03, hazardYellow, 0.07, 0.24, 0.165));

  // 4. Вентиляционно-фильтровальный блок шахты (справа)
  m_addFilterUnit(g, wallWhite, steel, hazardYellow);

  // 5. Защитные бочки-контейнеры с рудой на поддоне (слева спереди)
  g.add(box(0.3, 0.025, 0.2, steel, -0.24, 0.04, 0.3));
  for (const [bx, bz] of [
    [-0.31, 0.26],
    [-0.17, 0.26],
    [-0.24, 0.35],
  ]) {
    g.add(cyl(0.048, 0.048, 0.13, 12, hazardYellow, bx, 0.115, bz));
    g.add(cyl(0.05, 0.05, 0.022, 12, iron, bx, 0.115, bz));
  }

  return 0.96;
}

function m_addFilterUnit(g, wallWhite, steel, hazardYellow) {
  g.add(box(0.22, 0.26, 0.26, wallWhite, 0.33, 0.15, 0.14));
  g.add(pitchedRoof(0.25, 0.08, 0.28, steel, 0.33, 0.28, 0.14));
  g.add(cyl(0.032, 0.038, 0.34, 10, steel, 0.35, 0.45, 0.12));
  g.add(cyl(0.04, 0.04, 0.03, 10, hazardYellow, 0.35, 0.61, 0.12));
}
