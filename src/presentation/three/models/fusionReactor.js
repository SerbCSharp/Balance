import * as THREE from "three";
import { box, cyl, getGlassDomeMaterial } from "../meshPrimitives.js";

export function buildFusionReactor(g) {
  const concrete = 0x64748b;
  const wallWhite = 0xf8fafc;
  const steel = 0x334155;
  const iron = 0x1e293b;
  const plasmaCyan = 0x38bdf8;
  const deepCyan = 0x0284c7;
  const coilGold = 0xf59e0b;

  // 1. Усиленный фундамент токамака
  g.add(box(0.92, 0.03, 0.92, concrete, 0, 0.015, 0));
  g.add(cyl(0.39, 0.41, 0.07, 28, wallWhite, 0, 0.065, -0.02));

  // 2. Вращающееся плазменное кольцо и магнитные катушки внутри купола
  const rotor = new THREE.Group();
  rotor.position.set(0, 0.28, -0.02);
  rotor.add(cyl(0.24, 0.24, 0.075, 24, plasmaCyan, 0, 0, 0, deepCyan));
  rotor.add(cyl(0.14, 0.14, 0.09, 20, iron, 0, 0, 0));
  for (let i = 0; i < 8; i++) {
    const a = (i * Math.PI) / 4;
    rotor.add(
      box(
        0.045,
        0.16,
        0.09,
        coilGold,
        Math.cos(a) * 0.23,
        0,
        Math.sin(a) * 0.23,
      ),
    );
  }
  g.add(rotor);
  g.userData.rotor = rotor;
  g.userData.rotorAxis = "y";

  // 3. Центральный соленоид и прозрачный защитный купол
  g.add(cyl(0.085, 0.1, 0.56, 18, steel, 0, 0.36, -0.02));
  g.add(cyl(0.092, 0.092, 0.035, 18, plasmaCyan, 0, 0.62, -0.02, deepCyan));

  const domeMat = getGlassDomeMaterial(0xbae6fd, deepCyan);
  const domeGeo = new THREE.SphereGeometry(
    0.34,
    28,
    16,
    0,
    Math.PI * 2,
    0,
    Math.PI * 0.5,
  );
  const domeMesh = new THREE.Mesh(domeGeo, domeMat);
  domeMesh.position.set(0, 0.1, -0.02);
  g.add(domeMesh);

  // 4. Криогенные теплообменники и вывод мощности (спереди)
  for (const dx of [-0.28, 0.28]) {
    g.add(box(0.18, 0.18, 0.18, wallWhite, dx, 0.12, 0.32));
    g.add(box(0.19, 0.028, 0.19, plasmaCyan, dx, 0.2, 0.32, deepCyan));
  }

  return 0.72;
}
