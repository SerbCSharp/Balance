import * as THREE from "three";
import { buildLumberjackHut } from "./stages/lumberjackHut.js";
import { buildLoggingCamp } from "./stages/loggingCamp.js";
import { buildTimberComplex } from "./stages/timberComplex.js";

export function buildLumberjack(g) {
  const med = buildLumberjackHut();
  const ind = buildLoggingCamp();
  const mod = buildTimberComplex();
  ind.group.visible = false;
  mod.group.visible = false;

  const modPivot = new THREE.Group();
  modPivot.position.copy(mod.rotor.position);
  modPivot.rotation.z = Math.PI / 2;
  mod.rotor.position.set(0, 0, 0);
  mod.rotor.rotation.z = -Math.PI / 2;
  modPivot.add(mod.rotor);
  mod.group.add(modPivot);

  const rotor = new THREE.Group();
  rotor.position.set(0, 0, 0);
  rotor.userData.subRotors = Array.of(med.rotor, ind.rotor, modPivot);
  g.add(rotor);
  g.userData.rotor = rotor;
  g.userData.rotorAxis = "x";

  g.add(med.group, ind.group, mod.group);
  g.userData.eraModels = {
    medieval: med.group,
    industrial: ind.group,
    modern: mod.group,
  };
  g.userData.eraChimneys = {
    medieval: Array.of(),
    industrial: Array.of(
      { x: -0.33, y: 0.91, z: 0.22, color: "dark", scale: 0.72 },
      { x: -0.31, y: 0.72, z: -0.26, color: "light", scale: 0.55 },
    ),
    modern: Array.of(),
  };
  g.userData.chimneys = g.userData.eraChimneys.medieval;
  return 0.92;
}
