import * as THREE from "three";
import { buildSawPitMedieval } from "./stages/sawPitMedieval.js";
import { buildWaterSawmill } from "./stages/waterSawmill.js";

export function buildSawPit(g) {
  const med = buildSawPitMedieval();
  const ren = buildWaterSawmill();
  ren.group.visible = false;

  const rotor = new THREE.Group();
  rotor.position.set(0, 0, 0);
  rotor.userData.subRotors = Array.of(med.rotor, ren.rotor);
  g.add(rotor);
  g.userData.rotor = rotor;
  g.userData.rotorAxis = "x";

  g.add(med.group, ren.group);
  g.userData.eraModels = {
    medieval: med.group,
    renaissance: ren.group,
  };
  return 0.82;
}
