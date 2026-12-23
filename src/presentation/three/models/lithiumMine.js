import * as THREE from "three";
import { box, cyl, getGlassDomeMaterial } from "../meshPrimitives.js";

export function buildLithiumMine(g) {
  const concrete = 0x94a3b8;
  const deckSlab = 0xcbd5e1;
  const wallWhite = 0xf8fafc;
  const lithiumCyan = 0x38bdf8;
  const deepCyan = 0x0284c7;
  const brineTeal = 0x06b6d4;
  const steel = 0x334155;
  const darkIron = 0x1e293b;
  const solarBlue = 0x1e3a8a;

  // 1. Многоуровневая бетонная технологическая плита комплекса
  g.add(box(0.92, 0.03, 0.92, concrete, 0, 0.015, 0));
  g.add(box(0.86, 0.016, 0.86, deckSlab, 0, 0.034, 0));

  // 2. Слева-сзади: каскад из двух ступенчатых рассольных бассейнов со светящейся рапой
  g.add(box(0.38, 0.08, 0.22, wallWhite, -0.22, 0.075, -0.27));
  g.add(box(0.32, 0.02, 0.16, lithiumCyan, -0.22, 0.11, -0.27, deepCyan));

  g.add(box(0.38, 0.06, 0.22, wallWhite, -0.22, 0.065, -0.02));
  g.add(box(0.32, 0.02, 0.16, brineTeal, -0.22, 0.09, -0.02, lithiumCyan));

  // Переливной лоток между бассейнами и технологический мостик над ними
  g.add(box(0.08, 0.03, 0.06, steel, -0.22, 0.095, -0.145));
  g.add(box(0.4, 0.018, 0.06, steel, -0.22, 0.145, -0.145));

  // 3. Справа-сзади: ступенчатый корпус мембранного электролиза и кристаллизации
  g.add(box(0.38, 0.36, 0.44, wallWhite, 0.22, 0.22, -0.17));
  g.add(box(0.4, 0.036, 0.46, lithiumCyan, 0.22, 0.41, -0.17, deepCyan));

  // Верхняя надстройка сушки карбоната лития с наклонной солнечной панелью
  g.add(box(0.26, 0.14, 0.26, wallWhite, 0.24, 0.5, -0.22));
  g.add(box(0.28, 0.026, 0.28, deepCyan, 0.24, 0.58, -0.22));
  const solar = box(0.22, 0.014, 0.2, solarBlue, 0.24, 0.615, -0.22, 0x2563eb);
  solar.rotation.x = 0.24;
  g.add(solar);

  // Вертикальные радиаторные рёбра на правом торце и окно операторской спереди
  for (const rz of [-0.31, -0.2, -0.09]) {
    g.add(box(0.022, 0.24, 0.026, steel, 0.415, 0.2, rz));
  }
  g.add(box(0.24, 0.12, 0.024, 0xbae6fd, 0.22, 0.24, 0.056, lithiumCyan));

  // 4. Вращающаяся крышная турбина-градирня на цехе (анимация через rotor)
  g.add(cyl(0.075, 0.085, 0.04, 16, steel, 0.12, 0.45, -0.04));
  g.add(cyl(0.064, 0.064, 0.044, 16, darkIron, 0.12, 0.452, -0.04));

  const rotor = new THREE.Group();
  rotor.position.set(0.12, 0.48, -0.04);
  rotor.add(cyl(0.016, 0.016, 0.016, 10, wallWhite, 0, 0, 0));
  rotor.add(box(0.115, 0.01, 0.02, lithiumCyan, 0, 0, 0, deepCyan));
  rotor.add(box(0.02, 0.01, 0.115, lithiumCyan, 0, 0, 0, deepCyan));
  g.add(rotor);
  g.userData.rotor = rotor;
  g.userData.rotorAxis = "y";

  // 5. По центру-сзади: две прозрачные колонны прямоточной экстракции лития (DLE)
  const glassMat = getGlassDomeMaterial(0xbae6fd, deepCyan);
  for (const cz of [-0.28, -0.1]) {
    g.add(cyl(0.052, 0.056, 0.04, 14, steel, -0.02, 0.06, cz));
    g.add(cyl(0.054, 0.054, 0.032, 14, wallWhite, -0.02, 0.41, cz));
    g.add(
      cyl(0.058, 0.058, 0.018, 14, lithiumCyan, -0.02, 0.432, cz, deepCyan),
    );
    g.add(
      cyl(0.02, 0.02, 0.29, 10, lithiumCyan, -0.02, 0.235, cz, deepCyan),
    );

    const col = new THREE.Mesh(
      new THREE.CylinderGeometry(0.046, 0.046, 0.31, 14),
      glassMat,
    );
    col.position.set(-0.02, 0.235, cz);
    g.add(col);
  }

  // Верхний коллектор подачи рассола в цех
  const brineHeader = cyl(0.018, 0.018, 0.22, 10, deepCyan, 0.06, 0.36, -0.19);
  brineHeader.rotation.z = Math.PI / 2;
  g.add(brineHeader);

  // 6. Слева спереди: геотермально-рассольная скважина с фланцем и рассолопроводом
  g.add(box(0.18, 0.05, 0.18, steel, -0.25, 0.065, 0.27));
  g.add(cyl(0.042, 0.052, 0.26, 12, darkIron, -0.25, 0.2, 0.27));
  g.add(
    cyl(0.052, 0.052, 0.035, 12, lithiumCyan, -0.25, 0.28, 0.27, deepCyan),
  );

  // Трубопровод от скважины в рассольный бассейн
  const wellPipe = cyl(0.016, 0.016, 0.2, 10, steel, -0.25, 0.2, 0.15);
  wellPipe.rotation.x = Math.PI / 2;
  g.add(wellPipe);

  // 7. Справа спереди: рампа отгрузки и паллеты с блоками очищенного лития
  g.add(box(0.46, 0.045, 0.24, steel, 0.17, 0.062, 0.28));
  for (const [lx, col] of [
    [0.02, 0xe0f2fe],
    [0.17, wallWhite],
    [0.32, 0xe0f2fe],
  ]) {
    g.add(box(0.11, 0.085, 0.16, col, lx, 0.125, 0.28));
    g.add(
      box(0.116, 0.018, 0.166, lithiumCyan, lx, 0.14, 0.28, deepCyan),
    );
  }

  return 0.66;
}
