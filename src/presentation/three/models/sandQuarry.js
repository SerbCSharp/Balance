import * as THREE from "three";
import { buildMedievalSandQuarry } from "./stages/medievalSandQuarry.js";
import { buildIndustrialSandQuarry } from "./stages/industrialSandQuarry.js";
import { buildModernSandQuarry } from "./stages/modernSandQuarry.js";

export function buildSandQuarry(g) {
  const med = buildMedievalSandQuarry();
  const ind = buildIndustrialSandQuarry();
  const modern = buildModernSandQuarry();
  ind.group.visible = false;
  modern.group.visible = false;

  const rotor = new THREE.Group();
  rotor.position.set(0, 0, 0);
  rotor.userData.subRotors = Array.of(med.rotor, ind.rotor, modern.rotor);
  g.add(rotor);
  g.userData.rotor = rotor;
  g.userData.rotorAxis = "x";

  g.add(med.group, ind.group, modern.group);
  g.userData.eraModels = {
    medieval: med.group,
    industrial: ind.group,
    modern: modern.group,
  };
  g.userData.eraChimneys = {
    medieval: Array.of(),
    industrial: Array.of({
      x: 0.28,
      y: 0.65,
      z: -0.15,
      color: "dark",
      scale: 0.6,
    }),
    modern: Array.of(),
  };
  g.userData.chimneys = g.userData.eraChimneys.medieval;
  return 0.86;
}
