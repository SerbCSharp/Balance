import { box, cyl, cone } from "../meshPrimitives.js";

export function buildCharcoalBurners(g) {
  // Площадка с золой + большая куча под дерном + поленницы
  g.add(cyl(0.44, 0.46, 0.04, 14, 0x3f3f46, 0, 0.02, 0));
  g.add(cone(0.34, 0.52, 12, 0x27272a, -0.06, 0.28, -0.06));

  // Вытяжная труба в центре кучи
  g.add(cyl(0.05, 0.06, 0.62, 8, 0x18181b, -0.06, 0.33, -0.06));

  // Запас дров и мешки с углем
  g.add(box(0.24, 0.18, 0.2, 0x78350f, 0.28, 0.1, 0.2));
  g.add(box(0.14, 0.14, 0.14, 0x09090b, -0.26, 0.08, 0.28));

  g.userData.chimneys = [{ x: -0.06, y: 0.65, z: -0.06, color: "dark" }];

  return 0.72;
}
