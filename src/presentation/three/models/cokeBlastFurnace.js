import { buildIndustrialCokeBlastFurnace } from "./stages/industrialCokeBlastFurnace.js";
import { buildHydrogenShaftFurnace } from "./stages/hydrogenShaftFurnace.js";

export function buildCokeBlastFurnace(g) {
  const industrial = buildIndustrialCokeBlastFurnace();
  const futuristic = buildHydrogenShaftFurnace();
  futuristic.visible = false;

  g.add(industrial, futuristic);
  g.userData.eraModels = {
    medieval: industrial,
    industrial,
    modern: industrial,
    futuristic,
  };
  g.userData.eraChimneys = {
    medieval: Array.of({ x: -0.18, y: 1.26, z: -0.14, color: "dark" }),
    industrial: Array.of({ x: -0.18, y: 1.26, z: -0.14, color: "dark" }),
    modern: Array.of({ x: -0.18, y: 1.26, z: -0.14, color: "dark" }),
    futuristic: Array.of(),
  };
  g.userData.chimneys = g.userData.eraChimneys.industrial;

  return 1.32;
}
