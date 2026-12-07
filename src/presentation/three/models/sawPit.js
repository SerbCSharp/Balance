import * as THREE from "three";
import { box, cyl, pitchedRoof } from "../meshPrimitives.js";

export function buildSawPit(g) {
  const darkWood = 0x451a03;
  const timberWood = 0x78350f;
  const logBark = 0x92400e;
  const freshPlank = 0xfef3c7;
  const sawdust = 0xeab308;

  // 1. Площадка, усыпанная свежими опилками
  g.add(box(0.88, 0.03, 0.88, sawdust, 0, 0.015, 0));

  // 2. Яма нижнего пильщика с бревенчатым окладом по периметру (слева-центр)
  g.add(box(0.46, 0.035, 0.34, 0x18181b, -0.06, 0.025, -0.06));
  // Деревянный венец обвязки ямы
  g.add(box(0.52, 0.05, 0.04, darkWood, -0.06, 0.045, -0.23));
  g.add(box(0.52, 0.05, 0.04, darkWood, -0.06, 0.045, 0.11));
  g.add(box(0.04, 0.05, 0.38, darkWood, -0.3, 0.045, -0.06));
  g.add(box(0.04, 0.05, 0.38, darkWood, 0.18, 0.045, -0.06));

  // Приставная лесенка, уходящая в яму
  const ladder = box(0.1, 0.02, 0.22, timberWood, 0.08, 0.05, 0.02);
  ladder.rotation.x = 0.45;
  g.add(ladder);

  // 3. Высокие плотницкие козлы над ямой и распиливаемое бревно
  for (const dx of [-0.24, 0.12]) {
    // Поперечные балки козел
    g.add(box(0.045, 0.24, 0.045, timberWood, dx, 0.14, -0.2));
    g.add(box(0.045, 0.24, 0.045, timberWood, dx, 0.14, 0.08));
    g.add(box(0.05, 0.045, 0.36, darkWood, dx, 0.25, -0.06));
  }

  // Длинное сосновое бревно на козлах с продольным пропилом
  const log = cyl(0.065, 0.065, 0.56, 10, logBark, -0.06, 0.32, -0.06);
  log.rotation.z = Math.PI / 2;
  g.add(log);

  // Светлый пропил вдоль бревна и светлые спилы на торцах
  g.add(box(0.32, 0.135, 0.015, freshPlank, -0.18, 0.32, -0.06));
  const cutLeft = cyl(0.055, 0.055, 0.565, 10, freshPlank, -0.06, 0.32, -0.06);
  cutLeft.rotation.z = Math.PI / 2;
  g.add(cutLeft);

  // Двуручная продольная пила в распиле с верхней и нижней рукоятками
  const sawBlade = box(0.05, 0.34, 0.008, 0xcbd5e1, -0.02, 0.31, -0.06);
  sawBlade.rotation.z = -0.15;
  g.add(sawBlade);
  g.add(box(0.14, 0.025, 0.025, darkWood, -0.04, 0.47, -0.06));
  g.add(box(0.14, 0.025, 0.025, darkWood, 0.0, 0.15, -0.06));

  // 4. Высокий двускатный навес на 4 дубовых столбах над пильной ямой
  for (const dx of [-0.36, 0.24]) {
    for (const dz of [-0.3, 0.18]) {
      g.add(box(0.045, 0.54, 0.045, darkWood, dx, 0.28, dz));
    }
  }
  g.add(pitchedRoof(0.7, 0.24, 0.58, timberWood, -0.06, 0.55, -0.06));
  g.add(box(0.035, 0.035, 0.6, darkWood, -0.06, 0.79, -0.06));

  // 5. Штабель готовых струганых досок на прокладках (спереди)
  g.add(box(0.44, 0.025, 0.18, darkWood, -0.08, 0.04, 0.32));
  for (let row = 0; row < 3; row++) {
    const py = 0.065 + row * 0.038;
    g.add(box(0.42, 0.024, 0.16, freshPlank, -0.08, py, 0.32));
    if (row < 2) {
      // Деревянные прокладки между рядами досок для вентиляции
      g.add(box(0.025, 0.014, 0.17, darkWood, -0.22, py + 0.019, 0.32));
      g.add(box(0.025, 0.014, 0.17, darkWood, 0.06, py + 0.019, 0.32));
    }
  }

  // 6. Необработанное бревно в запасе справа и горка стружек
  const spareLog = cyl(0.055, 0.055, 0.48, 8, logBark, 0.34, 0.08, 0.06);
  spareLog.rotation.x = Math.PI / 2;
  g.add(spareLog);

  g.add(box(0.16, 0.05, 0.14, 0xfde047, 0.3, 0.04, 0.34));

  return 0.88;
}
