import * as THREE from "three";
import { box, cyl, pitchedRoof } from "../meshPrimitives.js";

export function buildSawPit(g) {
  const darkWood = 0x451a03;
  const oakWood = 0x78350f;
  const logBark = 0x92400e;
  const warmTimber = 0xb45309;
  const freshPlank = 0xfef3c7;
  const cutCream = 0xfde68a;
  const sawdust = 0xd97706;
  const stone = 0x64748b;
  const iron = 0x334155;

  // 1. Земляная площадка двора с россыпью свежих опилок под ямой
  g.add(box(0.88, 0.028, 0.88, 0x78716c, 0, 0.014, 0));
  g.add(box(0.58, 0.012, 0.48, sawdust, -0.06, 0.03, -0.05));

  // 2. Бревенчатый оклад пильной ямы (в 2 венца) с мостками по краям
  const pitX = -0.06;
  const pitZ = -0.06;

  // Тёмное дно ямы
  g.add(box(0.46, 0.012, 0.34, 0x18181b, pitX, 0.032, pitZ));

  // Два венца брёвен сруба вокруг ямы
  for (let row = 0; row < 2; row++) {
    const ry = 0.044 + row * 0.026;
    const col = row === 0 ? darkWood : oakWood;

    for (const dz of [-0.18, 0.18]) {
      const sideLog = cyl(0.016, 0.016, 0.54, 8, col, pitX, ry, pitZ + dz);
      sideLog.rotation.z = Math.PI / 2;
      g.add(sideLog);
    }
    for (const dx of [-0.25, 0.25]) {
      const endLog = cyl(0.016, 0.016, 0.4, 8, col, pitX + dx, ry, pitZ);
      endLog.rotation.x = Math.PI / 2;
      g.add(endLog);
    }
  }

  // Деревянные мостки верхнего пильщика вдоль краёв ямы
  for (const dz of [-0.15, 0.15]) {
    g.add(box(0.5, 0.016, 0.065, warmTimber, pitX, 0.086, pitZ + dz));
  }

  // Приставная лестница нижнего пильщика внутрь ямы
  const ladder = box(
    0.095,
    0.018,
    0.2,
    oakWood,
    pitX + 0.14,
    0.06,
    pitZ + 0.03,
  );
  ladder.rotation.x = 0.48;
  g.add(ladder);

  // 3. Массивные козлы и распиливаемое сосновое бревно с клином и пилой
  for (const dx of [-0.23, 0.11]) {
    g.add(box(0.042, 0.24, 0.042, oakWood, dx, 0.145, pitZ - 0.16));
    g.add(box(0.042, 0.24, 0.042, oakWood, dx, 0.145, pitZ + 0.16));
    g.add(box(0.048, 0.042, 0.38, darkWood, dx, 0.255, pitZ));
    // Железные скобы, фиксирующие бревно на перекладинах
    g.add(box(0.056, 0.024, 0.15, iron, dx, 0.282, pitZ));
  }

  // Длинное бревно на козлах
  const log = cyl(0.064, 0.064, 0.58, 12, logBark, pitX, 0.325, pitZ);
  log.rotation.z = Math.PI / 2;
  g.add(log);

  // Светлые спилы на торцах и глубокий продольный распил
  const logCore = cyl(0.054, 0.054, 0.592, 12, cutCream, pitX, 0.325, pitZ);
  logCore.rotation.z = Math.PI / 2;
  g.add(logCore);

  // Продольный распил с деревянным распорным клином
  g.add(box(0.32, 0.134, 0.014, freshPlank, pitX - 0.11, 0.325, pitZ));
  g.add(box(0.035, 0.055, 0.022, darkWood, pitX - 0.18, 0.4, pitZ));

  // Двуручная продольная пила в распиле с рукоятками
  const sawBlade = box(0.052, 0.35, 0.008, 0xcbd5e1, pitX + 0.05, 0.315, pitZ);
  sawBlade.rotation.z = -0.14;
  g.add(sawBlade);
  g.add(box(0.14, 0.024, 0.024, darkWood, pitX + 0.03, 0.48, pitZ));
  g.add(box(0.14, 0.024, 0.024, darkWood, pitX + 0.07, 0.15, pitZ));

  // 4. Высокий каркасный навес с раскосами и ветровыми досками (причелинами)
  for (const dx of [-0.36, 0.24]) {
    for (const dz of [-0.31, 0.19]) {
      g.add(box(0.044, 0.54, 0.044, darkWood, dx, 0.29, dz));
    }
    // Продольные обвязочные балки
    g.add(box(0.036, 0.036, 0.54, darkWood, dx, 0.54, pitZ));
  }

  // Диагональные подкосы на передних столбах
  for (const [bx, rot] of [
    [-0.31, -0.68],
    [0.19, 0.68],
  ]) {
    const brace = box(0.024, 0.15, 0.024, darkWood, bx, 0.49, 0.19);
    brace.rotation.z = rot;
    g.add(brace);
  }

  g.add(pitchedRoof(0.72, 0.25, 0.6, warmTimber, pitX, 0.555, pitZ));
  g.add(box(0.038, 0.038, 0.62, darkWood, pitX, 0.805, pitZ));

  // Причелины на переднем фронтоне навеса
  for (const [sx, rot] of [
    [-0.24, 0.61],
    [0.12, -0.61],
  ]) {
    const barge = box(0.43, 0.024, 0.028, darkWood, sx, 0.685, 0.238);
    barge.rotation.z = rot;
    g.add(barge);
  }

  // Подвешенная запасная пила на переднем левом столбе
  g.add(box(0.012, 0.16, 0.042, 0x94a3b8, -0.36, 0.34, 0.22));
  g.add(box(0.024, 0.028, 0.028, oakWood, -0.36, 0.43, 0.22));

  // 5. Штабель готовых струганых досок на прокладках (слева спереди)
  g.add(box(0.42, 0.024, 0.18, darkWood, -0.14, 0.04, 0.32));
  for (let row = 0; row < 3; row++) {
    const py = 0.065 + row * 0.038;
    g.add(box(0.4, 0.024, 0.16, freshPlank, -0.14, py, 0.32));
    if (row < 2) {
      g.add(box(0.024, 0.014, 0.17, darkWood, -0.27, py + 0.019, 0.32));
      g.add(box(0.024, 0.014, 0.17, darkWood, -0.01, py + 0.019, 0.32));
    }
  }

  // 6. Запас круглых брёвен на подкладках (справа) и горка опилок с лопатой
  g.add(box(0.22, 0.022, 0.46, darkWood, 0.34, 0.038, -0.05));
  for (const [lx, ly] of [
    [0.29, 0.092],
    [0.39, 0.092],
    [0.34, 0.165],
  ]) {
    const spareLog = cyl(0.046, 0.046, 0.46, 10, logBark, lx, ly, -0.05);
    spareLog.rotation.x = Math.PI / 2;
    g.add(spareLog);

    const endF = cyl(0.037, 0.037, 0.008, 10, cutCream, lx, ly, 0.182);
    endF.rotation.x = Math.PI / 2;
    g.add(endF);
  }

  // Куча свежих опилок и деревянная лопата (справа спереди)
  g.add(box(0.2, 0.055, 0.16, 0xfacc15, 0.28, 0.05, 0.33));
  g.add(box(0.13, 0.04, 0.1, cutCream, 0.28, 0.088, 0.33));
  g.add(box(0.045, 0.065, 0.014, stone, 0.16, 0.065, 0.33));
  const shovel = box(0.016, 0.22, 0.016, oakWood, 0.16, 0.17, 0.35);
  shovel.rotation.x = 0.24;
  g.add(shovel);

  return 0.88;
}
