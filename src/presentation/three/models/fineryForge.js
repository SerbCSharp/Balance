import { buildRenaissanceFineryForge } from "./stages/renaissanceFineryForge.js";
import { buildPuddlingForge } from "./stages/puddlingForge.js";
import { buildHydrogenReductionUnit } from "./stages/hydrogenReductionUnit.js";

export function buildFineryForge(g) {
  const med = buildRenaissanceFineryForge();
  const industrial = buildPuddlingForge();
  const modern = buildHydrogenReductionUnit();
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
    medieval: Array.of({ x: 0.21, y: 0.86, z: -0.19, color: "dark" }),
    industrial: Array.of({ x: 0.34, y: 1.0, z: -0.24, color: "dark" }),
    modern: Array.of(),
  };
  g.userData.eraSparks = {
    medieval: Array.of(
      { x: -0.03, y: 0.19, z: 0.065, spread: 0.035, height: 0.2 },
      { x: 0.21, y: 0.14, z: -0.07, spread: 0.03, height: 0.18 },
    ),
    industrial: Array.of(),
    modern: Array.of(),
  };
  g.userData.chimneys = g.userData.eraChimneys.medieval;
  g.userData.sparks = g.userData.eraSparks.medieval;
  return 1.04;
}
