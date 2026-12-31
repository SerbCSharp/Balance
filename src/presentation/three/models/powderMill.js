import { buildMedievalPowderMill } from "./stages/medievalPowderMill.js";
import { buildIndustrialPowderMill } from "./stages/industrialPowderMill.js";
import { buildModernPowderMill } from "./stages/modernPowderMill.js";

export function buildPowderMill(g) {
  const med = buildMedievalPowderMill();
  const industrial = buildIndustrialPowderMill();
  const modern = buildModernPowderMill();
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
    industrial: Array.of(),
    modern: Array.of(),
  };
  g.userData.chimneys = g.userData.eraChimneys.medieval;
  return 0.96;
}
