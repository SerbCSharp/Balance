import * as THREE from "three";
import { box, cyl, cone, pitchedRoof } from "../../meshPrimitives.js";

export function buildModernFlourMill() {
  // Архитектура IV эпохи (Электричество — Электрифицированный вальцовый мукомольный комбинат с зерновыми силосами)
  const m = new THREE.Group();
  const asphalt = 0x64748b;
  const concrete = 0xcbd5e1;
  const wallWhite = 0xf8fafc;
  const accentBlue = 0x0284c7;
  const brightCyan = 0x38bdf8;
  const steel = 0x334155;
  const iron = 0x1e293b;
  const zinc = 0xcbd5e1;
  const flourWhite = 0xffffff;

  // 1. Бетонная площадка мукомольного комбината
  m.add(box(0.9, 0.03, 0.9, asphalt, 0, 0.015, 0));
  m.add(box(0.84, 0.014, 0.84, concrete, 0, 0.034, 0));

  // 2. Трёхэтажный вальцовый размольный корпус с норийной башней (слева-сзади)
  m.add(box(0.46, 0.56, 0.46, wallWhite, -0.17, 0.31, -0.14));
  m.add(box(0.48, 0.04, 0.48, accentBlue, -0.17, 0.58, -0.14));
  m.add(pitchedRoof(0.5, 0.14, 0.5, steel, -0.17, 0.6, -0.14));

  // Ленточные окна этажей вальцового цеха
  for (const fy of Array.of(0.24, 0.44)) {
    m.add(box(0.34, 0.11, 0.024, 0xbae6fd, -0.17, fy, 0.095, brightCyan));
  }

  // Высокая норийная башня-элеватор с галереей на силосы
  m.add(box(0.16, 0.74, 0.18, wallWhite, -0.02, 0.4, -0.22));
  m.add(box(0.18, 0.035, 0.2, accentBlue, -0.02, 0.76, -0.22));
  m.add(box(0.44, 0.065, 0.12, steel, 0.16, 0.66, -0.22));

  // 3. Три высоких цилиндрических силоса для зерна и муки (справа-сзади)
  for (const [sx, sz] of Array.of(
    Array.of(0.18, -0.27),
    Array.of(0.34, -0.27),
    Array.of(0.26, -0.07),
  )) {
    m.add(cyl(0.078, 0.078, 0.6, 16, zinc, sx, 0.33, sz));
    m.add(cone(0.088, 0.095, 16, accentBlue, sx, 0.675, sz));
  }

  // 4. Крышная турбина аспирации и обеспыливания (modRotor)
  m.add(cyl(0.065, 0.075, 0.04, 14, steel, -0.24, 0.66, -0.14));
  m.add(cyl(0.055, 0.055, 0.044, 14, iron, -0.24, 0.662, -0.14));
  const modRotor = new THREE.Group();
  modRotor.position.set(-0.24, 0.69, -0.14);
  modRotor.add(box(0.11, 0.01, 0.02, brightCyan, 0, 0, 0, accentBlue));
  modRotor.add(box(0.02, 0.01, 0.11, brightCyan, 0, 0, 0, accentBlue));
  m.add(modRotor);

  // 5. Погрузочная рампа и паллеты с мешками сортовой муки (спереди)
  m.add(box(0.74, 0.055, 0.22, concrete, 0, 0.062, 0.28));
  m.add(box(0.76, 0.024, 0.2, accentBlue, 0, 0.31, 0.26));
  for (const [px, py] of Array.of(
    Array.of(-0.24, 0.115),
    Array.of(-0.08, 0.115),
    Array.of(-0.16, 0.168),
    Array.of(0.12, 0.115),
    Array.of(0.28, 0.115),
    Array.of(0.2, 0.168),
  )) {
    m.add(box(0.13, 0.045, 0.15, flourWhite, px, py, 0.28));
    m.add(box(0.134, 0.012, 0.154, accentBlue, px, py, 0.28));
  }

  return { group: m, rotor: modRotor };
}
