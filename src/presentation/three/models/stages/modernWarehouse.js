import * as THREE from "three";
import { box, cyl, pitchedRoof } from "../../meshPrimitives.js";

export function buildModernWarehouse() {
  const m = new THREE.Group();
  const asphalt = 0x475569;
  const concrete = 0xcbd5e1;
  const wallLight = 0xf8fafc;
  const trimBlue = 0x0284c7;
  const brightCyan = 0x38bdf8;
  const steel = 0x334155;
  const iron = 0x1e293b;
  const amber = 0xf59e0b;
  const solarBlue = 0x1e3a8a;

  m.add(box(0.92, 0.03, 0.92, asphalt, 0, 0.015, 0));
  m.add(box(0.86, 0.1, 0.74, concrete, 0, 0.07, -0.03));

  m.add(box(0.6, 0.46, 0.58, wallLight, -0.11, 0.35, -0.07));
  m.add(box(0.62, 0.045, 0.6, trimBlue, -0.11, 0.56, -0.07));
  for (const dx of Array.of(-0.4, -0.11, 0.18)) {
    m.add(box(0.03, 0.48, 0.62, steel, dx, 0.35, -0.07));
  }
  m.add(pitchedRoof(0.64, 0.15, 0.64, steel, -0.11, 0.58, -0.07));
  const solar = box(0.24, 0.016, 0.44, solarBlue, -0.24, 0.68, -0.07, 0x2563eb);
  solar.rotation.z = 0.42;
  m.add(solar);

  m.add(box(0.24, 0.52, 0.48, wallLight, 0.31, 0.38, -0.1));
  m.add(box(0.26, 0.04, 0.5, trimBlue, 0.31, 0.62, -0.1));
  m.add(box(0.18, 0.12, 0.024, 0xbae6fd, 0.31, 0.48, 0.145, brightCyan));
  m.add(box(0.18, 0.12, 0.024, 0xbae6fd, 0.31, 0.28, 0.145, brightCyan));

  m.add(cyl(0.065, 0.075, 0.04, 14, steel, 0.31, 0.66, -0.1));
  m.add(cyl(0.055, 0.055, 0.044, 14, iron, 0.31, 0.662, -0.1));
  const modRotor = new THREE.Group();
  modRotor.position.set(0.31, 0.69, -0.1);
  modRotor.add(box(0.1, 0.01, 0.018, brightCyan, 0, 0, 0, trimBlue));
  modRotor.add(box(0.018, 0.01, 0.1, brightCyan, 0, 0, 0, trimBlue));
  m.add(modRotor);

  for (const dx of Array.of(-0.25, 0.03)) {
    m.add(box(0.2, 0.28, 0.025, steel, dx, 0.26, 0.225));
    m.add(box(0.22, 0.024, 0.035, amber, dx, 0.41, 0.225));
  }
  m.add(box(0.6, 0.024, 0.16, trimBlue, -0.11, 0.46, 0.3));

  m.add(box(0.16, 0.02, 0.14, 0x78350f, -0.28, 0.13, 0.31));
  m.add(box(0.13, 0.11, 0.11, 0xe2e8f0, -0.28, 0.195, 0.31));
  m.add(box(0.13, 0.09, 0.11, amber, 0.26, 0.185, 0.31));

  return { group: m, rotor: modRotor };
}
