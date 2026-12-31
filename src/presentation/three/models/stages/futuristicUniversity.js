import * as THREE from "three";
import { box, cyl, cone, getGlassDomeMaterial } from "../../meshPrimitives.js";

export function buildFuturisticUniversity() {
  // Архитектура VI эпохи (Горизонт 2126 — Цифровой научно-исследовательский кампус)
  const m = new THREE.Group();
  const concrete = 0x94a3b8;
  const deckSlab = 0xcbd5e1;
  const wallWhite = 0xf8fafc;
  const hydroCyan = 0x38bdf8;
  const deepCyan = 0x0284c7;
  const ecoTeal = 0x14b8a6;
  const darkTeal = 0x0f766e;
  const steel = 0x334155;
  const lawnGreen = 0x16a34a;

  // 1. Многоуровневая плита научного кампуса
  m.add(box(0.92, 0.03, 0.92, concrete, 0, 0.015, 0));
  m.add(box(0.86, 0.016, 0.86, deckSlab, 0, 0.034, 0));

  // 2. Главный двухкрылый корпус моделирования с панорамным остеклением (сзади)
  m.add(box(0.8, 0.44, 0.38, wallWhite, 0, 0.26, -0.18));
  m.add(box(0.82, 0.038, 0.4, hydroCyan, 0, 0.49, -0.18, deepCyan));
  m.add(box(0.84, 0.026, 0.42, steel, 0, 0.52, -0.18));

  for (const fy of Array.of(0.2, 0.37)) {
    m.add(box(0.7, 0.1, 0.024, 0xbae6fd, 0, fy, 0.015, hydroCyan));
  }

  // 3. Стеклянный купол квантово-голографического лекционного зала на крыше (с вращающимся ядром)
  m.add(cyl(0.18, 0.19, 0.06, 22, wallWhite, 0, 0.56, -0.18));
  m.add(cyl(0.185, 0.185, 0.02, 22, ecoTeal, 0, 0.595, -0.18, darkTeal));

  const futRotor = new THREE.Group();
  futRotor.position.set(0, 0.68, -0.18);
  futRotor.add(cyl(0.048, 0.048, 0.048, 14, hydroCyan, 0, 0, 0, deepCyan));
  futRotor.add(box(0.18, 0.014, 0.02, ecoTeal, 0, 0, 0, darkTeal));
  futRotor.add(box(0.02, 0.014, 0.18, ecoTeal, 0, 0, 0, darkTeal));
  m.add(futRotor);

  const domeMat = getGlassDomeMaterial(0xbae6fd, deepCyan);
  const domeMesh = new THREE.Mesh(
    new THREE.SphereGeometry(0.175, 22, 12, 0, Math.PI * 2, 0, Math.PI * 0.5),
    domeMat,
  );
  domeMesh.position.set(0, 0.605, -0.18);
  m.add(domeMesh);

  // 4. Входной стеклянный атриум и парковые скверы кампуса (спереди)
  m.add(box(0.28, 0.18, 0.18, wallWhite, 0, 0.13, 0.1));
  m.add(box(0.24, 0.11, 0.024, 0xbae6fd, 0, 0.14, 0.195, hydroCyan));
  m.add(box(0.3, 0.024, 0.2, ecoTeal, 0, 0.23, 0.1, darkTeal));

  for (const lx of Array.of(-0.27, 0.27)) {
    m.add(box(0.22, 0.024, 0.22, lawnGreen, lx, 0.052, 0.24));
    m.add(cone(0.045, 0.11, 10, 0x15803d, lx, 0.115, 0.24));
  }

  return { group: m, rotor: futRotor };
}
