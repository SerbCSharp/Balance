import { box, cyl, pitchedRoof } from "../meshPrimitives.js";

export function buildBurgherHouse(g) {
  const beam = 0x451a03;
  const oak = 0x78350f;
  const stone = 0x64748b;
  const trim = 0x94a3b8;
  const roof = 0xb91c1c;
  const darkRoof = 0x991b1b;

  // 1. Мощёный городской участок и каменный цоколь
  g.add(box(0.88, 0.03, 0.88, 0xcbd5e1, 0, 0.015, 0));
  g.add(box(0.68, 0.11, 0.62, stone, -0.04, 0.075, -0.05));

  // 2. Первый этаж (штукатурка) и вынесенный второй этаж (фахверк)
  g.add(box(0.64, 0.29, 0.58, 0xf1f5f9, -0.04, 0.275, -0.05));
  g.add(box(0.7, 0.3, 0.64, 0xfef3c7, -0.04, 0.57, -0.05));

  for (const ky of [0.42, 0.72]) {
    g.add(box(0.72, 0.035, 0.66, beam, -0.04, ky, -0.05));
  }
  for (const dx of [-0.37, -0.04, 0.29]) {
    for (const dz of [-0.35, 0.25]) {
      g.add(box(0.035, 0.6, 0.035, beam, dx, 0.42, dz));
    }
  }
  // Угловые раскосы фахверка на фасаде
  for (const [dx, rot] of [
    [-0.28, 0.45],
    [0.2, -0.45],
  ]) {
    const brace = box(0.025, 0.22, 0.02, beam, dx, 0.57, 0.275);
    brace.rotation.z = rot;
    g.add(brace);
  }

  // 3. Черепичная крыша, ступенчатый щипец спереди и слуховое окно
  g.add(pitchedRoof(0.78, 0.36, 0.7, roof, -0.04, 0.73, -0.05));
  g.add(box(0.04, 0.04, 0.72, beam, -0.04, 1.09, -0.05));

  g.add(box(0.46, 0.14, 0.04, 0xfef3c7, -0.04, 0.8, 0.29));
  g.add(box(0.28, 0.14, 0.04, 0xfef3c7, -0.04, 0.94, 0.29));
  g.add(box(0.14, 0.11, 0.04, 0xfef3c7, -0.04, 1.06, 0.29));
  g.add(box(0.5, 0.025, 0.055, darkRoof, -0.04, 0.875, 0.29));
  g.add(box(0.32, 0.025, 0.055, darkRoof, -0.04, 1.015, 0.29));
  g.add(box(0.18, 0.025, 0.055, darkRoof, -0.04, 1.12, 0.29));

  // Кирпичная труба с колпаком
  g.add(box(0.11, 0.38, 0.11, 0x7f1d1d, 0.2, 0.95, -0.2));
  g.add(box(0.14, 0.03, 0.14, trim, 0.2, 1.15, -0.2));

  // 4. Крыльцо с козырьком и дубовой дверью (выдвинута на z=0.252, без Z-fighting с цоколем z=0.26)
  g.add(box(0.22, 0.04, 0.11, trim, -0.19, 0.05, 0.3));
  g.add(box(0.14, 0.23, 0.03, oak, -0.19, 0.245, 0.252));
  const porchRoof = box(0.22, 0.025, 0.14, darkRoof, -0.19, 0.38, 0.3);
  porchRoof.rotation.x = 0.22;
  g.add(porchRoof);

  // 5. Эркер и застеклённые окна со свинцовым переплётом
  g.add(box(0.22, 0.23, 0.13, 0xf8fafc, 0.11, 0.56, 0.32));
  g.add(pitchedRoof(0.26, 0.12, 0.17, darkRoof, 0.11, 0.68, 0.32));

  const windows = [
    [0.11, 0.56, 0.39],
    [-0.2, 0.56, 0.275],
    [0.11, 0.28, 0.245],
  ];
  for (const [wx, wy, wz] of windows) {
    g.add(box(0.11, 0.12, 0.022, 0xfef08a, wx, wy, wz, 0xf59e0b));
    g.add(box(0.115, 0.014, 0.028, beam, wx, wy, wz));
    g.add(box(0.014, 0.125, 0.028, beam, wx, wy, wz));
  }

  // 6. Палисадник: низкая ограда, кадка с кустом и уличный фонарь
  g.add(box(0.32, 0.06, 0.03, trim, 0.24, 0.06, 0.4));
  g.add(cyl(0.055, 0.045, 0.08, 8, oak, 0.31, 0.07, 0.3));
  g.add(cyl(0.065, 0.045, 0.09, 7, 0x4d7c0f, 0.31, 0.15, 0.3));

  g.add(box(0.025, 0.34, 0.025, beam, -0.36, 0.2, 0.37));
  g.add(box(0.048, 0.055, 0.048, 0xfef08a, -0.36, 0.39, 0.37, 0xf59e0b));

  g.userData.chimneys = [{ x: 0.2, y: 1.18, z: -0.2, color: "light" }];
  return 1.24;
}
