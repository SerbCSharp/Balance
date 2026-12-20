import { box, cyl, pitchedRoof } from "../meshPrimitives.js";

export function buildElectrolyzerPlant(g) {
  const concrete = 0x94a3b8;
  const wallWhite = 0xf8fafc;
  const hydroCyan = 0x38bdf8;
  const deepCyan = 0x0284c7;
  const steel = 0x334155;
  const silver = 0xcbd5e1;

  // 1. Бетонная площадка электролизного комплекса
  g.add(box(0.9, 0.03, 0.9, concrete, 0, 0.015, 0));

  // 2. Главный модуль мембранного электролиза воды (слева-сзади)
  g.add(box(0.58, 0.4, 0.48, wallWhite, -0.13, 0.22, -0.14));
  g.add(box(0.6, 0.045, 0.5, hydroCyan, -0.13, 0.4, -0.14, deepCyan));
  g.add(pitchedRoof(0.62, 0.14, 0.52, steel, -0.13, 0.425, -0.14));

  // Светящиеся секции электролизёров на фасаде
  for (const dx of [-0.28, -0.13, 0.02]) {
    g.add(box(0.1, 0.2, 0.025, 0xbae6fd, dx, 0.23, 0.105, hydroCyan));
  }

  // 3. Два вертикальных криогенных резервуара водорода H2 (справа-сзади)
  for (const rz of [-0.26, -0.02]) {
    g.add(cyl(0.085, 0.085, 0.52, 16, silver, 0.3, 0.29, rz));
    g.add(cyl(0.09, 0.09, 0.03, 16, hydroCyan, 0.3, 0.44, rz));
    g.add(cyl(0.035, 0.085, 0.07, 16, wallWhite, 0.3, 0.585, rz));
  }

  // Коллектор подачи газа из цеха в резервуары
  const pipe = cyl(0.018, 0.018, 0.26, 8, steel, 0.18, 0.36, -0.14);
  pipe.rotation.z = Math.PI / 2;
  g.add(pipe);

  // 4. Кассеты баллонов высокого давления на отгрузке (спереди)
  g.add(box(0.56, 0.04, 0.22, steel, 0, 0.045, 0.29));
  for (const bx of [-0.18, 0, 0.18]) {
    const tank = cyl(0.042, 0.042, 0.17, 12, wallWhite, bx, 0.11, 0.29);
    tank.rotation.x = Math.PI / 2;
    g.add(tank);
    const band = cyl(0.045, 0.045, 0.028, 12, hydroCyan, bx, 0.11, 0.29);
    band.rotation.x = Math.PI / 2;
    g.add(band);
  }

  return 0.68;
}
