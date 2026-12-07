import { box, cyl, pitchedRoof } from "../meshPrimitives.js";

export function buildLumberjack(g) {
  // Бревенчатая изба с зеленой крышей
  g.add(box(0.5, 0.38, 0.46, 0x78350f, -0.14, 0.19, -0.1));
  g.add(pitchedRoof(0.58, 0.28, 0.52, 0x166534, -0.14, 0.38, -0.1));
  g.add(box(0.1, 0.22, 0.03, 0x451a03, -0.14, 0.12, 0.13));

  // Колода с топором и щепой
  g.add(cyl(0.09, 0.1, 0.14, 8, 0xb45309, -0.14, 0.07, 0.28));
  g.add(box(0.02, 0.16, 0.08, 0x94a3b8, -0.14, 0.18, 0.28));

  // Штабель сложенных бревен справа
  for (let row = 0; row < 3; row++) {
    for (let col = 0; col < 3 - row; col++) {
      const log = cyl(
        0.045,
        0.045,
        0.44,
        6,
        0x92400e,
        0.22 + col * 0.09 + row * 0.045,
        0.05 + row * 0.08,
        0.05,
      );
      log.rotation.x = Math.PI / 2;
      g.add(log);
    }
  }

  return 0.78;
}
