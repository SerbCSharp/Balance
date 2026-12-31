import * as THREE from "three";
import { box, cyl, cone, pitchedRoof } from "../../meshPrimitives.js";

export function buildModernFertilizerFactory() {
  const m = new THREE.Group();
  const concrete = 0x94a3b8;
  const wallWhite = 0xf8fafc;
  const agroGreen = 0x16a34a;
  const steel = 0x334155;
  const zinc = 0xcbd5e1;

  // 1. Бетонный двор современного агрохимкомплекса
  m.add(box(0.9, 0.03, 0.9, concrete, 0, 0.015, 0));

  // 2. Цех грануляции и фасовки (слева-сзади)
  m.add(box(0.54, 0.4, 0.48, wallWhite, -0.14, 0.22, -0.12));
  m.add(box(0.56, 0.045, 0.5, agroGreen, -0.14, 0.4, -0.12));
  m.add(pitchedRoof(0.58, 0.14, 0.52, steel, -0.14, 0.425, -0.12));
  m.add(box(0.34, 0.14, 0.025, 0xbae6fd, -0.14, 0.26, 0.125, 0x38bdf8));

  // 3. Два высоких оцинкованных силоса с верхней галереей (справа-сзади)
  for (const sz of Array.of(-0.26, -0.02)) {
    m.add(cyl(0.095, 0.095, 0.68, 16, zinc, 0.29, 0.37, sz));
    m.add(cone(0.108, 0.11, 16, agroGreen, 0.29, 0.765, sz));
  }
  m.add(box(0.42, 0.06, 0.12, steel, 0.08, 0.68, -0.14));

  // 4. Паллеты с герметичными мешками удобрений (слева спереди)
  m.add(box(0.38, 0.03, 0.18, concrete, -0.18, 0.04, 0.31));
  for (const [sx, sy] of Array.of(
    Array.of(-0.28, 0.085),
    Array.of(-0.18, 0.085),
    Array.of(-0.08, 0.085),
    Array.of(-0.23, 0.135),
    Array.of(-0.13, 0.135),
  )) {
    m.add(box(0.085, 0.045, 0.13, wallWhite, sx, sy, 0.31));
    m.add(box(0.088, 0.012, 0.133, agroGreen, sx, sy, 0.31));
  }

  return m;
}
