import * as THREE from "three";
import { buildMedievalUniversity } from "./stages/medievalUniversity.js";
import { buildFuturisticUniversity } from "./stages/futuristicUniversity.js";

export function buildUniversity(g) {
  const med = buildMedievalUniversity();
  const fut = buildFuturisticUniversity();
  fut.group.visible = false;

  const rotor = new THREE.Group();
  rotor.position.set(0, 0, 0);
  rotor.userData.subRotors = Array.of(med.rotor, fut.rotor);
  g.add(rotor);
  g.userData.rotor = rotor;
  g.userData.rotorAxis = "y";

  g.add(med.group, fut.group);
  g.userData.eraModels = {
    medieval: med.group,
    futuristic: fut.group,
  };

  return 1.32;
}
