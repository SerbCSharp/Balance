import { buildMedievalSaltpeterWorks } from "./stages/medievalSaltpeterWorks.js";
import { buildIndustrialSaltpeterWorks } from "./stages/industrialSaltpeterWorks.js";
import { buildModernSaltpeterWorks } from "./stages/modernSaltpeterWorks.js";

export function buildSaltpeterWorks(g) {
  const med = buildMedievalSaltpeterWorks();
  const industrial = buildIndustrialSaltpeterWorks();
  const modern = buildModernSaltpeterWorks();
  industrial.visible = false;
  modern.visible = false;

  g.add(med, industrial, modern);
  g.userData.eraModels = {
    medieval: med,
    industrial,
    modern,
  };
  g.userData.eraChimneys = {
    medieval: Array.of({ x: -0.04, y: 0.71, z: -0.265, color: "dark" }),
    industrial: Array.of({ x: 0.34, y: 1.0, z: -0.24, color: "dark" }),
    modern: Array.of(),
  };
  g.userData.eraSparks = {
    medieval: Array.of({
      x: -0.04,
      y: 0.11,
      z: -0.07,
      spread: 0.03,
      height: 0.22,
    }),
    industrial: Array.of(),
    modern: Array.of(),
  };
  g.userData.chimneys = g.userData.eraChimneys.medieval;
  g.userData.sparks = g.userData.eraSparks.medieval;
  return 1.04;
}
