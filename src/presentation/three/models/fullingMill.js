import { buildMedievalFullingMill } from "./stages/medievalFullingMill.js";
import { buildIndustrialFullingMill } from "./stages/industrialFullingMill.js";
import { buildModernFullingMill } from "./stages/modernFullingMill.js";

export function buildFullingMill(g) {
  const med = buildMedievalFullingMill();
  const industrial = buildIndustrialFullingMill();
  const modern = buildModernFullingMill();
  industrial.visible = false;
  modern.visible = false;

  g.add(med.group, industrial, modern);
  g.userData.rotor = med.rotor;
  g.userData.rotorAxis = "x";
  g.userData.eraModels = {
    medieval: med.group,
    industrial,
    modern,
  };
  g.userData.eraChimneys = {
    medieval: Array.of(),
    industrial: Array.of({ x: 0.34, y: 1.0, z: -0.24, color: "dark" }),
    modern: Array.of(),
  };
  g.userData.chimneys = g.userData.eraChimneys.medieval;
  return 1.08;
}
