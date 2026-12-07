import { box, cyl, pitchedRoof } from "../meshPrimitives.js";

export function buildParchmentMaker(g) {
  const darkWood = 0x451a03;
  const oakWood = 0x78350f;
  const lightWall = 0xf8fafc;
  const roofAmber = 0xd97706;
  const parchmentCream = 0xfef3c7;
  const parchmentGold = 0xfde68a;
  const rawHide = 0x92400e;

  // 1. Светлый мощёный дворик мастерской
  g.add(box(0.88, 0.03, 0.88, 0xcbd5e1, 0, 0.015, 0));

  // 2. Фахверковая мастерская пергаментщика (слева-сзади)
  g.add(box(0.56, 0.08, 0.48, 0x64748b, -0.12, 0.06, -0.14));
  g.add(box(0.52, 0.34, 0.44, lightWall, -0.12, 0.27, -0.14));

  // Фахверковые балки и стойки
  g.add(box(0.54, 0.035, 0.46, darkWood, -0.12, 0.27, -0.14));
  g.add(box(0.54, 0.035, 0.46, darkWood, -0.12, 0.43, -0.14));
  for (const dx of [-0.37, -0.12, 0.13]) {
    for (const dz of [-0.35, 0.07]) {
      g.add(box(0.035, 0.35, 0.035, darkWood, dx, 0.27, dz));
    }
  }

  // Двускатная янтарно-черепичная крыша + коньковый брус
  g.add(pitchedRoof(0.62, 0.28, 0.52, roofAmber, -0.12, 0.44, -0.14));
  g.add(box(0.035, 0.035, 0.54, darkWood, -0.12, 0.72, -0.14));

  // Дверь мастерской с козырьком и светящееся окно
  g.add(box(0.12, 0.22, 0.03, oakWood, -0.24, 0.2, 0.085));
  g.add(box(0.16, 0.025, 0.09, darkWood, -0.24, 0.32, 0.12));
  g.add(box(0.11, 0.11, 0.03, 0xfef08a, -0.01, 0.31, 0.085, 0xf59e0b));

  // 3. Деревянные рамы-пяльцы с растянутым пергаментом для сушки (спереди)
  const frames = [
    { x: -0.26, z: 0.28, skin: parchmentCream },
    { x: 0.02, z: 0.31, skin: parchmentGold },
  ];
  for (const f of frames) {
    // Опорные лапы, стойки и перекладины рамы
    g.add(box(0.24, 0.025, 0.1, darkWood, f.x, 0.04, f.z));
    g.add(box(0.025, 0.28, 0.025, oakWood, f.x - 0.1, 0.18, f.z));
    g.add(box(0.025, 0.28, 0.025, oakWood, f.x + 0.1, 0.18, f.z));
    g.add(box(0.24, 0.025, 0.025, oakWood, f.x, 0.31, f.z));
    g.add(box(0.24, 0.025, 0.025, oakWood, f.x, 0.07, f.z));

    // Натянутый на раму лист пергамента
    g.add(box(0.16, 0.19, 0.015, f.skin, f.x, 0.19, f.z));
  }

  // Третья рама сбоку (справа-сзади) под углом к солнцу
  g.add(box(0.025, 0.28, 0.24, oakWood, 0.32, 0.18, -0.18));
  g.add(box(0.015, 0.19, 0.16, parchmentCream, 0.32, 0.19, -0.18));

  // 4. Дубовые чаны для золения и промывки шкур (справа)
  // Большой чан с известковым раствором
  g.add(cyl(0.095, 0.085, 0.16, 10, oakWood, 0.3, 0.1, 0.06));
  g.add(cyl(0.082, 0.082, 0.01, 10, 0xe2e8f0, 0.3, 0.175, 0.06));

  // Второй чан с чистой водой для промывки
  g.add(cyl(0.085, 0.075, 0.15, 10, 0x92400e, 0.31, 0.095, 0.27));
  g.add(cyl(0.072, 0.072, 0.01, 10, 0x38bdf8, 0.31, 0.165, 0.27));

  // 5. Стопка невыделанных шкур и рулоны готового пергамента
  g.add(box(0.15, 0.06, 0.12, rawHide, 0.14, 0.055, 0.12));
  // Свитки готового пергамента на верстаке
  const scroll1 = cyl(0.022, 0.022, 0.13, 8, parchmentCream, 0.14, 0.1, 0.11);
  scroll1.rotation.z = Math.PI / 2;
  g.add(scroll1);

  return 0.84;
}
