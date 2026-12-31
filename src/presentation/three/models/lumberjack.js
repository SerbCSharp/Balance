import * as THREE from "three";
import { buildLumberjackHut } from "./stages/lumberjackHut.js";
import { buildLoggingCamp } from "./stages/loggingCamp.js";
import { buildTimberComplex } from "./stages/timberComplex.js";

export function buildLumberjack(g) {
  const med = buildLumberjackHut();
  const industrial = buildLoggingCamp();
  const mod = buildTimberComplex();
  industrial.visible = false;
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
  rotor.userData.subRotors = Array.of(med.rotor, modPivot);
  g.add(rotor);
  g.userData.rotor = rotor;
  g.userData.rotorAxis = "x";

  g.add(med.group, industrial, mod.group);
  g.userData.eraModels = {
    medieval: med.group,
    industrial,
    modern: mod.group,
  };
  g.userData.eraChimneys = {
    medieval: Array.of(),
    industrial: Array.of({ x: 0.02, y: 0.91, z: -0.26, color: "dark" }),
    modern: Array.of(),
  };
  g.userData.chimneys = g.userData.eraChimneys.medieval;
  return 0.86;
}
