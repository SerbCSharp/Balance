import { box, cyl, pitchedRoof } from "../meshPrimitives.js";

export function buildLithiumMine(g) {
  const concrete = 0x94a3b8;
  const wallWhite = 0xf8fafc;
  const lithiumCyan = 0x38bdf8;
  const brineTeal = 0x06b6d4;
  const steel = 0x334155;
  const iron = 0x1e293b;

  // 1. Бетонированная площадка промысла
  g.add(box(0.88, 0.03, 0.88, concrete, 0, 0.015, 0));

  // 2. Два рассольно-испарительных бассейна с голубым раствором лития (слева-сзади)
  for (const [bx, bz] of [
    [-0.22, -0.26],
    [-0.22, -0.02],
  ]) {
    g.add(box(0.36, 0.07, 0.2, wallWhite, bx, 0.055, bz));
    g.add(box(0.31, 0.02, 0.15, brineTeal, bx, 0.088, bz, lithiumCyan));
  }

  // 3. Цех электролиза и осаждения карбоната лития (справа-сзади)
  g.add(box(0.38, 0.36, 0.44, wallWhite, 0.22, 0.2, -0.14));
  g.add(box(0.4, 0.04, 0.46, lithiumCyan, 0.22, 0.37, -0.14));
  g.add(pitchedRoof(0.42, 0.12, 0.48, steel, 0.22, 0.39, -0.14));

  // Насосная скважина и трубопровод от бассейнов в цех
  g.add(cyl(0.04, 0.05, 0.28, 10, iron, -0.24, 0.16, 0.22));
  const pipe = cyl(0.016, 0.016, 0.44, 8, steel, -0.02, 0.16, 0.12);
  pipe.rotation.z = Math.PI / 2;
  g.add(pipe);

  // 4. Паллеты с готовыми серебристо-белыми блоками лития (спереди)
  g.add(box(0.42, 0.03, 0.2, steel, 0.12, 0.04, 0.31));
  for (const [lx, col] of [
    [-0.01, 0xe0f2fe],
    [0.12, wallWhite],
    [0.25, 0xe0f2fe],
  ]) {
    g.add(box(0.09, 0.08, 0.14, col, lx, 0.095, 0.31));
    g.add(box(0.095, 0.016, 0.145, lithiumCyan, lx, 0.11, 0.31));
  }

  return 0.56;
}

