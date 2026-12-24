import * as THREE from "three";
import { box, cyl, cone, pitchedRoof } from "../meshPrimitives.js";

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

function addRenaissanceWindow(
  parent,
  x,
  y,
  z,
  w,
  h,
  frameCol,
  sillCol,
  pedimentCol,
) {
  parent.add(box(w + 0.024, h + 0.024, 0.022, frameCol, x, y, z));
  parent.add(box(w, h, 0.026, 0xfef08a, x, y, z + 0.003, 0xf59e0b));
  parent.add(
    box(w + 0.038, 0.014, 0.032, sillCol, x, y - h * 0.5 - 0.012, z + 0.004),
  );
  parent.add(
    box(
      w + 0.042,
      0.016,
      0.034,
      pedimentCol,
      x,
      y + h * 0.5 + 0.014,
      z + 0.005,
    ),
  );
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
  const iron = 0x1e293b;
  const brass = 0xd97706;

  // 1. Булыжный городской тротуар с каменным поребриком (верх y = 0.04)
  g.add(box(0.88, 0.03, 0.88, stone, 0, 0.015, 0));
  g.add(box(0.82, 0.01, 0.82, travertine, 0, 0.035, 0));

  const hx = -0.04 * dir;
  const hz = -0.06;

  // 2. Первый этаж ренессансного особняка: рустованный камень с угловым рустом (y = 0.04..0.37)
  g.add(box(0.68, 0.06, 0.6, darkStone, hx, 0.07, hz));
  // Стены 1-го этажа: x = hx ± 0.32, z = hz ± 0.28, y = 0.10..0.37
  g.add(box(0.64, 0.27, 0.56, stone, hx, 0.235, hz));

  // Угловой каменный руст (quoins) с гарантированным выступом 0.005 за стены (без z-fighting)
  for (let row = 0; row < 4; row++) {
    const ry = 0.132 + row * 0.062;
    const isLongX = row % 2 === 0;
    const qw = isLongX ? 0.096 : 0.062;
    const qd = isLongX ? 0.062 : 0.096;
    const ox = 0.325 - qw / 2;
    const oz = 0.285 - qd / 2;
    for (const sx of [-1, 1]) {
      for (const sz of [-1, 1]) {
        g.add(box(qw, 0.05, qd, travertine, hx + sx * ox, ry, hz + sz * oz));
      }
    }
  }

  // Межэтажный карниз marcapiano (y = 0.37..0.40, шире стен со всех сторон)
  g.add(box(0.69, 0.03, 0.61, travertine, hx, 0.385, hz));

  // Второй этаж: тёплая штукатурка с пилястрами (y = 0.40..0.71, x = hx ± 0.33, z = hz ± 0.29)
  g.add(box(0.66, 0.31, 0.58, pal.stucco, hx, 0.555, hz));
  // Карниз крыши (y = 0.71..0.742)
  g.add(box(0.7, 0.032, 0.62, travertine, hx, 0.726, hz));

  // Угловые и межоконные пилястры второго яруса (выступают за плоскость штукатурки)
  for (const px of [hx - 0.318, hx - 0.05 * dir, hx + 0.318]) {
    for (const pz of [hz - 0.278, hz + 0.278]) {
      g.add(box(0.034, 0.31, 0.034, travertine, px, 0.555, pz));
    }
  }

  // 3. Терракотовая кровля coppi с глубоким выносом на консолях и ренессансным щипцом
  g.add(pitchedRoof(0.76, 0.3, 0.66, pal.roof, hx, 0.742, hz));
  g.add(box(0.036, 0.036, 0.68, darkWood, hx, 1.042, hz));

  // Резные деревянные консоли под свесом крыши
  for (const cx of [hx - 0.26, hx - 0.13, hx, hx + 0.13, hx + 0.26]) {
    g.add(box(0.022, 0.03, 0.06, darkWood, cx, 0.712, hz + 0.3));
  }

  // Ступенчатый ренессансный фронтон (y начинается строго с 0.742 поверх карниза, без пересечения!)
  const gableZ = hz + 0.305;
  g.add(box(0.38, 0.11, 0.036, pal.upperStucco, hx, 0.797, gableZ));
  g.add(box(0.24, 0.11, 0.036, pal.upperStucco, hx, 0.907, gableZ));
  g.add(box(0.12, 0.09, 0.036, pal.upperStucco, hx, 1.007, gableZ));

  g.add(box(0.41, 0.02, 0.044, travertine, hx, 0.857, gableZ));
  g.add(box(0.27, 0.02, 0.044, travertine, hx, 0.967, gableZ));
  g.add(box(0.15, 0.02, 0.044, travertine, hx, 1.057, gableZ));
  g.add(cone(0.026, 0.06, 8, brass, hx, 1.097, gableZ));

  // Декоративные пинакли-обелиски по бокам щипца
  for (const px of [hx - 0.155, hx + 0.155]) {
    g.add(cone(0.02, 0.055, 6, travertine, px, 0.895, gableZ));
  }

  // Слуховое чердачное окно в фронтоне
  g.add(box(0.088, 0.095, 0.026, travertine, hx, 0.882, gableZ + 0.008));
  g.add(box(0.064, 0.072, 0.03, 0xfef08a, hx, 0.882, gableZ + 0.011, 0xf59e0b));

  // 4. Тосканская дымовая труба с расширенным оголовком-искрогасителем
  const chimX = hx + 0.22 * dir;
  const chimZ = -0.22;
  g.add(box(0.11, 0.34, 0.11, 0x991b1b, chimX, 0.92, chimZ));
  g.add(box(0.145, 0.024, 0.145, travertine, chimX, 1.09, chimZ));
  g.add(box(0.13, 0.045, 0.13, 0x7f1d1d, chimX, 1.12, chimZ));
  g.add(box(0.155, 0.024, 0.155, travertine, chimX, 1.15, chimZ));

  // 5. Парадный портал входа с каменным обрамлением, замковым камнем и ступенями
  const doorX = hx - 0.15 * dir;
  const frontZ = hz + 0.28;
  g.add(box(0.22, 0.036, 0.1, travertine, doorX, 0.058, frontZ + 0.05));
  g.add(box(0.175, 0.25, 0.032, travertine, doorX, 0.205, frontZ + 0.008));
  g.add(box(0.13, 0.225, 0.036, oakWood, doorX, 0.192, frontZ + 0.012));
  for (const hy of [0.14, 0.24]) {
    g.add(box(0.11, 0.014, 0.04, iron, doorX, hy, frontZ + 0.014));
  }
  g.add(box(0.21, 0.024, 0.08, travertine, doorX, 0.342, frontZ + 0.028));
  g.add(box(0.034, 0.036, 0.04, marbleWhite, doorX, 0.322, frontZ + 0.014));

  // 6. Ренессансный эркер на каменных консолях (на 2-м этаже со стороны, противоположной двери)
  const bayX = hx + 0.15 * dir;
  g.add(box(0.24, 0.23, 0.12, marbleWhite, bayX, 0.555, hz + 0.33));
  for (const cx of [bayX - 0.085, bayX + 0.085]) {
    g.add(box(0.032, 0.055, 0.09, travertine, cx, 0.415, hz + 0.315));
  }
  g.add(pitchedRoof(0.28, 0.11, 0.16, pal.darkRoof, bayX, 0.67, hz + 0.33));

  // Окна без перекрестий с сандриками
  addRenaissanceWindow(
    g,
    bayX,
    0.555,
    hz + 0.39,
    0.09,
    0.11,
    travertine,
    darkStone,
    marbleWhite,
  );
  addRenaissanceWindow(
    g,
    doorX,
    0.555,
    hz + 0.292,
    0.09,
    0.11,
    travertine,
    darkStone,
    marbleWhite,
  );
  addRenaissanceWindow(
    g,
    bayX,
    0.24,
    frontZ + 0.004,
    0.09,
    0.105,
    travertine,
    darkStone,
    marbleWhite,
  );

  // Боковые окна на глухом торце здания
  const sideX = hx - 0.332 * dir;
  g.add(box(0.022, 0.105, 0.095, travertine, sideX, 0.555, hz));
  g.add(
    box(
      0.026,
      0.082,
      0.072,
      0xfef08a,
      sideX - 0.002 * dir,
      0.555,
      hz,
      0xf59e0b,
    ),
  );

  // 7. Городской палисадник с каменной балюстрадой, кипарисом в вазоне и кованым фонарём
  const gardenX = 0.24 * dir;
  g.add(box(0.3, 0.048, 0.032, travertine, gardenX, 0.064, 0.38));
  g.add(cyl(0.052, 0.042, 0.075, 10, travertine, 0.3 * dir, 0.078, 0.29));
  g.add(cone(0.044, 0.14, 10, 0x15803d, 0.3 * dir, 0.18, 0.29));
  g.add(cone(0.032, 0.1, 10, 0x16a34a, 0.3 * dir, 0.25, 0.29));

  // Уличный кованый фонарь на столбе со стороны входа
  const lampX = -0.35 * dir;
  g.add(box(0.026, 0.34, 0.026, iron, lampX, 0.21, 0.36));
  g.add(box(0.075, 0.018, 0.018, iron, lampX + 0.03 * dir, 0.37, 0.36));
  g.add(
    box(
      0.046,
      0.056,
      0.046,
      0xfef08a,
      lampX + 0.06 * dir,
      0.335,
      0.36,
      0xf59e0b,
    ),
  );

  g.userData.chimneys = [{ x: chimX, y: 1.18, z: chimZ, color: "light" }];
  return 1.24;
}
