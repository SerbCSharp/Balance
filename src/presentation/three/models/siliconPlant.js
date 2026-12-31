import { buildModernSiliconPlant } from "./stages/modernSiliconPlant.js";
import { buildHydrogenSiliconReactor } from "./stages/hydrogenSiliconReactor.js";

export function buildSiliconPlant(g) {
  const modern = buildModernSiliconPlant();
  const fut = buildHydrogenSiliconReactor();
  fut.group.visible = false;

  g.add(modern, fut.group);
  g.userData.rotor = fut.rotor;
  g.userData.rotorAxis = "y";
  g.userData.eraModels = {
    medieval: modern,
    industrial: modern,
    modern,
    futuristic: fut.group,
  };
  g.userData.eraChimneys = {
    medieval: Array.of({
      x: 0.34,
      y: 0.74,
      z: -0.04,
      color: "light",
      scale: 0.75,
    }),
    industrial: Array.of({
      x: 0.34,
      y: 0.74,
      z: -0.04,
      color: "light",
      scale: 0.75,
    }),
    modern: Array.of({
      x: 0.34,
      y: 0.74,
      z: -0.04,
      color: "light",
      scale: 0.75,
    }),
    futuristic: Array.of(),
  };
  g.userData.chimneys = g.userData.eraChimneys.modern;

  return 0.84;
}
