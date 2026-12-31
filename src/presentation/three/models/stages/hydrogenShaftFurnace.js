import * as THREE from "three";
import { box, cyl } from "../../meshPrimitives.js";

export function buildHydrogenShaftFurnace() {
  const m = new THREE.Group();
  const concrete = 0x94a3b8;
  const wallWhite = 0xf8fafc;
  const hydroCyan = 0x38bdf8;
  const deepCyan = 0x0284c7;
  const steel = 0x334155;
  const silver = 0xcbd5e1;

  m.add(box(0.9, 0.03, 0.9, concrete, 0, 0.015, 0));

  // Шахтный реактор прямого водородного восстановления
  m.add(cyl(0.2, 0.24, 0.92, 20, wallWhite, -0.16, 0.49, -0.14));
  for (const py of Array.of(0.35, 0.65, 0.9)) {
    m.add(cyl(0.245, 0.245, 0.028, 20, hydroCyan, -0.16, py, -0.14, deepCyan));
  }
  m.add(cyl(0.12, 0.2, 0.16, 20, steel, -0.16, 1.03, -0.14));

  // Водородные теплообменники-регенераторы справа
  for (const rz of Array.of(-0.24, -0.02)) {
    m.add(cyl(0.08, 0.08, 0.64, 16, silver, 0.28, 0.35, rz));
    m.add(cyl(0.085, 0.085, 0.028, 16, hydroCyan, 0.28, 0.52, rz));
  }

  // Литейный двор с чугунными чушками спереди
  m.add(box(0.56, 0.04, 0.2, steel, 0, 0.045, 0.31));
  for (const px of Array.of(-0.16, 0.16)) {
    m.add(box(0.2, 0.05, 0.14, silver, px, 0.09, 0.31));
  }

  return m;
}
