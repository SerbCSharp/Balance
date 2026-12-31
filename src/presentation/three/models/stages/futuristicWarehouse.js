import * as THREE from "three";
import { box, cyl } from "../../meshPrimitives.js";

export function buildFuturisticWarehouse() {
  const m = new THREE.Group();
  const concrete = 0x94a3b8;
  const deckSlab = 0xcbd5e1;
  const wallWhite = 0xf8fafc;
  const steel = 0x334155;
  const darkHull = 0x0f172a;
  const hydroCyan = 0x38bdf8;
  const deepCyan = 0x0284c7;
  const ecoTeal = 0x14b8a6;

  m.add(box(0.92, 0.03, 0.92, concrete, 0, 0.015, 0));
  m.add(box(0.86, 0.016, 0.86, deckSlab, 0, 0.034, 0));

  m.add(box(0.58, 0.48, 0.56, wallWhite, -0.12, 0.28, -0.09));
  m.add(box(0.6, 0.04, 0.58, hydroCyan, -0.12, 0.53, -0.09, deepCyan));
  for (const dx of Array.of(-0.39, -0.12, 0.15)) {
    m.add(box(0.028, 0.5, 0.6, steel, dx, 0.28, -0.09));
  }
  for (const dx of Array.of(-0.26, 0.02)) {
    m.add(box(0.045, 0.32, 0.024, hydroCyan, dx, 0.29, 0.195, deepCyan));
  }

  m.add(box(0.24, 0.58, 0.46, wallWhite, 0.31, 0.33, -0.12));
  m.add(box(0.26, 0.036, 0.48, ecoTeal, 0.31, 0.63, -0.12, 0x0f766e));
  m.add(box(0.18, 0.16, 0.024, 0xbae6fd, 0.31, 0.46, 0.115, hydroCyan));

  m.add(cyl(0.024, 0.032, 0.08, 12, steel, 0.31, 0.69, -0.12));
  const futRotor = new THREE.Group();
  futRotor.position.set(0.31, 0.75, -0.12);
  futRotor.add(cyl(0.026, 0.026, 0.04, 12, hydroCyan, 0, 0, 0, deepCyan));
  futRotor.add(box(0.18, 0.022, 0.018, wallWhite, 0, 0, 0));
  futRotor.add(box(0.19, 0.01, 0.022, hydroCyan, 0, 0.012, 0, deepCyan));
  m.add(futRotor);

  m.add(box(0.32, 0.24, 0.026, darkHull, -0.12, 0.16, 0.195));
  m.add(box(0.38, 0.026, 0.16, hydroCyan, -0.12, 0.3, 0.25, deepCyan));

  m.add(box(0.68, 0.04, 0.22, steel, 0, 0.06, 0.31));
  for (const [cx, col] of Array.of(
    Array.of(-0.22, wallWhite),
    Array.of(0.0, ecoTeal),
    Array.of(0.22, wallWhite),
  )) {
    m.add(box(0.14, 0.09, 0.15, col, cx, 0.125, 0.31));
    m.add(box(0.146, 0.018, 0.156, hydroCyan, cx, 0.14, 0.31, deepCyan));
  }

  return { group: m, rotor: futRotor };
}
