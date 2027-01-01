import * as THREE from "three";
import { box, cyl, pitchedRoof } from "../../meshPrimitives.js";

export function buildModernCompositesPlant() {
  const m = new THREE.Group();
  const concrete = 0x64748b;
  const steel = 0x334155;
  const iron = 0x1e293b;
  const wallLight = 0xe2e8f0;
  const accentTeal = 0x0d9488;
  const silver = 0xcbd5e1;

  m.add(box(0.9, 0.03, 0.9, concrete, 0, 0.015, 0));

  m.add(box(0.56, 0.44, 0.5, wallLight, -0.14, 0.24, -0.12));
  for (const dx of Array.of(-0.4, -0.14, 0.12)) {
    m.add(box(0.05, 0.46, 0.53, steel, dx, 0.24, -0.12));
  }
  m.add(pitchedRoof(0.62, 0.18, 0.56, accentTeal, -0.14, 0.46, -0.12));

  for (const dx of Array.of(-0.26, -0.02)) {
    m.add(box(0.16, 0.13, 0.025, 0xbae6fd, dx, 0.3, 0.135, 0x38bdf8));
  }
  m.add(box(0.18, 0.22, 0.025, iron, -0.25, 0.14, 0.135));

  for (const az of Array.of(-0.22, 0.02)) {
    const autoclave = cyl(0.095, 0.095, 0.34, 16, silver, 0.28, 0.15, az);
    autoclave.rotation.z = Math.PI / 2;
    m.add(autoclave);
    const door = cyl(0.102, 0.102, 0.03, 16, accentTeal, 0.43, 0.15, az);
    door.rotation.z = Math.PI / 2;
    m.add(door);
  }

  m.add(cyl(0.04, 0.055, 0.62, 12, steel, 0.35, 0.34, -0.3));

  m.add(box(0.32, 0.025, 0.18, 0x78350f, -0.22, 0.04, 0.31));
  for (let row = 0; row < 3; row++) {
    m.add(box(0.28, 0.032, 0.14, 0x27272a, -0.22, 0.07 + row * 0.038, 0.31));
  }
  m.add(box(0.26, 0.025, 0.18, 0x78350f, 0.2, 0.04, 0.31));
  m.add(box(0.2, 0.08, 0.14, 0x38bdf8, 0.2, 0.09, 0.31));

  return m;
}
