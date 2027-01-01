import * as THREE from "three";
import { buildMedievalPowderMill } from "./stages/medievalPowderMill.js";
import { buildIndustrialPowderMill } from "./stages/industrialPowderMill.js";
import { buildModernPowderMill } from "./stages/modernPowderMill.js";

export function buildPowderMill(g) {
  const med = buildMedievalPowderMill();
  const ind = buildIndustrialPowderMill();
  const modern = buildModernPowderMill();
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
    medieval: Array.of(),
    industrial: Array.of(),
    modern: Array.of(),
  };
  g.userData.chimneys = g.userData.eraChimneys.medieval;
  return 0.96;
}
