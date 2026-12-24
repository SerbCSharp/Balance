import * as THREE from "three";
import { box, cyl, pitchedRoof } from "../meshPrimitives.js";

export function buildBloomery(g) {
  const darkWood = 0x451a03;
  const oakWood = 0x78350f;
  const warmTimber = 0x92400e;
  const plankGold = 0xb45309;
  const stoneBase = 0x64748b;
  const stoneTrim = 0x94a3b8;
  const furnaceClay = 0x991b1b;
  const furnaceDark = 0x7f1d1d;
  const ironMetal = 0x475569;
  const bloomSilver = 0xcbd5e1;
  const iron = 0x1e293b;

  // 1. Шлаково-каменная площадка двора домницы (верх на y = 0.03)
  g.add(box(0.88, 0.03, 0.88, 0x475569, 0, 0.015, 0));
  g.add(box(0.76, 0.01, 0.68, 0x334155, 0, 0.035, 0.02));

  // 2. Каменный подиум и конусная глинобитно-кирпичная шахта домницы (слева-сзади)
  const fx = -0.14;
  const fz = -0.14;

  g.add(box(0.4, 0.08, 0.4, stoneBase, fx, 0.08, fz));
  g.add(cyl(0.135, 0.21, 0.56, 14, furnaceClay, fx, 0.4, fz));
  g.add(cyl(0.155, 0.135, 0.13, 14, furnaceDark, fx, 0.74, fz));

  // Три кованых железных стяжных обруча вокруг шахты
  for (const [hy, rad] of [
    [0.24, 0.195],
    [0.44, 0.168],
    [0.64, 0.142],
  ]) {
    g.add(cyl(rad, rad + 0.004, 0.024, 14, iron, fx, hy, fz));
  }

  // Пылающий леток (устье горна) с каменной перемычкой и шлаковым жёлобом
  g.add(box(0.17, 0.15, 0.05, stoneTrim, fx, 0.19, fz + 0.19));
  g.add(box(0.1, 0.09, 0.04, 0xf97316, fx, 0.17, fz + 0.2, 0xef4444));
  g.add(box(0.06, 0.05, 0.045, 0xfef08a, fx, 0.155, fz + 0.205, 0xf59e0b));

  // 3. Деревянный загрузочный помост-эстакада со ступенями к колошнику шахты (слева-сзади)
  for (const dz of [-0.34, -0.18]) {
    g.add(box(0.028, 0.58, 0.028, darkWood, -0.37, 0.32, dz));
  }
  g.add(box(0.16, 0.024, 0.24, plankGold, -0.31, 0.62, -0.24));
  const ramp = box(0.09, 0.02, 0.48, oakWood, -0.38, 0.34, -0.04);
  ramp.rotation.x = 0.86;
  g.add(ramp);

  // 4. Двойные клиновидные кожаные мехи и качающееся коромысло-рычаг (справа-сзади)
  const bx = 0.23;
  const bz = -0.14;
  g.add(box(0.32, 0.07, 0.34, oakWood, bx, 0.075, bz));
  for (const dx of [bx - 0.12, bx + 0.12]) {
    g.add(box(0.028, 0.32, 0.028, darkWood, dx, 0.24, bz));
  }
  g.add(box(0.28, 0.024, 0.024, darkWood, bx, 0.39, bz));

  // Два клиновидных кожаных меха с деревянными крышками
  for (const dz of [bz - 0.09, bz + 0.09]) {
    g.add(box(0.24, 0.065, 0.13, warmTimber, bx, 0.145, dz));
    const topBoard = box(0.25, 0.02, 0.14, oakWood, bx, 0.195, dz);
    topBoard.rotation.z = -0.14;
    g.add(topBoard);
  }

  // Живая анимация: качающееся коромысло привода мехов (rotorMode = "reciprocating")
  const rotor = new THREE.Group();
  rotor.position.set(bx, 0.39, bz);
  rotor.add(box(0.3, 0.022, 0.024, oakWood, 0.02, 0, 0));
  rotor.add(box(0.012, 0.17, 0.012, iron, -0.09, -0.09, 0));
  rotor.add(box(0.014, 0.24, 0.014, warmTimber, 0.15, -0.11, 0));
  g.add(rotor);
  g.userData.rotor = rotor;
  g.userData.rotorAxis = "y";
  g.userData.rotorMode = "reciprocating";
  g.userData.rotorAmp = 0.024;

  // Железная фурма (воздуходувное сопло), входящая от мехов в горн домницы
  const nozzle = cyl(0.022, 0.036, 0.16, 10, ironMetal, 0.04, 0.16, fz);
  nozzle.rotation.z = Math.PI / 2;
  g.add(nozzle);

  // 5. Открытый каркасный навес над мехами и рабочей зоной (сдвинут вправо, колошник открыт!)
  for (const dx of [0.04, 0.4]) {
    for (const dz of [-0.34, 0.1]) {
      g.add(box(0.034, 0.52, 0.034, darkWood, dx, 0.29, dz));
    }
  }
  g.add(pitchedRoof(0.44, 0.17, 0.5, 0x334155, 0.22, 0.55, -0.12));
  g.add(box(0.03, 0.03, 0.52, darkWood, 0.22, 0.72, -0.12));

  // 6. Дубовая колода для проковки раскалённой крицы (по центру спереди)
  g.add(cyl(0.068, 0.078, 0.13, 10, oakWood, -0.04, 0.1, 0.18));
  g.add(box(0.085, 0.042, 0.075, 0xf97316, -0.04, 0.18, 0.18, 0xef4444));
  g.add(box(0.055, 0.028, 0.05, 0xfef08a, -0.04, 0.205, 0.18, 0xf59e0b));

  // 7. Закрома с бурой рудой и углём + паллета с ковким железом (спереди)
  g.add(box(0.24, 0.08, 0.17, oakWood, -0.29, 0.08, 0.32));
  g.add(box(0.2, 0.065, 0.13, 0xb45309, -0.29, 0.13, 0.32));
  g.add(box(0.14, 0.045, 0.09, 0xd97706, -0.29, 0.17, 0.32));

  g.add(box(0.24, 0.08, 0.17, oakWood, 0.29, 0.08, 0.32));
  g.add(box(0.2, 0.065, 0.13, 0x18181b, 0.29, 0.13, 0.32));
  g.add(box(0.14, 0.045, 0.09, 0x27272a, 0.29, 0.17, 0.32));

  g.add(box(0.24, 0.024, 0.16, darkWood, 0.0, 0.052, 0.34));
  g.add(box(0.09, 0.048, 0.12, ironMetal, -0.055, 0.086, 0.34));
  g.add(box(0.09, 0.048, 0.12, bloomSilver, 0.055, 0.086, 0.34));
  g.add(box(0.12, 0.044, 0.1, bloomSilver, 0.0, 0.13, 0.34));

  g.userData.chimneys = [{ x: fx, y: 0.83, z: fz, color: "dark" }];

  return 0.88;
}
