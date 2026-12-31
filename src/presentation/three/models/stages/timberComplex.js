import * as THREE from "three";
import { box, cyl, cone, pitchedRoof } from "../../meshPrimitives.js";

export function buildTimberComplex() {
  const m = new THREE.Group();
  const concrete = 0x64748b;
  const deckSlab = 0x94a3b8;
  const wallLight = 0xf8fafc;
  const accentGreen = 0x15803d;
  const brightEmerald = 0x10b981;
  const steel = 0x334155;
  const iron = 0x1e293b;
  const gantryYellow = 0xd97706;
  const bark = 0x78350f;
  const cutWood = 0xfde68a;

  m.add(box(0.88, 0.03, 0.88, concrete, 0, 0.015, 0));
  m.add(box(0.4, 0.05, 0.46, deckSlab, -0.19, 0.05, -0.11));
  m.add(box(0.38, 0.34, 0.44, wallLight, -0.19, 0.245, -0.11));
  m.add(box(0.4, 0.035, 0.46, accentGreen, -0.19, 0.415, -0.11));
  for (const dx of Array.of(-0.375, -0.19, -0.005)) {
    m.add(box(0.024, 0.36, 0.47, steel, dx, 0.245, -0.11));
  }
  m.add(box(0.26, 0.13, 0.024, 0xbae6fd, -0.19, 0.28, 0.115, 0x38bdf8));
  m.add(box(0.016, 0.135, 0.03, steel, -0.19, 0.28, 0.118));
  m.add(box(0.14, 0.15, 0.022, steel, -0.26, 0.13, 0.115));
  m.add(box(0.18, 0.02, 0.07, accentGreen, -0.26, 0.215, 0.135));
  m.add(pitchedRoof(0.44, 0.16, 0.5, steel, -0.19, 0.43, -0.11));
  m.add(box(0.16, 0.045, 0.34, iron, -0.19, 0.59, -0.11));
  m.add(box(0.14, 0.022, 0.36, 0xbae6fd, -0.19, 0.585, -0.11, 0x38bdf8));
  m.add(pitchedRoof(0.18, 0.04, 0.38, steel, -0.19, 0.615, -0.11));
  m.add(cyl(0.045, 0.045, 0.16, 12, deckSlab, -0.34, 0.48, -0.26));
  m.add(cone(0.052, 0.09, 12, accentGreen, -0.34, 0.6, -0.26));
  const aspPipe = cyl(0.016, 0.016, 0.16, 8, steel, -0.26, 0.5, -0.26);
  aspPipe.rotation.z = Math.PI / 2;
  m.add(aspPipe);
  m.add(cyl(0.05, 0.058, 0.035, 14, steel, -0.11, 0.52, -0.25));
  m.add(cyl(0.042, 0.042, 0.038, 14, iron, -0.11, 0.522, -0.25));

  const modRotor = new THREE.Group();
  modRotor.position.set(-0.11, 0.548, -0.25);
  modRotor.add(cyl(0.014, 0.014, 0.014, 8, wallLight, 0, 0, 0));
  modRotor.add(box(0.088, 0.008, 0.016, brightEmerald, 0, 0, 0, accentGreen));
  modRotor.add(box(0.016, 0.008, 0.088, brightEmerald, 0, 0, 0, accentGreen));
  m.add(modRotor);

  m.add(box(0.38, 0.06, 0.18, steel, -0.19, 0.05, 0.31));
  const activeLog = cyl(0.042, 0.042, 0.3, 8, bark, -0.2, 0.12, 0.31);
  activeLog.rotation.z = Math.PI / 2;
  m.add(activeLog);
  m.add(box(0.08, 0.16, 0.14, 0x0284c7, 0.06, 0.1, -0.25));
  for (const dx of Array.of(0.13, 0.43)) {
    for (const dz of Array.of(-0.14, 0.26)) {
      m.add(box(0.028, 0.38, 0.028, gantryYellow, dx, 0.21, dz));
    }
    m.add(box(0.028, 0.028, 0.44, gantryYellow, dx, 0.4, 0.06));
  }
  m.add(box(0.34, 0.032, 0.04, steel, 0.28, 0.42, 0.06));
  m.add(box(0.07, 0.045, 0.07, iron, 0.28, 0.37, 0.06));
  for (const [lx, ly] of Array.of(
    Array.of(0.18, 0.065),
    Array.of(0.28, 0.065),
    Array.of(0.38, 0.065),
    Array.of(0.23, 0.14),
    Array.of(0.33, 0.14),
    Array.of(0.28, 0.215),
  )) {
    const log = cyl(0.042, 0.042, 0.46, 8, bark, lx, ly, 0.06);
    log.rotation.x = Math.PI / 2;
    m.add(log);
    const end = cyl(0.034, 0.034, 0.008, 8, cutWood, lx, ly, 0.292);
    end.rotation.x = Math.PI / 2;
    m.add(end);
  }
  m.add(cyl(0.015, 0.022, 0.56, 8, iron, 0.34, 0.3, -0.32));
  m.add(box(0.18, 0.02, 0.02, iron, 0.34, 0.56, -0.32));

  return { group: m, rotor: modRotor };
}
