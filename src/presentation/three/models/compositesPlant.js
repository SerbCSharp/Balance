import { buildModernCompositesPlant } from "./stages/modernCompositesPlant.js";
import { buildAirCarbonCompositesPlant } from "./stages/airCarbonCompositesPlant.js";

export function buildCompositesPlant(g) {
  const modern = buildModernCompositesPlant();
  const fut = buildAirCarbonCompositesPlant();
  fut.group.visible = false;

  g.add(modern, fut.group);
  g.userData.rotor = fut.rotor;
  g.userData.rotorAxis = "x";
  g.userData.eraModels = {
    medieval: modern,
    industrial: modern,
    modern,
    futuristic: fut.group,
  };
  g.userData.eraChimneys = {
    medieval: Array.of({
      x: 0.35,
      y: 0.68,
      z: -0.3,
      color: "light",
      scale: 0.75,
    }),
    industrial: Array.of({
      x: 0.35,
      y: 0.68,
      z: -0.3,
      color: "light",
      scale: 0.75,
    }),
    modern: Array.of({
      x: 0.35,
      y: 0.68,
      z: -0.3,
      color: "light",
      scale: 0.75,
    }),
    futuristic: Array.of(),
  };
  g.userData.chimneys = g.userData.eraChimneys.modern;

  return 0.84;
}
