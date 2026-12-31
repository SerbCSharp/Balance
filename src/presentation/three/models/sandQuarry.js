import * as THREE from "three";
import { buildMedievalSandQuarry } from "./stages/medievalSandQuarry.js";
import { buildIndustrialSandQuarry } from "./stages/industrialSandQuarry.js";
import { buildModernSandQuarry } from "./stages/modernSandQuarry.js";

export function buildSandQuarry(g) {
  const med = buildMedievalSandQuarry();
  const industrial = buildIndustrialSandQuarry();
  const modern = buildModernSandQuarry();
  industrial.visible = false;
  modern.group.visible = false;

  const rotor = new THREE.Group();
  rotor.position.set(0, 0, 0);
  rotor.userData.subRotors = Array.of(med.rotor, modern.rotor);
  g.add(rotor);
  g.userData.rotor = rotor;
  g.userData.rotorAxis = "x";

  g.add(med.group, industrial, modern.group);
  g.userData.eraModels = {
    medieval: med.group,
    industrial,
    modern: modern.group,
  };
  g.userData.eraChimneys = {
    medieval: Array.of(),
    industrial: Array.of({
      x: 0.33,
      y: 0.66,
      z: -0.18,
      color: "dark",
      scale: 0.65,
    }),
    modern: Array.of(),
  };
  g.userData.chimneys = g.userData.eraChimneys.medieval;
  return 0.86;
}
