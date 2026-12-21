import * as THREE from "three";
import { box, cyl, cone } from "../meshPrimitives.js";

export function buildSolarPlant(g) {
  const gravel = 0x94a3b8;
  const panelBlue = 0x1e3a8a;
  const panelCell = 0x2563eb;
  const frameSilver = 0xe2e8f0;
  const steel = 0x334155;
  const iron = 0x1e293b;
  const wallWhite = 0xf8fafc;
  const accentGreen = 0x16a34a;
  const solarGold = 0xfef08a;
  const amber = 0xf59e0b;

  // 1. Гравийная площадка солнечной электростанции
  g.add(box(0.9, 0.03, 0.9, gravel, 0, 0.015, 0));

  // 2. Высотная башня-концентратор со светящимся теплоприёмником (доминанта)
  g.add(cyl(0.085, 0.11, 0.16, 16, steel, -0.22, 0.1, -0.22));
  g.add(cyl(0.055, 0.085, 0.56, 16, wallWhite, -0.22, 0.46, -0.22));
  g.add(cyl(0.068, 0.068, 0.12, 16, solarGold, -0.22, 0.78, -0.22));
  g.add(cone(0.075, 0.08, 16, accentGreen, -0.22, 0.88, -0.22));

  // 3. Поворотные гелиостаты с трекерами (анимированы через rotor)
  const rotor = new THREE.Group();
  rotor.position.set(0, 0, 0);
  const subRotors = [];

  const trackers = [
    [-0.24, 0.12],
    [-0.24, 0.34],
    [0.06, -0.24],
    [0.06, 0.02],
    [0.06, 0.28],
  ];

  for (const [tx, tz] of trackers) {
    g.add(cyl(0.022, 0.03, 0.12, 8, steel, tx, 0.08, tz));

    const trackerHead = new THREE.Group();
    trackerHead.position.set(tx, 0.155, tz);

    const frame = box(0.24, 0.014, 0.18, frameSilver, 0, 0, 0);
    frame.rotation.x = 0.45;
    trackerHead.add(frame);

    const cells = box(0.22, 0.018, 0.16, panelBlue, 0, 0.003, 0, panelCell);
    cells.rotation.x = 0.45;
    trackerHead.add(cells);

    rotor.add(trackerHead);
    subRotors.push(trackerHead);
  }
  rotor.userData.subRotors = subRotors;
  g.add(rotor);
  g.userData.rotor = rotor;
  g.userData.rotorAxis = "y";

  // 4. Инверторный корпус и контейнер литиевого накопителя (справа)
  g.add(box(0.2, 0.24, 0.46, wallWhite, 0.33, 0.14, -0.12));
  g.add(box(0.21, 0.032, 0.48, accentGreen, 0.33, 0.26, -0.12));
  g.add(box(0.12, 0.08, 0.02, 0xbae6fd, 0.33, 0.18, 0.112, 0x38bdf8));

  // Повышающий трансформатор и портал ЛЭП (справа спереди)
  g.add(box(0.18, 0.16, 0.2, steel, 0.33, 0.1, 0.28));
  for (const dz of [0.22, 0.34]) {
    g.add(cyl(0.014, 0.018, 0.08, 8, amber, 0.33, 0.22, dz));
  }
  g.add(box(0.022, 0.36, 0.022, iron, 0.38, 0.2, 0.38));

  return 0.94;
}
