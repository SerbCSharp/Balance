import { box, cyl } from "../meshPrimitives.js";

export function buildSolarPlant(g) {
  const gravel = 0x94a3b8;
  const panelBlue = 0x1e3a8a;
  const panelCell = 0x2563eb;
  const frameSilver = 0xe2e8f0;
  const steel = 0x334155;
  const wallWhite = 0xf8fafc;
  const accentGreen = 0x16a34a;

  // 1. Гравийная площадка солнечного поля
  g.add(box(0.9, 0.03, 0.9, gravel, 0, 0.015, 0));

  // 2. Три ряда наклонных солнечных фотоэлектрических столов
  for (const rz of [-0.27, -0.02, 0.23]) {
    for (const dx of [-0.24, 0.12]) {
      // Опорные стойки
      g.add(box(0.024, 0.14, 0.024, steel, dx - 0.1, 0.09, rz));
      g.add(box(0.024, 0.14, 0.024, steel, dx + 0.1, 0.09, rz));

      // Наклонная рама и фотопанель
      const frame = box(0.32, 0.016, 0.17, frameSilver, dx, 0.17, rz);
      frame.rotation.x = 0.42;
      g.add(frame);

      const cells = box(0.3, 0.02, 0.15, panelBlue, dx, 0.173, rz, panelCell);
      cells.rotation.x = 0.42;
      g.add(cells);
    }
  }

  // 3. Инверторная подстанция и контейнерные литиевые накопители энергии (справа)
  g.add(box(0.18, 0.22, 0.48, wallWhite, 0.35, 0.13, -0.12));
  g.add(box(0.19, 0.03, 0.5, accentGreen, 0.35, 0.24, -0.12));

  // Трансформатор вывода в сеть (справа спереди)
  g.add(box(0.16, 0.16, 0.2, steel, 0.35, 0.1, 0.28));
  for (const dz of [0.22, 0.34]) {
    g.add(cyl(0.014, 0.018, 0.08, 8, 0xd97706, 0.35, 0.22, dz));
  }

  return 0.34;
}

