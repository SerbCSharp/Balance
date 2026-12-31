import * as THREE from "three";
import { box, cyl, cone } from "../../meshPrimitives.js";

export function buildModernSandQuarry() {
  const m = new THREE.Group();
  const concrete = 0x94a3b8;
  const deckSlab = 0xcbd5e1;
  const wallWhite = 0xf8fafc;
  const steel = 0x334155;
  const darkIron = 0x1e293b;
  const accentBlue = 0x0284c7;
  const brightCyan = 0x38bdf8;
  const accentAmber = 0xf59e0b;
  const sandBank = 0xeab308;
  const quartzSand = 0xfef9c3;

  m.add(box(0.9, 0.03, 0.9, concrete, 0, 0.015, 0));

  m.add(box(0.46, 0.34, 0.42, sandBank, -0.2, 0.19, -0.21));
  m.add(box(0.32, 0.22, 0.3, 0xfacc15, -0.25, 0.45, -0.25));
  m.add(box(0.34, 0.2, 0.055, quartzSand, -0.2, 0.17, 0.015));

  m.add(box(0.38, 0.055, 0.24, deckSlab, -0.22, 0.045, 0.15));
  m.add(box(0.32, 0.02, 0.18, brightCyan, -0.22, 0.068, 0.15, accentBlue));

  m.add(box(0.22, 0.045, 0.18, darkIron, -0.24, 0.048, 0.33));
  m.add(box(0.18, 0.09, 0.15, wallWhite, -0.24, 0.11, 0.33));
  m.add(box(0.19, 0.025, 0.16, accentAmber, -0.24, 0.16, 0.33));
  m.add(box(0.08, 0.075, 0.08, 0xbae6fd, -0.18, 0.19, 0.36, brightCyan));

  const boom = box(0.042, 0.34, 0.048, accentAmber, -0.24, 0.24, 0.18);
  boom.rotation.x = -0.78;
  m.add(boom);

  const modRotor = new THREE.Group();
  modRotor.position.set(-0.24, 0.34, 0.05);

  const hub = cyl(0.028, 0.028, 0.06, 12, darkIron, 0, 0, 0);
  hub.rotation.z = Math.PI / 2;
  modRotor.add(hub);

  const rim = cyl(0.095, 0.095, 0.022, 16, steel, 0, 0, 0);
  rim.rotation.z = Math.PI / 2;
  modRotor.add(rim);

  for (let i = 0; i < 8; i++) {
    const spoke = new THREE.Group();
    spoke.rotation.x = (i * Math.PI) / 4;
    spoke.add(box(0.016, 0.19, 0.016, steel, 0, 0, 0));
    spoke.add(box(0.052, 0.032, 0.038, accentAmber, 0, 0.105, 0));
    modRotor.add(spoke);
  }
  m.add(modRotor);

  for (const dx of Array.of(0.04, 0.2)) {
    for (const dz of Array.of(-0.34, -0.14)) {
      m.add(box(0.026, 0.56, 0.026, steel, dx, 0.3, dz));
    }
  }
  for (const py of Array.of(0.32, 0.56)) {
    m.add(box(0.22, 0.022, 0.26, deckSlab, 0.12, py, -0.24));
  }
  m.add(cyl(0.075, 0.075, 0.18, 16, wallWhite, 0.12, 0.66, -0.24));
  m.add(cone(0.075, 0.14, 16, accentBlue, 0.12, 0.5, -0.24));
  m.add(cyl(0.08, 0.08, 0.022, 16, brightCyan, 0.12, 0.75, -0.24, accentBlue));

  const slurryPipe = cyl(
    0.016,
    0.016,
    0.56,
    10,
    accentBlue,
    -0.04,
    0.38,
    -0.06,
  );
  slurryPipe.rotation.x = 0.62;
  slurryPipe.rotation.z = -0.52;
  m.add(slurryPipe);

  for (const sz of Array.of(-0.3, -0.08)) {
    m.add(cyl(0.082, 0.082, 0.66, 18, wallWhite, 0.34, 0.35, sz));
    m.add(cone(0.092, 0.1, 18, accentBlue, 0.34, 0.73, sz));
    m.add(cyl(0.086, 0.086, 0.022, 18, brightCyan, 0.34, 0.54, sz, accentBlue));
  }
  m.add(box(0.28, 0.055, 0.14, steel, 0.23, 0.68, -0.19));

  const outConveyor = box(0.085, 0.045, 0.34, steel, 0.34, 0.16, 0.14);
  outConveyor.rotation.x = -0.28;
  m.add(outConveyor);

  m.add(box(0.36, 0.045, 0.22, steel, 0.18, 0.048, 0.31));
  for (const [bx, by, col] of Array.of(
    Array.of(0.08, 0.105, wallWhite),
    Array.of(0.24, 0.105, wallWhite),
    Array.of(0.16, 0.175, quartzSand),
  )) {
    m.add(box(0.13, 0.065, 0.15, col, bx, by, 0.31));
    m.add(box(0.135, 0.015, 0.155, accentBlue, bx, by, 0.31));
  }

  m.add(box(0.16, 0.18, 0.16, wallWhite, -0.05, 0.11, 0.33));
  m.add(box(0.17, 0.025, 0.17, accentBlue, -0.05, 0.205, 0.33));
  m.add(box(0.09, 0.065, 0.02, 0xbae6fd, -0.05, 0.13, 0.412, brightCyan));

  return { group: m, rotor: modRotor };
}
