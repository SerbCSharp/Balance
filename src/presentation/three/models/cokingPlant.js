import { box, cyl, pitchedRoof } from "../meshPrimitives.js";

export function buildCokingPlant(g) {
  const brick = 0x991b1b;
  const darkBrick = 0x7f1d1d;
  const iron = 0x334155;
  const stone = 0x64748b;
  const coalBlack = 0x18181b;
  const cokeSilver = 0x52525b;

  g.add(box(0.88, 0.03, 0.88, 0x475569, 0, 0.015, 0));

  g.add(box(0.68, 0.08, 0.42, stone, -0.06, 0.06, -0.14));
  g.add(box(0.64, 0.34, 0.38, brick, -0.06, 0.27, -0.14));
  g.add(box(0.68, 0.04, 0.42, iron, -0.06, 0.45, -0.14));

  const chamberXs = [-0.28, -0.13, 0.02, 0.17];
  for (const cx of chamberXs) {
    g.add(box(0.1, 0.24, 0.03, iron, cx, 0.24, 0.055));
    g.add(box(0.06, 0.16, 0.035, 0xf97316, cx, 0.23, 0.06, 0xef4444));
    g.add(cyl(0.035, 0.04, 0.05, 8, iron, cx, 0.49, -0.14));
  }
  for (const dx of [-0.36, -0.2, -0.05, 0.1, 0.25]) {
    g.add(box(0.024, 0.38, 0.42, iron, dx, 0.27, -0.14));
  }

  g.add(box(0.22, 0.56, 0.26, darkBrick, -0.32, 0.3, -0.18));
  g.add(pitchedRoof(0.26, 0.12, 0.3, iron, -0.32, 0.58, -0.18));
  g.add(box(0.16, 0.06, 0.16, coalBlack, -0.32, 0.52, -0.18));

  g.add(box(0.18, 0.32, 0.18, darkBrick, 0.34, 0.18, -0.22));
  g.add(cyl(0.065, 0.085, 0.66, 12, brick, 0.34, 0.65, -0.22));
  g.add(cyl(0.085, 0.085, 0.035, 12, iron, 0.34, 0.98, -0.22));

  g.add(box(0.76, 0.025, 0.26, 0x64748b, -0.02, 0.04, 0.27));
  g.add(box(0.74, 0.016, 0.018, 0x94a3b8, -0.02, 0.058, 0.16));
  g.add(box(0.74, 0.016, 0.018, 0x94a3b8, -0.02, 0.058, 0.36));

  g.add(box(0.2, 0.11, 0.16, iron, -0.12, 0.12, 0.26));
  g.add(box(0.16, 0.05, 0.12, 0xf97316, -0.12, 0.18, 0.26, 0xef4444));

  g.add(box(0.24, 0.08, 0.18, cokeSilver, 0.22, 0.09, 0.27));
  g.add(box(0.16, 0.06, 0.12, 0x71717a, 0.22, 0.14, 0.27));

  g.userData.chimneys = [{ x: 0.34, y: 1.02, z: -0.22, color: "dark" }];
  return 1.08;
}
