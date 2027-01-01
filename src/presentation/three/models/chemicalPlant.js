import { buildIndustrialChemicalPlant } from "./stages/industrialChemicalPlant.js";
import { buildModernChemicalPlant } from "./stages/modernChemicalPlant.js";

export function buildChemicalPlant(g) {
  const industrial = buildIndustrialChemicalPlant();
  const modern = buildModernChemicalPlant();
  modern.group.visible = false;

  g.add(industrial, modern.group);
  g.userData.rotor = modern.rotor;
  g.userData.rotorAxis = "y";
  g.userData.eraModels = {
    medieval: industrial,
    industrial,
    modern: modern.group,
  };
  g.userData.eraChimneys = {
    medieval: Array.of({ x: -0.36, y: 1.0, z: -0.34, color: "dark" }),
    industrial: Array.of({ x: -0.36, y: 1.0, z: -0.34, color: "dark" }),
    modern: Array.of(),
  };
  g.userData.chimneys = g.userData.eraChimneys.industrial;

  return 1.08;
}
