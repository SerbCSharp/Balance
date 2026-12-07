import { box, cone, pitchedRoof } from "../meshPrimitives.js";

export function buildMonasteryScriptorium(g) {
  // Каменный зал скриптория с контрфорсами и фиолетовой крышей
  g.add(box(0.78, 0.52, 0.58, 0xe2e8f0, 0.06, 0.26, -0.04));
  g.add(pitchedRoof(0.84, 0.34, 0.64, 0x6b21a8, 0.06, 0.52, -0.04));

  // Стрельчатые светящиеся окна
  for (const dx of [-0.1, 0.1, 0.28]) {
    g.add(box(0.07, 0.2, 0.03, 0xfef08a, dx, 0.28, 0.26, 0xf59e0b));
  }

  // Башня с шатровым шпилем
  g.add(box(0.28, 0.94, 0.28, 0xcbd5e1, -0.26, 0.47, 0.14));
  const spire = cone(0.22, 0.36, 4, 0x581c87, -0.26, 1.12, 0.14);
  spire.rotation.y = Math.PI / 4;
  g.add(spire);

  return 1.35;
}
