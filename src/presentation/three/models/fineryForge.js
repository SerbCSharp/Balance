import * as THREE from "three";
import { buildRenaissanceFineryForge } from "./stages/renaissanceFineryForge.js";
import { buildPuddlingForge } from "./stages/puddlingForge.js";
import { buildHydrogenReductionUnit } from "./stages/hydrogenReductionUnit.js";

export function buildFineryForge(g) {
  const med = buildRenaissanceFineryForge();
  const ind = buildPuddlingForge();
  const modern = buildHydrogenReductionUnit();
  ind.group.visible = false;
  modern.visible = false;

  const rotor = new THREE.Group();
  rotor.position.set(0, 0, 0);
  rotor.userData.subRotors = Array.of(med.rotor, ...ind.rotors);
  g.add(rotor);
  g.userData.rotor = rotor;
  g.userData.rotorAxis = "x";

  g.add(med.group, ind.group, modern);
  g.userData.eraModels = {
    medieval: med.group,
    industrial: ind.group,
    modern,
  };
  g.userData.eraChimneys = {
    medieval: Array.of({ x: 0.21, y: 0.86, z: -0.19, color: "dark" }),
    industrial: Array.of(
      { x: -0.04, y: 1.0, z: -0.2, color: "dark", scale: 0.72 },
      { x: 0.24, y: 1.0, z: -0.2, color: "dark", scale: 0.72 },
    ),
    modern: Array.of(),
  };
  g.userData.eraSparks = {
    medieval: Array.of(
      { x: -0.03, y: 0.19, z: 0.065, spread: 0.035, height: 0.2 },
      { x: 0.21, y: 0.14, z: -0.07, spread: 0.03, height: 0.18 },
    ),
    industrial: Array.of(
      { x: -0.04, y: 0.19, z: -0.06, spread: 0.035, height: 0.2 },
      { x: 0.24, y: 0.19, z: -0.06, spread: 0.035, height: 0.2 },
    ),
    modern: Array.of(),
  };
  g.userData.chimneys = g.userData.eraChimneys.medieval;
  g.userData.sparks = g.userData.eraSparks.medieval;
  return 1.04;
}
