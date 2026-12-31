import { buildModernOilRefinery } from "./stages/modernOilRefinery.js";
import { buildSyntheticPolymerPlant } from "./stages/syntheticPolymerPlant.js";

export function buildOilRefinery(g) {
  const modern = buildModernOilRefinery();
  const fut = buildSyntheticPolymerPlant();
  fut.group.visible = false;

  g.add(modern, fut.group);
  g.userData.rotor = fut.rotor;
  g.userData.rotorAxis = "z";
  g.userData.eraModels = {
    medieval: modern,
    industrial: modern,
    modern,
    futuristic: fut.group,
  };
  g.userData.eraChimneys = {
    medieval: Array.of({
      x: 0.33,
      y: 1.12,
      z: -0.26,
      color: "dark",
      scale: 0.65,
    }),
    industrial: Array.of({
      x: 0.33,
      y: 1.12,
      z: -0.26,
      color: "dark",
      scale: 0.65,
    }),
    modern: Array.of({
      x: 0.33,
      y: 1.12,
      z: -0.26,
      color: "dark",
      scale: 0.65,
    }),
    futuristic: Array.of(),
  };
  g.userData.chimneys = g.userData.eraChimneys.modern;

  return 1.16;
}
