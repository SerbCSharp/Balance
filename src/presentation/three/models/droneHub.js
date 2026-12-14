import { box, cyl, pitchedRoof } from "../meshPrimitives.js";

export function buildDroneHub(g) {
  const asphalt = 0x334155;
  const concrete = 0xcbd5e1;
  const wallWhite = 0xf8fafc;
  const droneCyan = 0x38bdf8;
  const padDark = 0x0f172a;
  const steel = 0x475569;
  const amber = 0xf59e0b;

  // 1. Площадка хаба дронов
  g.add(box(0.9, 0.03, 0.9, asphalt, 0, 0.015, 0));

  // 2. Автоматизированный склад-терминал выдачи посылок (сзади)
  g.add(box(0.82, 0.34, 0.36, wallWhite, 0, 0.19, -0.22));
  g.add(box(0.84, 0.04, 0.38, droneCyan, 0, 0.35, -0.22, 0x0284c7));
  g.add(pitchedRoof(0.86, 0.12, 0.4, steel, 0, 0.37, -0.22));

  // Автоматические шлюзы выдачи грузов дронам
  for (const dx of [-0.24, 0.24]) {
    g.add(box(0.18, 0.18, 0.025, padDark, dx, 0.14, -0.035));
    g.add(box(0.2, 0.02, 0.03, amber, dx, 0.24, -0.035));
  }

  // 3. Диспетчерская вышка управления полётами с антенной (по центру)
  g.add(box(0.16, 0.46, 0.16, wallWhite, 0, 0.25, -0.08));
  g.add(box(0.18, 0.08, 0.18, 0xbae6fd, 0, 0.42, -0.08, droneCyan));
  g.add(cyl(0.012, 0.018, 0.2, 8, steel, 0, 0.58, -0.08));

  // 4. Две взлётно-посадочные зарядные площадки с маркировкой (спереди)
  for (const px of [-0.24, 0.24]) {
    g.add(cyl(0.16, 0.17, 0.04, 16, concrete, px, 0.04, 0.24));
    g.add(cyl(0.145, 0.145, 0.044, 16, padDark, px, 0.042, 0.24));
    // Светящееся посадочное кольцо
    g.add(cyl(0.125, 0.125, 0.048, 16, droneCyan, px, 0.044, 0.24));
    g.add(cyl(0.105, 0.105, 0.05, 16, padDark, px, 0.045, 0.24));
  }

  // Дежурный грузовой дрон на левой площадке
  g.add(box(0.08, 0.03, 0.08, wallWhite, -0.24, 0.09, 0.24));
  for (const [rx, rz] of [
    [-0.29, 0.19],
    [-0.19, 0.19],
    [-0.29, 0.29],
    [-0.19, 0.29],
  ]) {
    g.add(cyl(0.026, 0.026, 0.008, 10, droneCyan, rx, 0.105, rz));
  }

  return 0.7;
}

