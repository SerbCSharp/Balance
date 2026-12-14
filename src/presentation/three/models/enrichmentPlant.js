import { box, cyl, pitchedRoof } from "../meshPrimitives.js";

export function buildEnrichmentPlant(g) {
  const concrete = 0x94a3b8;
  const wallWhite = 0xf8fafc;
  const techBlue = 0x0284c7;
  const steel = 0x334155;
  const iron = 0x1e293b;
  const hazardYellow = 0xeab308;

  // 1. Бетонная площадка завода
  g.add(box(0.9, 0.03, 0.9, concrete, 0, 0.015, 0));

  // 2. Длинный герметичный каскадный зал газовых центрифуг (сзади)
  g.add(box(0.82, 0.42, 0.46, wallWhite, 0, 0.23, -0.16));
  g.add(box(0.84, 0.045, 0.48, techBlue, 0, 0.42, -0.16));
  g.add(pitchedRoof(0.86, 0.14, 0.5, steel, 0, 0.445, -0.16));

  // Вертикальные ребра жёсткости и смотровые окна пультовой
  for (const dx of [-0.39, -0.13, 0.13, 0.39]) {
    g.add(box(0.03, 0.44, 0.49, steel, dx, 0.23, -0.16));
  }
  for (const dx of [-0.26, 0.26]) {
    g.add(box(0.16, 0.12, 0.025, 0xbae6fd, dx, 0.3, 0.075, 0x38bdf8));
  }

  // 3. Ряд цилиндрических баллонов/центрифуг и трубопровод спереди слева
  g.add(box(0.4, 0.05, 0.24, steel, -0.2, 0.045, 0.26));
  for (const cx of [-0.33, -0.2, -0.07]) {
    g.add(cyl(0.048, 0.048, 0.28, 12, 0xcbd5e1, cx, 0.21, 0.26));
    g.add(cyl(0.052, 0.052, 0.02, 12, techBlue, cx, 0.31, 0.26));
  }
  const manifold = cyl(0.016, 0.016, 0.34, 8, iron, -0.2, 0.36, 0.26);
  manifold.rotation.z = Math.PI / 2;
  g.add(manifold);

  // 4. Транспортные контейнеры с обогащённым ядерным топливом (справа спереди)
  g.add(box(0.32, 0.04, 0.24, concrete, 0.24, 0.04, 0.26));
  for (const cz of [0.2, 0.32]) {
    const cask = cyl(0.042, 0.042, 0.22, 12, hazardYellow, 0.24, 0.105, cz);
    cask.rotation.z = Math.PI / 2;
    g.add(cask);
    const cap = cyl(0.046, 0.046, 0.03, 12, iron, 0.13, 0.105, cz);
    cap.rotation.z = Math.PI / 2;
    g.add(cap);
  }

  return 0.64;
}
