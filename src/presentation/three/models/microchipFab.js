import * as THREE from "three";
import { box, cyl } from "../meshPrimitives.js";

export function buildMicrochipFab(g) {
  const concrete = 0x94a3b8;
  const cleanWhite = 0xf8fafc;
  const cleanTrim = 0x0284c7;
  const bladeCyan = 0x38bdf8;
  const steel = 0x334155;
  const darkShaft = 0x0f172a;
  const glass = 0xbae6fd;
  const gold = 0xf59e0b;

  // 1. Бетонная площадка технопарка
  g.add(box(0.9, 0.03, 0.9, concrete, 0, 0.015, 0));

  // 2. Главный герметичный корпус «чистой комнаты» (слева-сзади)
  g.add(box(0.62, 0.42, 0.54, cleanWhite, -0.1, 0.23, -0.1));
  g.add(box(0.64, 0.045, 0.56, cleanTrim, -0.1, 0.41, -0.1));
  g.add(box(0.64, 0.03, 0.56, steel, -0.1, 0.04, -0.1));

  // Стеклянный шлюз и лаборатория фотолитографии спереди
  g.add(box(0.38, 0.2, 0.03, glass, -0.1, 0.22, 0.175, 0x38bdf8));
  for (const dx of [-0.28, -0.1, 0.08]) {
    g.add(box(0.016, 0.21, 0.035, steel, dx, 0.22, 0.175));
  }

  // 3. Крышная установка климат-контроля с контрастным вентилятором
  g.add(box(0.44, 0.09, 0.34, 0xe2e8f0, -0.1, 0.485, -0.1));
  g.add(cyl(0.095, 0.095, 0.036, 16, steel, -0.1, 0.545, -0.1));
  g.add(cyl(0.082, 0.082, 0.038, 16, darkShaft, -0.1, 0.547, -0.1));

  const rotor = new THREE.Group();
  rotor.position.set(-0.1, 0.572, -0.1);
  rotor.add(cyl(0.022, 0.022, 0.018, 10, cleanWhite, 0, 0, 0));
  rotor.add(box(0.15, 0.012, 0.024, bladeCyan, 0, 0, 0, cleanTrim));
  rotor.add(box(0.024, 0.012, 0.15, bladeCyan, 0, 0, 0, cleanTrim));
  g.add(rotor);
  g.userData.rotor = rotor;
  g.userData.rotorAxis = "y";

  // 4. Криогенные резервуары сверхчистого азота и реагентов (справа)
  for (const [rz, col] of [
    [-0.24, cleanWhite],
    [-0.04, 0x38bdf8],
    [0.16, cleanWhite],
  ]) {
    g.add(cyl(0.058, 0.058, 0.36, 14, col, 0.33, 0.21, rz));
    g.add(cyl(0.062, 0.062, 0.018, 14, cleanTrim, 0.33, 0.32, rz));
  }
  const gasManifold = cyl(0.016, 0.016, 0.44, 8, steel, 0.25, 0.34, -0.04);
  gasManifold.rotation.x = Math.PI / 2;
  g.add(gasManifold);

  // 5. Стенд/контейнеры с готовыми кремниевыми пластинами и чипами (спереди)
  g.add(box(0.46, 0.06, 0.16, steel, -0.1, 0.05, 0.33));
  for (const wx of [-0.22, -0.1, 0.02]) {
    const wafer = cyl(0.042, 0.042, 0.012, 14, gold, wx, 0.11, 0.33);
    wafer.rotation.x = 0.45;
    g.add(wafer);
  }

  return 0.64;
}
