import * as THREE from "three";
import { box, cyl, pitchedRoof } from "../meshPrimitives.js";

function buildMedievalClayPit() {
  const m = new THREE.Group();
  const darkWood = 0x451a03;
  const plankWood = 0x92400e;
  const richClay = 0xb45309;
  const wetClay = 0x78350f;
  const lightOchre = 0xd97706;

  // 1. Глинисто-песчаная площадка карьера
  m.add(box(0.88, 0.03, 0.88, 0xa16207, 0, 0.015, 0));

  // 2. Террасный глиняный обрыв (задний план и левый борт)
  m.add(box(0.84, 0.34, 0.42, richClay, 0, 0.18, -0.21));
  m.add(box(0.56, 0.26, 0.3, lightOchre, -0.12, 0.44, -0.25));
  m.add(box(0.32, 0.2, 0.24, richClay, -0.22, 0.64, -0.27));

  // Открытый влажный срез глиняного пласта
  m.add(box(0.44, 0.24, 0.06, lightOchre, -0.1, 0.16, 0.01));
  m.add(box(0.28, 0.16, 0.06, 0xf59e0b, -0.14, 0.34, -0.07));

  // Деревянные подпорки и дощатая крепь борта выработки
  for (const dx of [-0.32, -0.1, 0.12]) {
    m.add(box(0.03, 0.27, 0.035, darkWood, dx, 0.165, 0.048));
  }
  m.add(box(0.48, 0.03, 0.03, plankWood, -0.1, 0.22, 0.056));

  // 3. Влажный забой с лужицей грунтовой воды и деревянными сходнями
  m.add(box(0.36, 0.02, 0.32, wetClay, -0.22, 0.032, 0.22));
  m.add(box(0.18, 0.015, 0.14, 0x0ea5e9, -0.26, 0.04, 0.24));

  const ramp = box(0.14, 0.02, 0.34, plankWood, -0.06, 0.055, 0.23);
  ramp.rotation.x = 0.12;
  m.add(ramp);

  g.add(box(0.045, 0.07, 0.015, 0x94a3b8, -0.15, 0.07, 0.12));
  const shovelHandle = box(0.018, 0.22, 0.018, plankWood, -0.15, 0.18, 0.14);
  shovelHandle.rotation.x = 0.25;
  m.add(shovelHandle);

  // 4. Деревянная одноколёсная тачка с горкой рыжей глины
  m.add(box(0.14, 0.08, 0.16, plankWood, 0.05, 0.09, 0.32));
  m.add(box(0.11, 0.045, 0.13, lightOchre, 0.05, 0.14, 0.32));
  const wheel = cyl(0.038, 0.038, 0.02, 10, darkWood, 0.05, 0.055, 0.22);
  wheel.rotation.z = Math.PI / 2;
  m.add(wheel);
  m.add(box(0.018, 0.018, 0.22, darkWood, 0.01, 0.08, 0.36));
  m.add(box(0.018, 0.018, 0.22, darkWood, 0.09, 0.08, 0.36));

  // 5. Навес для просушки и хранения глины
  for (const dx of [0.16, 0.4]) {
    for (const dz of [0.06, 0.36]) {
      m.add(box(0.03, 0.3, 0.03, darkWood, dx, 0.17, dz));
    }
  }
  m.add(pitchedRoof(0.32, 0.12, 0.36, plankWood, 0.28, 0.32, 0.21));

  m.add(box(0.2, 0.025, 0.26, darkWood, 0.28, 0.11, 0.21));
  for (const dz of [0.13, 0.21, 0.29]) {
    m.add(box(0.14, 0.045, 0.055, richClay, 0.28, 0.14, dz));
  }

  m.add(box(0.18, 0.08, 0.14, lightOchre, 0.26, 0.055, -0.02));
  m.add(box(0.12, 0.06, 0.1, 0xf59e0b, 0.26, 0.11, -0.02));

  return m;
}

function buildModernClayPit() {
  const m = new THREE.Group();
  const richClay = 0xb45309;
  const lightOchre = 0xd97706;
  const concrete = 0x78716c;
  const steel = 0x334155;
  const iron = 0x1e293b;
  const wallWhite = 0xf8fafc;
  const accentOrange = 0xea580c;

  // 1. Бетонно-глинистая площадка механизированного карьера
  m.add(box(0.88, 0.03, 0.88, concrete, 0, 0.015, 0));

  // 2. Террасный глиняный борт с металлической шпунтовой крепью
  m.add(box(0.84, 0.34, 0.42, richClay, 0, 0.18, -0.21));
  m.add(box(0.56, 0.26, 0.3, lightOchre, -0.12, 0.44, -0.25));
  m.add(box(0.32, 0.2, 0.24, richClay, -0.22, 0.64, -0.27));
  m.add(box(0.44, 0.24, 0.06, lightOchre, -0.1, 0.16, 0.01));

  for (const dx of [-0.32, -0.1, 0.12]) {
    m.add(box(0.03, 0.28, 0.035, steel, dx, 0.165, 0.048));
  }
  m.add(box(0.48, 0.035, 0.03, iron, -0.1, 0.22, 0.056));

  // 3. Электрический экскаватор-погрузчик в забое (слева спереди)
  m.add(box(0.2, 0.04, 0.16, iron, -0.24, 0.045, 0.24));
  m.add(box(0.18, 0.11, 0.14, accentOrange, -0.24, 0.11, 0.24));
  m.add(box(0.09, 0.09, 0.09, 0xbae6fd, -0.2, 0.18, 0.27, 0x38bdf8));
  const boom = box(0.032, 0.24, 0.032, accentOrange, -0.15, 0.21, 0.13);
  boom.rotation.x = -0.55;
  m.add(boom);

  // 4. Ленточный электроконвейер и приёмный бункер глины (по центру-справа)
  const conveyor = box(0.08, 0.045, 0.36, steel, 0.06, 0.16, 0.16);
  conveyor.rotation.x = 0.34;
  m.add(conveyor);

  m.add(box(0.24, 0.18, 0.2, steel, 0.06, 0.11, 0.31));
  m.add(box(0.2, 0.05, 0.16, lightOchre, 0.06, 0.21, 0.31));

  // 5. Бетонная диспетчерская и трансформатор (справа)
  m.add(box(0.2, 0.22, 0.22, wallWhite, 0.32, 0.13, 0.18));
  m.add(box(0.22, 0.03, 0.24, accentOrange, 0.32, 0.24, 0.18));
  m.add(box(0.024, 0.46, 0.024, iron, 0.36, 0.25, 0.35));

  return m;
}

export function buildClayPit(g) {
  const medieval = buildMedievalClayPit();
  const modern = buildModernClayPit();
  modern.visible = false;

  g.add(medieval, modern);
  g.userData.eraModels = {
    medieval,
    industrial: medieval,
    modern,
  };

  return 0.8;
}
