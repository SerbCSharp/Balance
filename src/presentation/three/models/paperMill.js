import { buildMedievalPaperMill } from "./stages/medievalPaperMill.js";
import { buildIndustrialPaperMill } from "./stages/industrialPaperMill.js";
import { buildModernPaperMill } from "./stages/modernPaperMill.js";

export function buildPaperMill(g) {
  const med = buildMedievalPaperMill();
  const industrial = buildIndustrialPaperMill();
  const modern = buildModernPaperMill();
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
