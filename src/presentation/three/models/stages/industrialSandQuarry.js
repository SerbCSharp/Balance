import * as THREE from "three";
import { box, cyl, pitchedRoof } from "../../meshPrimitives.js";

export function buildIndustrialSandQuarry() {
  const m = new THREE.Group();
  const sandBank = 0xd97706;
  const sandMid = 0xeab308;
  const quartzSand = 0xfef9c3;
  const brick = 0x991b1b;
  const iron = 0x1e293b;
  const steel = 0x475569;
  const timber = 0x78350f;
  const brass = 0xd97706;

  m.add(box(0.88, 0.03, 0.88, 0x92400e, 0, 0.015, 0));

  m.add(box(0.84, 0.32, 0.4, sandBank, 0, 0.175, -0.22));
  m.add(box(0.58, 0.24, 0.28, sandMid, -0.1, 0.42, -0.26));
  m.add(box(0.4, 0.22, 0.055, quartzSand, -0.12, 0.16, -0.01));

  for (const dx of Array.of(-0.32, -0.12, 0.08)) {
    m.add(box(0.028, 0.26, 0.032, iron, dx, 0.15, 0.025));
  }
  m.add(box(0.48, 0.032, 0.028, steel, -0.12, 0.22, 0.032));

  m.add(box(0.24, 0.05, 0.26, iron, 0.28, 0.045, -0.12));
  m.add(box(0.2, 0.18, 0.22, brick, 0.28, 0.15, -0.12));
  m.add(pitchedRoof(0.24, 0.08, 0.26, steel, 0.28, 0.24, -0.12));
  m.add(cyl(0.026, 0.034, 0.36, 10, iron, 0.33, 0.44, -0.18));
  m.add(cyl(0.042, 0.042, 0.024, 10, brass, 0.33, 0.62, -0.18));

  const boom = box(0.034, 0.38, 0.034, steel, 0.14, 0.32, -0.04);
  boom.rotation.z = 0.55;
  m.add(boom);

  for (const dx of Array.of(-0.28, -0.06)) {
    for (const dz of Array.of(0.1, 0.3)) {
      m.add(box(0.03, 0.32, 0.03, timber, dx, 0.18, dz));
    }
  }
  m.add(box(0.28, 0.1, 0.24, steel, -0.17, 0.34, 0.2));
  const chute = box(0.16, 0.025, 0.22, brass, -0.17, 0.24, 0.33);
  chute.rotation.x = 0.42;
  m.add(chute);

  m.add(box(0.24, 0.08, 0.16, quartzSand, -0.17, 0.06, 0.35));
  m.add(box(0.14, 0.05, 0.11, 0xffffff, -0.17, 0.115, 0.35));

  for (let z = 0.08; z <= 0.4; z += 0.065) {
    m.add(box(0.22, 0.014, 0.022, timber, 0.24, 0.032, z));
  }
  m.add(box(0.018, 0.018, 0.36, 0x94a3b8, 0.18, 0.045, 0.24));
  m.add(box(0.018, 0.018, 0.36, 0x94a3b8, 0.3, 0.045, 0.24));

  m.add(box(0.16, 0.11, 0.2, steel, 0.24, 0.115, 0.28));
  m.add(box(0.13, 0.045, 0.16, quartzSand, 0.24, 0.18, 0.28));

  return m;
}
