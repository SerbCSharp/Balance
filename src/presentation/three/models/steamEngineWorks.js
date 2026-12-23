import * as THREE from "three";
import { box, cyl, pitchedRoof } from "../meshPrimitives.js";

export function buildSteamEngineWorks(g) {
  const brick = 0x991b1b;
  const darkBrick = 0x7f1d1d;
  const iron = 0x1e293b;
  const steel = 0x475569;
  const brass = 0xd97706;

  g.add(box(0.88, 0.03, 0.88, 0x64748b, 0, 0.015, 0));

  g.add(box(0.62, 0.42, 0.5, brick, -0.11, 0.23, -0.12));
  for (const dx of [-0.4, -0.11, 0.18]) {
    g.add(box(0.045, 0.44, 0.53, darkBrick, dx, 0.23, -0.12));
  }
  g.add(pitchedRoof(0.68, 0.24, 0.56, steel, -0.11, 0.44, -0.12));
  g.add(box(0.36, 0.08, 0.14, 0xbae6fd, -0.11, 0.68, -0.12, 0x38bdf8));
  g.add(pitchedRoof(0.4, 0.07, 0.16, iron, -0.11, 0.72, -0.12));

  g.add(box(0.18, 0.24, 0.03, iron, -0.25, 0.15, 0.135));
  g.add(box(0.14, 0.14, 0.028, 0xfef08a, 0.02, 0.27, 0.135, 0xf59e0b));

  g.add(box(0.22, 0.26, 0.26, darkBrick, 0.31, 0.15, -0.16));
  g.add(cyl(0.065, 0.09, 0.74, 12, brick, 0.33, 0.63, -0.22));
  g.add(cyl(0.085, 0.085, 0.035, 12, iron, 0.33, 1.0, -0.22));

  g.add(box(0.28, 0.08, 0.22, steel, 0.24, 0.06, 0.24));
  const cylinder = cyl(0.065, 0.065, 0.2, 12, brass, 0.2, 0.17, 0.2);
  cylinder.rotation.z = Math.PI / 2;
  g.add(cylinder);

  const rotor = new THREE.Group();
  rotor.position.set(0.32, 0.22, 0.28);
  const rim = cyl(0.15, 0.15, 0.032, 18, iron, 0, 0, 0);
  rim.rotation.x = Math.PI / 2;
  rotor.add(rim);
  rotor.add(box(0.28, 0.022, 0.022, steel, 0, 0, 0));
  rotor.add(box(0.022, 0.28, 0.022, steel, 0, 0, 0));
  g.add(rotor);

  g.add(box(0.32, 0.03, 0.18, 0x78350f, -0.2, 0.04, 0.31));
  g.add(box(0.24, 0.12, 0.13, iron, -0.2, 0.11, 0.31));
  g.add(cyl(0.045, 0.045, 0.16, 10, brass, -0.2, 0.18, 0.31));

  g.userData.rotor = rotor;
  g.userData.rotorAxis = "z";
  g.userData.chimneys = [{ x: 0.33, y: 1.04, z: -0.22, color: "dark" }];

  return 1.12;
}
