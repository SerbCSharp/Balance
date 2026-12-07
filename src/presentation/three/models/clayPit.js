import { box, pitchedRoof } from "../meshPrimitives.js";

export function buildClayPit(g) {
  g.add(box(0.86, 0.08, 0.86, 0xb45309, 0, 0.04, 0));
  g.add(box(0.54, 0.26, 0.42, 0x92400e, -0.14, 0.17, -0.18));

  // Навес для сушки глины и тачка
  g.add(pitchedRoof(0.46, 0.18, 0.38, 0x78350f, 0.18, 0.32, 0.14));
  for (const dx of [0.02, 0.34]) {
    for (const dz of [0.0, 0.28]) {
      g.add(box(0.04, 0.28, 0.04, 0x451a03, dx, 0.16, dz));
    }
  }
  g.add(box(0.32, 0.1, 0.22, 0xd97706, 0.18, 0.1, 0.14));

  return 0.62;
}
