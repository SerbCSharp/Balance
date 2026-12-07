import { box, pitchedRoof } from "../meshPrimitives.js";

export function buildSheepFarm(g) {
  // Луг + хлев с сеновалом + забор загона + овечки
  g.add(box(0.88, 0.04, 0.88, 0x65a30d, 0, 0.02, 0));
  g.add(box(0.46, 0.34, 0.4, 0x92400e, -0.18, 0.19, -0.2));
  g.add(pitchedRoof(0.52, 0.24, 0.46, 0xb45309, -0.18, 0.36, -0.2));

  // Забор загона
  g.add(box(0.84, 0.1, 0.025, 0x78350f, 0, 0.06, 0.41));
  g.add(box(0.025, 0.1, 0.84, 0x78350f, 0.41, 0.06, 0));

  // Три пушистые овечки с темными мордочками
  const sheepPos = [
    { x: 0.18, z: 0.08 },
    { x: 0.04, z: 0.26 },
    { x: 0.24, z: 0.28 },
  ];
  for (const s of sheepPos) {
    g.add(box(0.15, 0.12, 0.1, 0xf8fafc, s.x, 0.1, s.z));
    g.add(box(0.06, 0.08, 0.07, 0x334155, s.x + 0.08, 0.12, s.z));
  }

  return 0.68;
}
