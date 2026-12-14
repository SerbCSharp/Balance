import * as THREE from "three";
import { box, cyl, pitchedRoof } from "../meshPrimitives.js";

export function buildRoboticsFactory(g) {
  const concrete = 0x94a3b8;
  const wallWhite = 0xf8fafc;
  const robotOrange = 0xf97316;
  const darkHull = 0x1e293b;
  const steel = 0x475569;
  const glass = 0xbae6fd;

  // 1. Бетонный двор завода
  g.add(box(0.9, 0.03, 0.9, concrete, 0, 0.015, 0));

  // 2. Главный сборочный корпус с оранжевой фирменной полосой (слева-сзади)
  g.add(box(0.64, 0.44, 0.5, wallWhite, -0.1, 0.24, -0.14));
  g.add(box(0.66, 0.05, 0.52, robotOrange, -0.1, 0.44, -0.14));
  g.add(pitchedRoof(0.68, 0.14, 0.54, steel, -0.1, 0.465, -0.14));

  // Стеклянный фасад цеха автоматической сборки
  g.add(box(0.46, 0.22, 0.025, glass, -0.1, 0.25, 0.115, 0x38bdf8));

  // 3. Демонстрационно-испытательный стенд с вращающимся робо-манипулятором (спереди слева)
  g.add(box(0.38, 0.04, 0.24, darkHull, -0.18, 0.04, 0.29));
  g.add(cyl(0.055, 0.065, 0.06, 12, steel, -0.18, 0.08, 0.29));

  const rotor = new THREE.Group();
  rotor.position.set(-0.18, 0.11, 0.29);
  const arm1 = box(0.035, 0.16, 0.035, robotOrange, 0, 0.07, 0);
  arm1.rotation.z = -0.25;
  rotor.add(arm1);
  const arm2 = box(0.14, 0.028, 0.028, robotOrange, 0.06, 0.14, 0);
  rotor.add(arm2);
  rotor.add(box(0.03, 0.04, 0.04, darkHull, 0.13, 0.14, 0));
  g.add(rotor);
  g.userData.rotor = rotor;
  g.userData.rotorAxis = "y";

  // 4. Готовые автономные роботы-погрузчики и манипуляторы на отгрузке (справа)
  g.add(box(0.24, 0.04, 0.54, steel, 0.32, 0.04, 0.12));
  for (const rz of [-0.04, 0.26]) {
    g.add(box(0.14, 0.06, 0.14, darkHull, 0.32, 0.09, rz));
    g.add(box(0.04, 0.14, 0.04, robotOrange, 0.32, 0.18, rz));
    g.add(box(0.09, 0.03, 0.03, wallWhite, 0.29, 0.24, rz));
  }

  return 0.64;
}

