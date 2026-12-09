import { box, cyl, pitchedRoof } from "../meshPrimitives.js";

export function buildSandQuarry(g) {
  const beam = 0x451a03;
  const oak = 0x78350f;
  const plank = 0x92400e;
  const sandBank = 0xeab308;
  const sandMid = 0xfacc15;
  const quartzSand = 0xfef9c3;

  // 1. Песчаная площадка выработки
  g.add(box(0.88, 0.03, 0.88, 0xca8a04, 0, 0.015, 0));

  // 2. Террасный песчаный борт (задний план)
  g.add(box(0.84, 0.3, 0.4, sandBank, 0, 0.165, -0.22));
  g.add(box(0.56, 0.24, 0.28, sandMid, -0.12, 0.4, -0.26));
  g.add(box(0.32, 0.18, 0.22, sandBank, -0.22, 0.58, -0.28));

  // Светлая кварцевая жила на срезе забоя
  g.add(box(0.42, 0.22, 0.055, quartzSand, -0.1, 0.15, -0.01));
  g.add(box(0.26, 0.14, 0.055, 0xfef08a, -0.14, 0.32, -0.1));

  // Дощатая крепь, чтобы склон не осыпался
  for (const dx of [-0.32, -0.1, 0.12]) {
    g.add(box(0.028, 0.25, 0.032, beam, dx, 0.145, 0.025));
  }
  for (const py of [0.1, 0.2]) {
    g.add(box(0.48, 0.03, 0.024, plank, -0.1, py, 0.03));
  }

  // 3. Наклонный грохот (сито) на козлах + отвал гальки и просеянный песок
  for (const dx of [-0.02, 0.18]) {
    g.add(box(0.024, 0.22, 0.024, beam, dx, 0.125, 0.12));
    g.add(box(0.024, 0.1, 0.024, beam, dx, 0.065, 0.28));
  }
  const screenFrame = box(0.24, 0.022, 0.26, oak, 0.08, 0.16, 0.2);
  screenFrame.rotation.x = 0.52;
  g.add(screenFrame);

  const meshGrid = box(0.18, 0.028, 0.2, 0x94a3b8, 0.08, 0.162, 0.2);
  meshGrid.rotation.x = 0.52;
  g.add(meshGrid);

  // Конус просеянного кварцевого песка под ситом и галька спереди
  g.add(box(0.2, 0.07, 0.16, quartzSand, 0.08, 0.055, 0.19));
  g.add(box(0.13, 0.05, 0.11, 0xffffff, 0.08, 0.1, 0.19));
  g.add(box(0.18, 0.045, 0.09, 0x64748b, 0.08, 0.042, 0.35));

  // 4. Деревянные сходни, тачка и лопата (слева спереди)
  const ramp = box(0.12, 0.018, 0.32, plank, -0.34, 0.045, 0.22);
  ramp.rotation.x = 0.1;
  g.add(ramp);

  g.add(box(0.14, 0.075, 0.15, plank, -0.18, 0.085, 0.3));
  g.add(box(0.11, 0.045, 0.12, quartzSand, -0.18, 0.132, 0.3));
  const wheel = cyl(0.036, 0.036, 0.02, 10, beam, -0.18, 0.052, 0.2);
  wheel.rotation.z = Math.PI / 2;
  g.add(wheel);
  g.add(box(0.016, 0.016, 0.2, beam, -0.22, 0.075, 0.34));
  g.add(box(0.016, 0.016, 0.2, beam, -0.14, 0.075, 0.34));

  g.add(box(0.045, 0.065, 0.014, 0x94a3b8, -0.28, 0.065, 0.11));
  const shovel = box(0.016, 0.22, 0.016, oak, -0.28, 0.17, 0.13);
  shovel.rotation.x = 0.24;
  g.add(shovel);

  // 5. Навес и мешки сухого песка для стеклодувов (справа)
  for (const dx of [0.22, 0.42]) {
    for (const dz of [0.06, 0.38]) {
      g.add(box(0.026, 0.28, 0.026, beam, dx, 0.16, dz));
    }
  }
  g.add(pitchedRoof(0.28, 0.11, 0.38, oak, 0.32, 0.3, 0.22));
  g.add(box(0.18, 0.024, 0.28, beam, 0.32, 0.042, 0.22));

  for (const [sx, sz] of [
    [0.28, 0.14],
    [0.36, 0.16],
    [0.29, 0.27],
    [0.36, 0.29],
  ]) {
    g.add(cyl(0.04, 0.046, 0.11, 8, quartzSand, sx, 0.105, sz));
  }

  return 0.72;
}
