import { box, pitchedRoof } from "../meshPrimitives.js";

export function buildBrickKiln(g) {
  const darkWood = 0x451a03;
  const plankWood = 0x78350f;
  const darkBrick = 0x7f1d1d;
  const kilnBrick = 0x991b1b;
  const freshBrick = 0xdc2626;
  const rawClay = 0xb45309;
  const stoneTrim = 0x64748b;

  // 1. Кирпично-глиняная площадка двора
  g.add(box(0.88, 0.03, 0.88, 0x9a3412, 0, 0.015, 0));

  // 2. Сводчатая обжиговая печь с каменными контрфорсами (слева-сзади)
  g.add(box(0.56, 0.08, 0.52, stoneTrim, -0.1, 0.06, -0.12));
  g.add(box(0.52, 0.34, 0.48, kilnBrick, -0.1, 0.27, -0.12));

  for (const dx of [-0.35, 0.15]) {
    g.add(box(0.06, 0.36, 0.52, stoneTrim, dx, 0.26, -0.12));
  }

  // Светло-сланцевая двускатная кровля над сводом печи
  g.add(pitchedRoof(0.62, 0.22, 0.56, 0x64748b, -0.1, 0.44, -0.12));
  g.add(box(0.035, 0.035, 0.58, darkWood, -0.1, 0.66, -0.12));

  // Пылающее устье топки с каменной аркой-перемычкой
  g.add(box(0.24, 0.045, 0.05, stoneTrim, -0.1, 0.25, 0.125));
  g.add(box(0.18, 0.16, 0.04, 0xf97316, -0.1, 0.15, 0.122, 0xef4444));
  g.add(box(0.11, 0.09, 0.045, 0xfef08a, -0.1, 0.13, 0.126, 0xf59e0b));

  // 3. Высокая ступенчатая дымовая труба (справа-сзади)
  g.add(box(0.24, 0.34, 0.24, darkBrick, 0.27, 0.19, -0.18));
  g.add(box(0.26, 0.035, 0.26, stoneTrim, 0.27, 0.36, -0.18));
  g.add(box(0.19, 0.3, 0.19, kilnBrick, 0.27, 0.51, -0.18));
  g.add(box(0.15, 0.22, 0.15, darkBrick, 0.27, 0.76, -0.18));
  g.add(box(0.19, 0.04, 0.19, stoneTrim, 0.27, 0.87, -0.18));

  // 4. Навес-сушилка для сырцового кирпича (справа спереди)
  for (const dx of [0.16, 0.4]) {
    for (const dz of [0.06, 0.38]) {
      g.add(box(0.03, 0.32, 0.03, darkWood, dx, 0.18, dz));
    }
  }
  g.add(pitchedRoof(0.32, 0.11, 0.38, plankWood, 0.28, 0.34, 0.22));

  for (const py of [0.11, 0.22]) {
    g.add(box(0.2, 0.02, 0.28, darkWood, 0.28, py, 0.22));
    for (const dz of [0.13, 0.22, 0.31]) {
      g.add(box(0.14, 0.04, 0.055, rawClay, 0.28, py + 0.03, dz));
    }
  }

  // 5. Штабели готового красного кирпича на поддоне и поленница (слева спереди)
  g.add(box(0.24, 0.025, 0.18, plankWood, -0.02, 0.04, 0.33));
  g.add(box(0.1, 0.08, 0.14, freshBrick, -0.08, 0.09, 0.33));
  g.add(box(0.1, 0.08, 0.14, 0xef4444, 0.04, 0.09, 0.33));
  g.add(box(0.16, 0.07, 0.12, freshBrick, -0.02, 0.165, 0.33));

  g.add(box(0.18, 0.13, 0.14, plankWood, -0.31, 0.085, 0.32));
  g.add(box(0.16, 0.02, 0.15, darkWood, -0.31, 0.155, 0.32));

  // Координаты вершины трубы для густого дыма
  g.userData.chimneys = [{ x: 0.27, y: 0.9, z: -0.18, color: "dark" }];

  return 0.96;
}
