import { box, cyl, pitchedRoof } from "../meshPrimitives.js";

export function buildCokeBlastFurnace(g) {
  const iron = 0x1e293b;
  const steel = 0x475569;
  const brick = 0x991b1b;
  const darkBrick = 0x7f1d1d;

  g.add(box(0.88, 0.03, 0.88, 0x334155, 0, 0.015, 0));

  g.add(box(0.46, 0.24, 0.46, steel, -0.18, 0.14, -0.14));
  g.add(cyl(0.19, 0.25, 0.84, 16, iron, -0.18, 0.66, -0.14));
  g.add(cyl(0.14, 0.19, 0.18, 16, steel, -0.18, 1.15, -0.14));

  for (const py of [0.46, 0.76, 1.04]) {
    g.add(cyl(0.27, 0.27, 0.025, 14, steel, -0.18, py, -0.14));
  }

  const gasPipe = cyl(0.035, 0.035, 0.34, 8, steel, 0.02, 0.98, -0.18);
  gasPipe.rotation.z = Math.PI / 2 - 0.35;
  g.add(gasPipe);

  for (const [kx, kz] of [
    [0.18, -0.22],
    [0.34, -0.22],
  ]) {
    g.add(cyl(0.075, 0.075, 0.78, 12, brick, kx, 0.41, kz));
    g.add(cyl(0.01, 0.075, 0.08, 12, darkBrick, kx, 0.84, kz));
    g.add(cyl(0.08, 0.08, 0.02, 12, iron, kx, 0.55, kz));
  }

  const hoist = box(0.52, 0.035, 0.16, steel, 0.08, 0.68, -0.02);
  hoist.rotation.z = 0.78;
  g.add(hoist);

  const skip = box(0.11, 0.08, 0.11, 0xb45309, 0.1, 0.74, -0.02);
  skip.rotation.z = 0.78;
  g.add(skip);

  g.add(box(0.48, 0.14, 0.04, 0xf97316, -0.18, 0.15, 0.095, 0xef4444));
  for (const dx of [-0.38, 0.02]) {
    g.add(box(0.03, 0.26, 0.03, iron, dx, 0.15, 0.36));
  }
  g.add(pitchedRoof(0.46, 0.12, 0.32, steel, -0.18, 0.28, 0.23));

  g.add(box(0.06, 0.02, 0.22, 0xfef08a, -0.18, 0.06, 0.2, 0xf59e0b));
  g.add(cyl(0.085, 0.065, 0.14, 12, iron, 0.18, 0.12, 0.28));
  g.add(cyl(0.075, 0.075, 0.015, 12, 0xf97316, 0.18, 0.192, 0.28));

  g.userData.chimneys = [{ x: -0.18, y: 1.26, z: -0.14, color: "dark" }];
  return 1.32;
}
