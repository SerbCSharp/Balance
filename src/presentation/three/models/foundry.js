import { buildRenaissanceFoundry } from "./stages/renaissanceFoundry.js";
import { buildIndustrialFoundry } from "./stages/industrialFoundry.js";
import { buildInductionFoundry } from "./stages/inductionFoundry.js";

export function buildFoundry(g) {
  const med = buildRenaissanceFoundry();
  const industrial = buildIndustrialFoundry();
  const modern = buildInductionFoundry();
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
    medieval: Array.of({ x: -0.17, y: 0.91, z: -0.21, color: "dark" }),
    industrial: Array.of({ x: 0.28, y: 1.05, z: -0.18, color: "dark" }),
    modern: Array.of(),
  };
  g.userData.eraSparks = {
    medieval: Array.of(
      { x: -0.17, y: 0.12, z: -0.02, spread: 0.035, height: 0.2 },
      { x: -0.17, y: 0.2, z: 0.23, spread: 0.03, height: 0.18 },
    ),
    industrial: Array.of(
      { x: 0.28, y: 1.04, z: -0.18, spread: 0.04, height: 0.24 },
      { x: -0.02, y: 0.22, z: 0.25, spread: 0.04, height: 0.22 },
    ),
    modern: Array.of(),
  };
  g.userData.chimneys = g.userData.eraChimneys.medieval;
  g.userData.sparks = g.userData.eraSparks.medieval;
  return 1.14;
}
