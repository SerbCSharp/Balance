import * as THREE from "three";
import {
  box,
  cyl,
  cone,
  romanArch,
  pedimentWindow,
  balustrade,
  tiledRoof,
  pitchedRoof,
} from "../meshPrimitives.js";

const BURGHER_PALETTES = [
  {
    stucco: 0xfef3c7,
    upperStucco: 0xfde68a,
    roof: 0xb91c1c,
    darkRoof: 0x991b1b,
    flipX: false,
  },
  {
    stucco: 0xf8fafc,
    upperStucco: 0xfef3c7,
    roof: 0x9a3412,
    darkRoof: 0x7c2d12,
    flipX: true,
  },
  {
    stucco: 0xfde68a,
    upperStucco: 0xf8fafc,
    roof: 0x0f766e,
    darkRoof: 0x115e59,
    flipX: false,
  },
];

function addBurgherQuoins(parent, cornerX, cornerZ, dirX, dirZ, startY, rows, stepY, color) {
  for (let row = 0; row < rows; row++) {
    const ry = startY + row * stepY;
    const isLongX = row % 2 === 0;
    const qw = isLongX ? 0.072 : 0.048;
    const qd = isLongX ? 0.048 : 0.072;
    const cx = cornerX - dirX * (qw / 2 - 0.004);
    const cz = cornerZ - dirZ * (qd / 2 - 0.004);
    parent.add(box(qw, stepY * 0.72, qd, color, cx, ry, cz));
  }
}

export function buildBurgherHouse(g, seed = 0) {
  const pal = BURGHER_PALETTES[seed % BURGHER_PALETTES.length];
  const dir = pal.flipX ? -1 : 1;

  const darkWood = 0x451a03;
  const oakWood = 0x78350f;
  const stone = 0x64748b;
  const darkStone = 0x475569;
  const travertine = 0xcbd5e1;
  const marbleWhite = 0xf8fafc;
  const terracotta = 0xc2410c;
  const iron = 0x1e293b;
  const brass = 0xd97706;

  // 1. Булыжный городской тротуар с каменным поребриком
  g.add(box(0.88, 0.03, 0.88, stone, 0, 0.015, 0));
  g.add(box(0.82, 0.01, 0.82, travertine, 0, 0.035, 0));

  const hx = -0.04 * dir;
  const hz = -0.06;

  // 2. Первый этаж: рустованный камень с перевязанным угловым рустом (y = 0.04..0.37)
  g.add(box(0.68, 0.06, 0.6, darkStone, hx, 0.07, hz));
  g.add(box(0.64, 0.27, 0.56, stone, hx, 0.235, hz));

  addBurgherQuoins(g, hx - 0.32, hz - 0.28, -1, -1, 0.132, 4, 0.062, travertine);
  addBurgherQuoins(g, hx + 0.32, hz - 0.28, 1, -1, 0.132, 4, 0.062, travertine);
  addBurgherQuoins(g, hx - 0.32, hz + 0.28, -1, 1, 0.132, 4, 0.062, travertine);
  addBurgherQuoins(g, hx + 0.32, hz + 0.28, 1, 1, 0.132, 4, 0.062, travertine);

  // Межэтажный карниз marcapiano (y = 0.37..0.40)
  g.add(box(0.69, 0.03, 0.61, travertine, hx, 0.385, hz));

  // Второй этаж: тёплая штукатурка с пилястрами (y = 0.40..0.71)
  g.add(box(0.66, 0.31, 0.58, pal.stucco, hx, 0.555, hz));
  g.add(box(0.7, 0.032, 0.62, travertine, hx, 0.726, hz));

  for (const px of [hx - 0.318, hx - 0.04 * dir, hx + 0.318]) {
    for (const pz of [hz - 0.278, hz + 0.278]) {
      g.add(box(0.032, 0.31, 0.032, travertine, px, 0.555, pz));
    }
  }

  // 3. Рельефная черепичная кровля coppi, деревянные консоли и двусторонний ступенчатый щипец
  g.add(tiledRoof(0.76, 0.3, 0.66, pal.roof, pal.darkRoof, hx, 0.742, hz));

  for (const cx of [hx - 0.26, hx - 0.13, hx, hx + 0.13, hx + 0.26]) {
    g.add(box(0.022, 0.03, 0.06, darkWood, cx, 0.712, hz + 0.3));
    g.add(box(0.022, 0.03, 0.06, darkWood, cx, 0.712, hz - 0.3));
  }

  // Ступенчатый ренессансный щипец спереди и сзади крыши (без Z-fighting и наложений снизу)
  for (const sideZ of [1, -1]) {
    const gableZ = hz + sideZ * 0.326;
    g.add(box(0.38, 0.114, 0.036, pal.upperStucco, hx, 0.794, gableZ));
    g.add(box(0.25, 0.11, 0.036, pal.upperStucco, hx, 0.906, gableZ));
    g.add(box(0.13, 0.09, 0.036, pal.upperStucco, hx, 1.006, gableZ));

    g.add(box(0.41, 0.02, 0.044, travertine, hx, 0.856, gableZ));
    g.add(box(0.28, 0.02, 0.044, travertine, hx, 0.966, gableZ));
    g.add(box(0.16, 0.02, 0.044, travertine, hx, 1.056, gableZ));
    g.add(cone(0.026, 0.06, 8, brass, hx, 1.096, gableZ));

    // Каменные обелиски-пинакли на внешней полке ступени (не касаются ската крыши)
    for (const px of [hx - 0.148, hx + 0.148]) {
      g.add(cone(0.016, 0.042, 6, travertine, px, 0.888, gableZ + sideZ * 0.01));
    }

    // Аутентичное прямоугольное чердачное окно бюргеров с наличником и кран-балкой
    const winZ = gableZ + sideZ * 0.015;
    g.add(box(0.088, 0.096, 0.018, travertine, hx, 0.885, winZ));
    g.add(box(0.064, 0.072, 0.022, 0xfef08a, hx, 0.885, winZ + sideZ * 0.002, 0xf59e0b));
    g.add(box(0.098, 0.012, 0.026, marbleWhite, hx, 0.832, winZ + sideZ * 0.003));
    if (sideZ === 1) {
      g.add(box(0.022, 0.022, 0.08, darkWood, hx, 0.995, gableZ + 0.036));
    }
  }

  // 4. Тосканская дымовая труба с искрогасителем и устьем дымохода
  const chimX = hx + 0.22 * dir;
  const chimZ = -0.22;
  g.add(box(0.11, 0.34, 0.11, 0x991b1b, chimX, 0.92, chimZ));
  g.add(box(0.145, 0.024, 0.145, travertine, chimX, 1.09, chimZ));
  g.add(box(0.13, 0.045, 0.13, 0x7f1d1d, chimX, 1.12, chimZ));
  g.add(box(0.155, 0.024, 0.155, travertine, chimX, 1.15, chimZ));
  g.add(box(0.088, 0.01, 0.088, 0x0f172a, chimX, 1.163, chimZ));

  // 5. Арочный парадный портал входа с каменными пилонами и замковым камнем
  const doorX = hx - 0.155 * dir;
  const frontZ = hz + 0.28;
  g.add(box(0.21, 0.036, 0.1, travertine, doorX, 0.058, frontZ + 0.05));
  for (const px of [doorX - 0.064, doorX + 0.064]) {
    g.add(box(0.028, 0.17, 0.034, travertine, px, 0.16, frontZ + 0.012));
  }
  g.add(romanArch(0.05, 0.028, 0.034, travertine, doorX, 0.245, frontZ + 0.012, marbleWhite));
  g.add(box(0.1, 0.17, 0.026, oakWood, doorX, 0.16, frontZ + 0.01));
  for (const hy of [0.125, 0.205]) {
    g.add(box(0.086, 0.012, 0.03, iron, doorX, hy, frontZ + 0.013));
  }

  // 6. Ренессансный эркер на консолях с собственной черепичной крышей строго поверх карниза
  const bayX = hx + 0.16 * dir;
  g.add(box(0.23, 0.22, 0.11, marbleWhite, bayX, 0.535, hz + 0.33));
  for (const cx of [bayX - 0.08, bayX + 0.08]) {
    g.add(box(0.03, 0.05, 0.085, travertine, cx, 0.405, hz + 0.315));
  }
  g.add(box(0.245, 0.018, 0.118, travertine, bayX, 0.65, hz + 0.33));
  g.add(pitchedRoof(0.21, 0.042, 0.084, marbleWhite, bayX, 0.659, hz + 0.342));
  g.add(tiledRoof(0.26, 0.06, 0.104, pal.darkRoof, darkWood, bayX, 0.659, hz + 0.344));

  // Окна второго и первого этажей с треугольными сандриками
  g.add(pedimentWindow(0.072, 0.082, bayX, 0.53, hz + 0.394));
  g.add(pedimentWindow(0.074, 0.084, doorX, 0.54, hz + 0.298));
  g.add(pedimentWindow(0.074, 0.086, bayX, 0.235, frontZ + 0.008));

  // Боковое окно на свободном торце здания
  const sideX = hx - 0.332 * dir;
  g.add(box(0.022, 0.105, 0.095, travertine, sideX, 0.555, hz));
  g.add(box(0.026, 0.082, 0.072, 0xfef08a, sideX - 0.002 * dir, 0.555, hz, 0xf59e0b));

  // 7. Палисадник с мраморной балюстрадой, терракотовым вазоном и фонарём
  const gardenX = 0.24 * dir;
  g.add(balustrade(0.3, gardenX, 0.04, 0.38, 0, travertine, marbleWhite));
  g.add(cyl(0.052, 0.04, 0.072, 10, terracotta, 0.3 * dir, 0.076, 0.29));
  g.add(cone(0.044, 0.14, 10, 0x15803d, 0.3 * dir, 0.18, 0.29));
  g.add(cone(0.032, 0.1, 10, 0x16a34a, 0.3 * dir, 0.25, 0.29));

  const lampX = -0.35 * dir;
  g.add(box(0.026, 0.34, 0.026, iron, lampX, 0.21, 0.36));
  g.add(box(0.075, 0.018, 0.018, iron, lampX + 0.03 * dir, 0.37, 0.36));
  g.add(box(0.046, 0.056, 0.046, 0xfef08a, lampX + 0.06 * dir, 0.335, 0.36, 0xf59e0b));

  g.userData.chimneys = [{ x: chimX, y: 1.18, z: chimZ, color: "light" }];
  return 1.24;
}
