import * as THREE from "three";
import { box, cyl } from "../meshPrimitives.js";

export function buildDataCenter(g) {
  const concrete = 0x94a3b8;
  const darkHull = 0x1e293b;
  const deepShaft = 0x090d16;
  const wallWhite = 0xf8fafc;
  const neonCyan = 0x38bdf8;
  const steel = 0x475569;

  // 1. Огороженная бетонная площадка ЦОДа
  g.add(box(0.9, 0.03, 0.9, concrete, 0, 0.015, 0));

  // 2. Главный герметичный серверный зал (слева-сзади)
  g.add(box(0.62, 0.44, 0.56, darkHull, -0.1, 0.24, -0.1));
  g.add(box(0.64, 0.06, 0.58, wallWhite, -0.1, 0.45, -0.1));

  // Вертикальные светящиеся серверные стойки/полосы на фасаде
  for (const dx of [-0.3, -0.17, -0.04, 0.09]) {
    g.add(box(0.035, 0.28, 0.025, neonCyan, dx, 0.24, 0.185, 0x0284c7));
  }

  // 3. Крышные чиллеры системы жидкостного охлаждения с контрастными вентиляторами
  g.add(box(0.48, 0.08, 0.38, steel, -0.1, 0.52, -0.1));
  const rotor = new THREE.Group();
  rotor.position.set(-0.1, 0.59, -0.1);
  const subRotors = [];

  for (const dx of [-0.12, 0.12]) {
    g.add(cyl(0.08, 0.08, 0.03, 14, darkHull, -0.1 + dx, 0.565, -0.1));
    g.add(cyl(0.068, 0.068, 0.032, 14, deepShaft, -0.1 + dx, 0.567, -0.1));
    const fan = new THREE.Group();
    fan.position.set(dx, 0, 0);
    fan.add(cyl(0.018, 0.018, 0.016, 10, neonCyan, 0, 0, 0));
    fan.add(box(0.118, 0.012, 0.02, neonCyan, 0, 0, 0, 0x0284c7));
    fan.add(box(0.02, 0.012, 0.118, neonCyan, 0, 0, 0, 0x0284c7));
    rotor.add(fan);
    subRotors.push(fan);
  }
  rotor.userData.subRotors = subRotors;
  g.add(rotor);
  g.userData.rotor = rotor;
  g.userData.rotorAxis = "y";

  // 4. Резервные энергоблоки и магистральный оптический узел (справа)
  for (const rz of [-0.22, 0.04]) {
    g.add(box(0.18, 0.18, 0.2, wallWhite, 0.32, 0.11, rz));
    g.add(box(0.19, 0.025, 0.21, neonCyan, 0.32, 0.2, rz, 0x0284c7));
  }

  // Спутниковая тарелка связи на крыше диспетчерской (спереди справа)
  g.add(box(0.22, 0.22, 0.2, wallWhite, 0.3, 0.13, 0.28));
  g.add(box(0.14, 0.08, 0.025, 0xbae6fd, 0.3, 0.16, 0.385, neonCyan));
  g.add(cyl(0.015, 0.02, 0.09, 8, steel, 0.3, 0.28, 0.28));
  const dish = cyl(0.085, 0.02, 0.03, 14, wallWhite, 0.3, 0.34, 0.28);
  dish.rotation.x = 0.55;
  g.add(dish);

  // Оптический кабельный коллектор спереди
  g.add(box(0.46, 0.06, 0.14, steel, -0.12, 0.05, 0.32));
  g.add(box(0.42, 0.02, 0.04, neonCyan, -0.12, 0.085, 0.32, 0x0284c7));

  return 0.66;
}
