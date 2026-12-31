import { buildRenaissanceCottonMill } from "./stages/renaissanceCottonMill.js";
import { buildIndustrialCottonMill } from "./stages/industrialCottonMill.js";
import { buildModernCottonMill } from "./stages/modernCottonMill.js";

export function buildCottonMill(g) {
  const med = buildRenaissanceCottonMill();
  const industrial = buildIndustrialCottonMill();
  const modern = buildModernCottonMill();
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
  return 1.04;
}
