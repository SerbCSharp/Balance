import * as THREE from "three";
import { box, cyl, getGlassDomeMaterial } from "../../meshPrimitives.js";

export function buildModernOptician() {
  const m = new THREE.Group();
  const concrete = 0x94a3b8;
  const deckSlab = 0xcbd5e1;
  const wallWhite = 0xf8fafc;
  const opticBlue = 0x0284c7;
  const brightCyan = 0x38bdf8;
  const steel = 0x334155;
  const darkIron = 0x1e293b;
  const brass = 0xd97706;
  const glass = 0xbae6fd;

  m.add(box(0.92, 0.03, 0.92, concrete, 0, 0.015, 0));
  m.add(box(0.86, 0.016, 0.86, deckSlab, 0, 0.034, 0));

  m.add(box(0.46, 0.38, 0.48, wallWhite, -0.18, 0.23, -0.15));
  m.add(box(0.48, 0.038, 0.5, opticBlue, -0.18, 0.43, -0.15));

  for (const rz of Array.of(-0.31, -0.19, -0.07)) {
    m.add(box(0.022, 0.26, 0.026, steel, -0.422, 0.22, rz));
  }
  m.add(box(0.32, 0.15, 0.024, glass, -0.18, 0.24, 0.095, brightCyan));

  m.add(box(0.26, 0.11, 0.24, wallWhite, -0.22, 0.5, -0.2));
  m.add(box(0.28, 0.024, 0.26, brightCyan, -0.22, 0.565, -0.2, opticBlue));

  m.add(cyl(0.18, 0.2, 0.38, 20, wallWhite, 0.24, 0.23, -0.16));
  m.add(cyl(0.205, 0.205, 0.03, 20, opticBlue, 0.24, 0.43, -0.16));

  const modRotor = new THREE.Group();
  modRotor.position.set(0.24, 0.48, -0.16);
  modRotor.add(cyl(0.13, 0.13, 0.022, 18, steel, 0, 0, 0));
  modRotor.add(cyl(0.065, 0.065, 0.028, 16, brightCyan, 0, 0.02, 0, opticBlue));
  modRotor.add(box(0.22, 0.018, 0.026, brass, 0, 0.035, 0));
  modRotor.add(box(0.026, 0.018, 0.22, brass, 0, 0.035, 0));
  m.add(modRotor);

  const domeMat = getGlassDomeMaterial(0xbae6fd, opticBlue);
  const domeMesh = new THREE.Mesh(
    new THREE.SphereGeometry(0.185, 20, 12, 0, Math.PI * 2, 0, Math.PI * 0.5),
    domeMat,
  );
  domeMesh.position.set(0.24, 0.445, -0.16);
  m.add(domeMesh);

  const laserPipe = cyl(0.018, 0.018, 0.26, 10, brightCyan, 0.01, 0.5, -0.18);
  laserPipe.rotation.z = Math.PI / 2;
  m.add(laserPipe);

  m.add(box(0.32, 0.05, 0.22, steel, -0.23, 0.065, 0.27));
  const chamber = cyl(0.078, 0.078, 0.24, 16, wallWhite, -0.23, 0.155, 0.27);
  chamber.rotation.z = Math.PI / 2;
  m.add(chamber);
  const chamberRing = cyl(
    0.083,
    0.083,
    0.032,
    16,
    brightCyan,
    -0.23,
    0.155,
    0.27,
    opticBlue,
  );
  chamberRing.rotation.z = Math.PI / 2;
  m.add(chamberRing);

  m.add(box(0.42, 0.045, 0.22, steel, 0.19, 0.062, 0.28));
  for (const lx of Array.of(0.07, 0.19, 0.31)) {
    const rim = cyl(0.068, 0.068, 0.028, 16, darkIron, lx, 0.145, 0.28);
    rim.rotation.x = Math.PI / 2;
    m.add(rim);
    const lens = cyl(
      0.056,
      0.056,
      0.032,
      16,
      glass,
      lx,
      0.145,
      0.28,
      brightCyan,
    );
    lens.rotation.x = Math.PI / 2;
    m.add(lens);
  }
  return { group: m, rotor: modRotor };
}
