import * as THREE from "three";
import { box, cyl, pitchedRoof } from "../../meshPrimitives.js";

export function buildLoggingCamp() {
  const m = new THREE.Group();
  const brick = 0x991b1b;
  const darkBrick = 0x7f1d1d;
  const iron = 0x1e293b;
  const steel = 0x475569;
  const brightSteel = 0x94a3b8;
  const bark = 0x78350f;
  const cutWood = 0xfde68a;

  m.add(box(0.88, 0.03, 0.88, 0x64748b, 0, 0.015, 0));

  m.add(box(0.46, 0.36, 0.48, brick, -0.16, 0.2, -0.11));
  for (const dx of Array.of(-0.37, -0.16, 0.05)) {
    m.add(box(0.04, 0.38, 0.51, darkBrick, dx, 0.2, -0.11));
  }
  m.add(pitchedRoof(0.52, 0.22, 0.54, steel, -0.16, 0.38, -0.11));
  m.add(box(0.24, 0.06, 0.12, iron, -0.16, 0.6, -0.11));
  m.add(pitchedRoof(0.28, 0.05, 0.14, brightSteel, -0.16, 0.63, -0.11));

  m.add(box(0.13, 0.21, 0.025, iron, -0.25, 0.13, 0.135));
  m.add(box(0.11, 0.1, 0.025, 0xfef08a, -0.06, 0.25, 0.135, 0xf59e0b));

  m.add(box(0.14, 0.24, 0.14, darkBrick, 0.02, 0.14, -0.26));
  m.add(cyl(0.038, 0.052, 0.62, 10, brick, 0.02, 0.56, -0.26));
  m.add(cyl(0.054, 0.054, 0.025, 10, iron, 0.02, 0.87, -0.26));

  m.add(box(0.4, 0.06, 0.18, steel, -0.18, 0.05, 0.31));
  for (const rx of Array.of(-0.34, -0.23, -0.12, -0.01)) {
    const roller = cyl(0.016, 0.016, 0.14, 8, brightSteel, rx, 0.088, 0.31);
    roller.rotation.x = Math.PI / 2;
    m.add(roller);
  }
  const activeLog = cyl(0.042, 0.042, 0.32, 8, bark, -0.22, 0.125, 0.31);
  activeLog.rotation.z = Math.PI / 2;
  m.add(activeLog);
  const sawBlade = cyl(0.075, 0.075, 0.01, 14, 0xe2e8f0, -0.06, 0.14, 0.31);
  sawBlade.rotation.x = Math.PI / 2;
  m.add(sawBlade);

  for (const [lx, ly] of Array.of(
    Array.of(0.18, 0.065),
    Array.of(0.28, 0.065),
    Array.of(0.38, 0.065),
    Array.of(0.23, 0.14),
    Array.of(0.33, 0.14),
    Array.of(0.28, 0.215),
  )) {
    const log = cyl(0.042, 0.042, 0.46, 8, bark, lx, ly, 0.05);
    log.rotation.x = Math.PI / 2;
    m.add(log);
    const end = cyl(0.034, 0.034, 0.008, 8, cutWood, lx, ly, 0.282);
    end.rotation.x = Math.PI / 2;
    m.add(end);
  }
  for (const dx of Array.of(0.13, 0.43)) {
    for (const dz of Array.of(-0.14, 0.24)) {
      m.add(box(0.025, 0.28, 0.025, iron, dx, 0.16, dz));
    }
  }

  return m;
}
