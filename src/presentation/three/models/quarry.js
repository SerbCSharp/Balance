import * as THREE from "three";
import { buildMedievalQuarry } from "./stages/medievalQuarry.js";
import { buildMarbleQuarry } from "./stages/marbleQuarry.js";
import { buildSteamQuarry } from "./stages/steamQuarry.js";
import { buildMechanizedQuarry } from "./stages/mechanizedQuarry.js";

export function buildQuarry(g) {
  const med = buildMedievalQuarry();
  const ren = buildMarbleQuarry();
  const ind = buildSteamQuarry();
  const modern = buildMechanizedQuarry();
  ren.group.visible = false;
  ind.group.visible = false;
  modern.visible = false;

  const rotor = new THREE.Group();
  rotor.position.set(0, 0, 0);
  rotor.userData.subRotors = Array.of(med.rotor, ren.rotor, ind.rotor);
  g.add(rotor);
  g.userData.rotor = rotor;
  g.userData.rotorAxis = "x";

  g.add(med.group, ren.group, ind.group, modern);
  g.userData.eraModels = {
    medieval: med.group,
    renaissance: ren.group,
    industrial: ind.group,
    modern,
  };
  g.userData.eraChimneys = {
    medieval: Array.of(),
    renaissance: Array.of(),
    industrial: Array.of({
      x: 0.145,
      y: 0.72,
      z: -0.065,
      color: "dark",
      scale: 0.65,
    }),
    modern: Array.of(),
  };
  g.userData.chimneys = g.userData.eraChimneys.medieval;
  return 0.94;
}
