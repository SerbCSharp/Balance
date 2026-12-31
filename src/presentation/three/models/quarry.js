import * as THREE from "three";
import { buildMedievalQuarry } from "./stages/medievalQuarry.js";
import { buildMarbleQuarry } from "./stages/marbleQuarry.js";
import { buildMechanizedQuarry } from "./stages/mechanizedQuarry.js";

export function buildQuarry(g) {
  const med = buildMedievalQuarry();
  const ind = buildMarbleQuarry();
  const modern = buildMechanizedQuarry();
  ind.group.visible = false;
  modern.visible = false;

  const rotor = new THREE.Group();
  rotor.position.set(0, 0, 0);
  rotor.userData.subRotors = Array.of(med.rotor, ind.rotor);
  g.add(rotor);
  g.userData.rotor = rotor;
  g.userData.rotorAxis = "x";

  g.add(med.group, ind.group, modern);
  g.userData.eraModels = {
    medieval: med.group,
    industrial: ind.group,
    modern,
  };
  return 0.94;
}
