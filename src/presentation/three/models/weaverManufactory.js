import { box, cyl, pitchedRoof } from "../meshPrimitives.js";

export function buildWeaverManufactory(g) {
  const beam = 0x451a03;
  const oak = 0x78350f;
  const plank = 0xb45309;
  const stone = 0x64748b;
  const roof = 0xbe123c;
  const darkRoof = 0x9f1239;

  // 1. Мощёный двор мануфактуры
  g.add(box(0.88, 0.03, 0.88, 0xcbd5e1, 0, 0.015, 0));

  // 2. Каменный цоколь и фахверковый цех
  g.add(box(0.8, 0.09, 0.5, stone, 0, 0.07, -0.12));
  g.add(box(0.76, 0.36, 0.46, 0xfef3c7, 0, 0.295, -0.12));
  for (const ky of [0.28, 0.46]) {
    g.add(box(0.78, 0.03, 0.48, beam, 0, ky, -0.12));
  }
  for (const dx of [-0.37, -0.12, 0.12, 0.37]) {
    for (const dz of [-0.34, 0.1]) {
      g.add(box(0.03, 0.37, 0.03, beam, dx, 0.295, dz));
    }
  }

  g.add(pitchedRoof(0.84, 0.28, 0.54, roof, 0, 0.48, -0.12));
  g.add(box(0.035, 0.035, 0.56, beam, 0, 0.76, -0.12));

  // Центральный световой фонарь для закройщиков
  g.add(box(0.24, 0.12, 0.14, 0xf8fafc, 0, 0.59, 0.05));
  g.add(pitchedRoof(0.28, 0.08, 0.16, darkRoof, 0, 0.65, 0.05));
  g.add(box(0.18, 0.07, 0.02, 0xfef08a, 0, 0.585, 0.122, 0xf59e0b));

  // Дверь и окна с переплётом
  g.add(box(0.13, 0.22, 0.026, oak, -0.24, 0.21, 0.115));
  for (const dx of [0.0, 0.24]) {
    g.add(box(0.12, 0.12, 0.024, 0xfef08a, dx, 0.35, 0.115, 0xf59e0b));
    g.add(box(0.125, 0.014, 0.028, beam, dx, 0.35, 0.115));
    g.add(box(0.014, 0.125, 0.028, beam, dx, 0.35, 0.115));
  }

  // Цеховая вывеска с полотном на кронштейне
  g.add(box(0.12, 0.018, 0.018, 0x334155, -0.36, 0.4, 0.18));
  g.add(box(0.08, 0.09, 0.016, 0x2563eb, -0.36, 0.33, 0.21));

  // 3. Рулоны привозного/валяного сукна на поддоне (слева спереди)
  g.add(box(0.24, 0.025, 0.18, plank, -0.27, 0.042, 0.29));
  for (const [rx, ry, color] of [
    [-0.32, 0.085, 0x2563eb],
    [-0.22, 0.085, 0x1d4ed8],
    [-0.27, 0.142, 0x3b82f6],
  ]) {
    const roll = cyl(0.036, 0.036, 0.15, 10, color, rx, ry, 0.29);
    roll.rotation.x = Math.PI / 2;
    g.add(roll);
  }

  // 4. Ткацкий стан во дворе (по центру спереди)
  for (const dx of [-0.08, 0.12]) {
    for (const dz of [0.21, 0.37]) {
      g.add(box(0.022, 0.22, 0.022, beam, dx, 0.14, dz));
    }
  }
  g.add(box(0.22, 0.02, 0.18, oak, 0.02, 0.24, 0.29));
  // Навой с полотном и натянутая основа
  const clothBeam = cyl(0.022, 0.022, 0.18, 8, plank, 0.02, 0.12, 0.36);
  clothBeam.rotation.z = Math.PI / 2;
  g.add(clothBeam);
  g.add(box(0.15, 0.012, 0.15, 0x60a5fa, 0.02, 0.13, 0.29));

  // 5. Вешало с готовой одеждой (справа спереди)
  for (const dx of [0.21, 0.39]) {
    g.add(box(0.022, 0.26, 0.022, beam, dx, 0.16, 0.29));
  }
  g.add(box(0.21, 0.02, 0.02, oak, 0.3, 0.28, 0.29));

  for (const [gx, color] of [
    [0.25, 0xec4899],
    [0.35, 0x10b981],
  ]) {
    // Плечики, кафтан и рукава
    g.add(box(0.075, 0.12, 0.024, color, gx, 0.19, 0.29));
    g.add(box(0.105, 0.038, 0.022, color, gx, 0.23, 0.29));
  }

  return 0.82;
}
