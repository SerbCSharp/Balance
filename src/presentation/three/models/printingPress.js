import { buildMedievalPrintingPress } from "./stages/medievalPrintingPress.js";
import { buildIndustrialPrintingPress } from "./stages/industrialPrintingPress.js";
import { buildModernPrintingPress } from "./stages/modernPrintingPress.js";

export function buildPrintingPress(g) {
  const med = buildMedievalPrintingPress();
  const industrial = buildIndustrialPrintingPress();
  const modern = buildModernPrintingPress();
  industrial.visible = false;
  modern.visible = false;
  g.add(med, industrial, modern);
  g.userData.eraModels = {
    medieval: med,
    industrial,
    modern,
  };
  g.userData.eraChimneys = {
    medieval: Array.of({
      x: 0.04,
      y: 0.9,
      z: -0.26,
      color: "light",
      scale: 0.65,
    }),
    industrial: Array.of({ x: 0.34, y: 1.0, z: -0.24, color: "dark" }),
    modern: Array.of(),
  };
  g.userData.chimneys = g.userData.eraChimneys.medieval;
  return 1.04;
}
