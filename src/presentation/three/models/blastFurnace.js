import { box, cyl, pitchedRoof } from "../meshPrimitives.js";

export function buildBlastFurnace(g) {
  const beam = 0x451a03;
  const oak = 0x78350f;
  const stone = 0x64748b;
  const darkIron = 0x334155;
  const brick = 0x991b1b;

  // 1. Шлаково-литейный двор
  g.add(box(0.88, 0.03, 0.88, 0x475569, 0, 0.015, 0));

  // 2. Массивный каменный горн и конусная шахта домны
  g.add(box(0.54, 0.24, 0.54, stone, -0.13, 0.14, -0.12));
  g.add(cyl(0.18, 0.26, 0.74, 14, brick, -0.13, 0.62, -0.12));
  g.add(cyl(0.22, 0.18, 0.15, 14, 0x7f1d1d, -0.13, 1.06, -0.12));

  for (const hy of [0.36, 0.58, 0.8]) {
    g.add(cyl(0.248, 0.254, 0.028, 14, darkIron, -0.13, hy, -0.12));
  }

  // Колошниковая площадка и перила наверху шахты
  g.add(cyl(0.27, 0.27, 0.025, 12, darkIron, -0.13, 0.99, -0.12));
  for (let i = 0; i < 6; i++) {
    const a = (i * Math.PI) / 3;
    g.add(
      box(
        0.018,
        0.1,
        0.018,
        darkIron,
        -0.13 + Math.cos(a) * 0.24,
        1.05,
        -0.12 + Math.sin(a) * 0.24,
      ),
    );
  }

  // 3. Летка и песчаная постель с канавами для чушек чугуна (спереди слева)
  g.add(box(0.18, 0.14, 0.05, 0xf97316, -0.13, 0.16, 0.155, 0xef4444));
  g.add(box(0.1, 0.08, 0.055, 0xfef08a, -0.13, 0.14, 0.16, 0xf59e0b));

  g.add(box(0.42, 0.035, 0.26, 0xa8a29e, -0.13, 0.045, 0.3));
  // Главный литейный жёлоб и боковые «свинки» чугуна
  g.add(box(0.05, 0.018, 0.24, 0xf97316, -0.13, 0.068, 0.29, 0xef4444));
  for (const dz of [0.23, 0.29, 0.35]) {
    g.add(box(0.12, 0.022, 0.028, 0xf59e0b, -0.22, 0.068, dz, 0xef4444));
    g.add(box(0.12, 0.022, 0.028, 0x475569, -0.04, 0.068, dz));
  }

  // 4. Эстакада подачи шихты с вагонеткой (справа)
  for (const dz of [-0.2, -0.04]) {
    g.add(box(0.03, 0.54, 0.03, beam, 0.24, 0.28, dz));
    g.add(box(0.03, 0.28, 0.03, beam, 0.38, 0.15, dz));
  }
  const bridge = box(0.44, 0.03, 0.22, oak, 0.18, 0.72, -0.12);
  bridge.rotation.z = 0.62;
  g.add(bridge);

  const cart = box(0.13, 0.09, 0.13, darkIron, 0.2, 0.78, -0.12);
  cart.rotation.z = 0.62;
  g.add(cart);

  // 5. Навес воздуходувки и закрома руды/угля (справа спереди)
  for (const dx of [0.16, 0.4]) {
    for (const dz of [0.06, 0.36]) {
      g.add(box(0.03, 0.28, 0.03, beam, dx, 0.16, dz));
    }
  }
  g.add(pitchedRoof(0.3, 0.1, 0.36, darkIron, 0.28, 0.3, 0.21));
  g.add(box(0.18, 0.08, 0.13, 0xb45309, 0.28, 0.07, 0.14));
  g.add(box(0.18, 0.08, 0.13, 0x1e293b, 0.28, 0.07, 0.29));

  g.userData.chimneys = [{ x: -0.13, y: 1.18, z: -0.12, color: "dark" }];
  return 1.26;
}
