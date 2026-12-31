import * as THREE from "three";
import { buildMedievalSulfurMine } from "./stages/medievalSulfurMine.js";
import { buildFraschSulfurComplex } from "./stages/fraschSulfurComplex.js";

export function buildSulfurMine(g) {
  const med = buildMedievalSulfurMine();
  const mod = buildFraschSulfurComplex();
  mod.group.visible = false;

  // Ориентируем локальную ось X барабана современной стадии вдоль оси Z
  const modPivot = new THREE.Group();
  modPivot.position.copy(mod.rotor.position);
  modPivot.rotation.y = Math.PI / 2;
  mod.rotor.position.set(0, 0, 0);
  mod.rotor.rotation.y = -Math.PI / 2;
  modPivot.add(mod.rotor);
  mod.group.add(modPivot);

  const rotor = new THREE.Group();
  rotor.position.set(0, 0, 0);
  rotor.userData.subRotors = Array.of(med.rotor, modPivot);
  g.add(rotor);
  g.userData.rotor = rotor;
  g.userData.rotorAxis = "x";

  g.add(med.group, mod.group);
  g.userData.eraModels = {
    medieval: med.group,
    industrial: med.group,
    modern: mod.group,
  };
  g.userData.eraChimneys = {
    medieval: Array.of(
      { x: 0.24, y: 0.92, z: -0.21, color: "light", scale: 0.7 },
      { x: -0.31, y: 0.39, z: 0.19, color: "light", scale: 0.55 },
    ),
    industrial: Array.of(
      { x: 0.24, y: 0.92, z: -0.21, color: "light", scale: 0.7 },
      { x: -0.31, y: 0.39, z: 0.19, color: "light", scale: 0.55 },
    ),
    modern: Array.of(),
  };
  g.userData.chimneys = g.userData.eraChimneys.medieval;
  return 0.92;
}
