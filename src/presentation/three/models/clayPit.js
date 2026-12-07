import * as THREE from "three";
import { box, cyl, pitchedRoof } from "../meshPrimitives.js";

export function buildClayPit(g) {
  const darkWood = 0x451a03;
  const plankWood = 0x92400e;
  const richClay = 0xb45309;
  const wetClay = 0x78350f;
  const lightOchre = 0xd97706;

  // 1. Глинисто-песчаная площадка карьера
  g.add(box(0.88, 0.03, 0.88, 0xa16207, 0, 0.015, 0));

  // 2. Террасный глиняный обрыв (задний план и левый борт)
  g.add(box(0.84, 0.34, 0.42, richClay, 0, 0.18, -0.21));
  g.add(box(0.56, 0.26, 0.3, lightOchre, -0.12, 0.44, -0.25));
  g.add(box(0.32, 0.2, 0.24, richClay, -0.22, 0.64, -0.27));

  // Открытый влажный срез глиняного пласта
  g.add(box(0.44, 0.24, 0.06, lightOchre, -0.1, 0.16, 0.01));
  g.add(box(0.28, 0.16, 0.06, 0xf59e0b, -0.14, 0.34, -0.07));

  // Деревянные подпорки и дощатая крепь борта выработки
  for (const dx of [-0.32, -0.1, 0.12]) {
    g.add(box(0.03, 0.26, 0.035, darkWood, dx, 0.15, 0.04));
  }
  g.add(box(0.48, 0.03, 0.03, plankWood, -0.1, 0.22, 0.045));

  // 3. Влажный забой с лужицей грунтовой воды и деревянными сходнями (слева спереди)
  g.add(box(0.36, 0.02, 0.32, wetClay, -0.22, 0.032, 0.22));
  // Небольшая лужица воды на дне ямы
  g.add(box(0.18, 0.015, 0.14, 0x0ea5e9, -0.26, 0.04, 0.24));

  // Деревянный настил-сходни для вывоза глины
  const ramp = box(0.14, 0.02, 0.34, plankWood, -0.06, 0.055, 0.23);
  ramp.rotation.x = 0.12;
  g.add(ramp);

  // Лопата, воткнутая в глину у края забоя
  g.add(box(0.045, 0.07, 0.015, 0x94a3b8, -0.15, 0.07, 0.12));
  const shovelHandle = box(0.018, 0.22, 0.018, plankWood, -0.15, 0.18, 0.14);
  shovelHandle.rotation.x = 0.25;
  g.add(shovelHandle);

  // 4. Деревянная одноколёсная тачка с горкой рыжей глины (по центру спереди)
  g.add(box(0.14, 0.08, 0.16, plankWood, 0.05, 0.09, 0.32));
  g.add(box(0.11, 0.045, 0.13, lightOchre, 0.05, 0.14, 0.32));
  // Колесо тачки и ручки
  const wheel = cyl(0.038, 0.038, 0.02, 10, darkWood, 0.05, 0.055, 0.22);
  wheel.rotation.z = Math.PI / 2;
  g.add(wheel);
  g.add(box(0.018, 0.018, 0.22, darkWood, 0.01, 0.08, 0.36));
  g.add(box(0.018, 0.018, 0.22, darkWood, 0.09, 0.08, 0.36));

  // 5. Навес для просушки и хранения глины (справа)
  for (const dx of [0.16, 0.4]) {
    for (const dz of [0.06, 0.36]) {
      g.add(box(0.03, 0.3, 0.03, darkWood, dx, 0.17, dz));
    }
  }
  g.add(pitchedRoof(0.32, 0.12, 0.36, plankWood, 0.28, 0.32, 0.21));

  // Стеллаж с подсушиваемыми глиняными комьями под навесом
  g.add(box(0.2, 0.025, 0.26, darkWood, 0.28, 0.11, 0.21));
  for (const dz of [0.13, 0.21, 0.29]) {
    g.add(box(0.14, 0.045, 0.055, richClay, 0.28, 0.14, dz));
  }

  // Куча добытой глины у входа в карьер
  g.add(box(0.18, 0.08, 0.14, lightOchre, 0.26, 0.055, -0.02));
  g.add(box(0.12, 0.06, 0.1, 0xf59e0b, 0.26, 0.11, -0.02));

  return 0.8;
}
