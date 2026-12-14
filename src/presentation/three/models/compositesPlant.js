import { box, cyl, pitchedRoof } from "../meshPrimitives.js";

export function buildCompositesPlant(g) {
  const concrete = 0x94a3b8;
  const wallWhite = 0xf8fafc;
  const carbonBlack = 0x18181b;
  const carbonTrim = 0x0ea5e9;
  const steel = 0x334155;

  // 1. Бетонный двор завода композитов
  g.add(box(0.9, 0.03, 0.9, concrete, 0, 0.015, 0));

  // 2. Главный производственный корпус (слева-сзади)
  g.add(box(0.58, 0.4, 0.5, wallWhite, -0.13, 0.22, -0.12));
  g.add(box(0.6, 0.045, 0.52, carbonTrim, -0.13, 0.4, -0.12));
  g.add(pitchedRoof(0.64, 0.16, 0.56, carbonBlack, -0.13, 0.425, -0.12));

  // Панорамные окна лаборатории материалов
  g.add(box(0.36, 0.14, 0.025, 0xbae6fd, -0.13, 0.26, 0.135, 0x38bdf8));

  // 3. Горизонтальный промышленный автоклав для спекания углепластика (справа-сзади)
  g.add(box(0.24, 0.08, 0.44, steel, 0.3, 0.06, -0.12));
  const autoclave = cyl(0.11, 0.11, 0.46, 16, carbonBlack, 0.3, 0.19, -0.12);
  autoclave.rotation.x = Math.PI / 2;
  g.add(autoclave);
  const hatch = cyl(0.115, 0.115, 0.03, 16, carbonTrim, 0.3, 0.19, 0.115);
  hatch.rotation.x = Math.PI / 2;
  g.add(hatch);

  // 4. Бобины углеволокна и готовые чёрные углепластиковые панели (спереди)
  g.add(box(0.34, 0.03, 0.18, steel, -0.22, 0.04, 0.31));
  for (const sx of [-0.3, -0.14]) {
    const spool = cyl(0.06, 0.06, 0.1, 12, carbonBlack, sx, 0.11, 0.31);
    spool.rotation.z = Math.PI / 2;
    g.add(spool);
  }

  // Паллета готовых композитных плит (справа спереди)
  g.add(box(0.32, 0.03, 0.2, steel, 0.22, 0.04, 0.3));
  for (let py = 0.07; py <= 0.16; py += 0.042) {
    g.add(box(0.28, 0.024, 0.16, carbonBlack, 0.22, py, 0.3));
  }

  return 0.62;
}

