import { box, cyl, pitchedRoof } from "../meshPrimitives.js";

export function buildTruckDepot(g) {
  const asphalt = 0x475569;
  const concrete = 0xcbd5e1;
  const wallLight = 0xf8fafc;
  const roofBlue = 0x1d4ed8;
  const steel = 0x334155;
  const iron = 0x1e293b;
  const amber = 0xf59e0b;

  // 1. Асфальто-бетонная площадка автобазы
  g.add(box(0.9, 0.03, 0.9, asphalt, 0, 0.015, 0));

  // 2. Погрузочная бетонная рампа и ангар терминала (слева-сзади)
  g.add(box(0.84, 0.09, 0.5, concrete, 0, 0.065, -0.14));
  g.add(box(0.78, 0.34, 0.42, wallLight, -0.02, 0.28, -0.16));
  for (const dx of [-0.39, -0.14, 0.11, 0.35]) {
    g.add(box(0.035, 0.36, 0.45, steel, dx, 0.28, -0.16));
  }

  g.add(pitchedRoof(0.84, 0.18, 0.48, roofBlue, -0.02, 0.45, -0.16));
  g.add(box(0.032, 0.032, 0.5, iron, -0.02, 0.63, -0.16));

  // Три роллетных погрузочных дока с желтыми отбойниками
  for (const dx of [-0.26, -0.02, 0.22]) {
    g.add(box(0.16, 0.22, 0.025, steel, dx, 0.22, 0.055));
    g.add(box(0.18, 0.022, 0.035, amber, dx, 0.34, 0.055));
  }

  // Навес над погрузочной рампой
  const canopy = box(0.8, 0.024, 0.16, steel, -0.02, 0.39, 0.12);
  canopy.rotation.x = 0.12;
  g.add(canopy);

  // 3. Диспетчерская башня над терминалом (справа-сзади)
  g.add(box(0.2, 0.2, 0.2, wallLight, 0.3, 0.54, -0.24));
  g.add(box(0.16, 0.09, 0.16, 0xbae6fd, 0.3, 0.56, -0.24, 0x38bdf8));
  g.add(box(0.24, 0.025, 0.24, roofBlue, 0.3, 0.65, -0.24));

  // 4. Топливозаправочный островок для грузовиков (слева спереди)
  g.add(box(0.28, 0.03, 0.12, concrete, -0.24, 0.04, 0.31));
  for (const dx of [-0.31, -0.17]) {
    g.add(box(0.055, 0.13, 0.055, 0xdc2626, dx, 0.115, 0.31));
    g.add(box(0.04, 0.035, 0.06, 0xfef08a, dx, 0.15, 0.31, amber));
  }
  // Козырёк заправки
  for (const dx of [-0.35, -0.13]) {
    g.add(box(0.02, 0.24, 0.02, iron, dx, 0.16, 0.31));
  }
  g.add(box(0.32, 0.025, 0.18, roofBlue, -0.24, 0.28, 0.31));

  // 5. Паллеты грузов и КПП со шлагбаумом (справа спереди)
  g.add(box(0.2, 0.025, 0.14, 0x78350f, 0.06, 0.04, 0.31));
  g.add(box(0.08, 0.07, 0.1, amber, 0.02, 0.085, 0.31));
  g.add(box(0.08, 0.09, 0.1, 0x38bdf8, 0.11, 0.095, 0.31));

  g.add(box(0.11, 0.16, 0.11, wallLight, 0.34, 0.1, 0.34));
  g.add(box(0.13, 0.02, 0.13, roofBlue, 0.34, 0.19, 0.34));
  // Шлагбаум
  const gate = box(0.18, 0.014, 0.014, 0xdc2626, 0.24, 0.12, 0.39);
  gate.rotation.z = -0.35;
  g.add(gate);

  return 0.74;
}

