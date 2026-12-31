import * as THREE from "three";
import { box, cyl } from "../../meshPrimitives.js";

export function buildMechanizedQuarry() {
  const m = new THREE.Group();
  const rockDark = 0x334155;
  const rockMid = 0x475569;
  const rockLight = 0x64748b;
  const iron = 0x1e293b;
  const catYellow = 0xeab308;
  const darkYellow = 0xca8a04;
  const wallWhite = 0xf8fafc;

  m.add(box(0.88, 0.03, 0.88, rockMid, 0, 0.015, 0));
  m.add(box(0.86, 0.46, 0.44, rockMid, 0, 0.24, -0.2));
  m.add(box(0.62, 0.36, 0.32, rockLight, -0.1, 0.62, -0.24));
  m.add(box(0.38, 0.26, 0.24, rockDark, -0.18, 0.88, -0.26));

  m.add(box(0.18, 0.04, 0.22, iron, -0.18, 0.05, 0.12));
  m.add(box(0.16, 0.1, 0.18, catYellow, -0.18, 0.12, 0.12));
  m.add(box(0.07, 0.08, 0.08, 0xbae6fd, -0.22, 0.16, 0.15, 0x38bdf8));

  const mainBoom = box(0.042, 0.048, 0.28, darkYellow, -0.14, 0.25, 0.03);
  mainBoom.rotation.x = -0.68;
  m.add(mainBoom);
  const stick = box(0.034, 0.036, 0.2, catYellow, -0.14, 0.27, -0.11);
  stick.rotation.x = 0.85;
  m.add(stick);
  m.add(box(0.09, 0.075, 0.09, iron, -0.14, 0.16, -0.16));
  m.add(box(0.16, 0.035, 0.3, iron, 0.16, 0.065, 0.18));
  m.add(box(0.16, 0.09, 0.09, catYellow, 0.16, 0.12, 0.27));
  m.add(box(0.14, 0.04, 0.015, 0xbae6fd, 0.16, 0.135, 0.316, 0x38bdf8));
  m.add(box(0.18, 0.09, 0.19, darkYellow, 0.16, 0.13, 0.12));
  m.add(box(0.15, 0.05, 0.15, rockLight, 0.16, 0.185, 0.12));
  for (const dx of Array.of(-0.085, 0.085)) {
    for (const dz of Array.of(0.09, 0.26)) {
      const tire = cyl(0.042, 0.042, 0.026, 10, iron, 0.16 + dx, 0.052, dz);
      tire.rotation.z = Math.PI / 2;
      m.add(tire);
    }
  }
  m.add(box(0.22, 0.16, 0.18, wallWhite, -0.28, 0.11, 0.31));
  m.add(box(0.24, 0.022, 0.2, 0x0284c7, -0.28, 0.2, 0.31));
  m.add(box(0.1, 0.06, 0.015, 0xbae6fd, -0.28, 0.13, 0.402, 0x38bdf8));

  return m;
}
