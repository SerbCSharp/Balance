import { box, cyl, pitchedRoof } from "../meshPrimitives.js";

export function buildSawPit(g) {
  // Опилочный настил и яма
  g.add(box(0.84, 0.04, 0.78, 0xd97706, 0, 0.02, 0));
  g.add(box(0.46, 0.05, 0.26, 0x27272a, 0, 0.03, 0));

  // Высокие козлы и навес на 4 столбах
  for (const dx of [-0.32, 0.32]) {
    for (const dz of [-0.26, 0.26]) {
      g.add(box(0.06, 0.52, 0.06, 0x451a03, dx, 0.26, dz));
    }
  }
  g.add(pitchedRoof(0.78, 0.24, 0.68, 0x92400e, 0, 0.52, 0));

  // Распиливаемое бревно и стопка готовых досок рядом
  const log = cyl(0.07, 0.07, 0.58, 8, 0xb45309, 0, 0.24, 0);
  log.rotation.z = Math.PI / 2;
  g.add(log);
  g.add(box(0.42, 0.14, 0.18, 0xfef08a, 0, 0.1, 0.28));

  return 0.85;
}
