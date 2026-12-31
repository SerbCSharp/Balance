import { buildIndustrialSteamSawmill } from "./stages/industrialSteamSawmill.js";
import { buildModernSawmill } from "./stages/modernSawmill.js";

export function buildSteamSawmill(g) {
  const ind = buildIndustrialSteamSawmill();
  const modern = buildModernSawmill();
  modern.visible = false;

  g.add(ind.group, modern);
  g.userData.rotor = ind.rotor;
  g.userData.rotorAxis = "x";
  g.userData.eraModels = {
    medieval: ind.group,
    industrial: ind.group,
    modern,
  };
  g.userData.eraChimneys = {
    medieval: Array.of({ x: 0.32, y: 0.96, z: -0.24, color: "dark" }),
    industrial: Array.of({ x: 0.32, y: 0.96, z: -0.24, color: "dark" }),
    modern: Array.of(),
  };
  g.userData.chimneys = g.userData.eraChimneys.industrial;

  return 1.02;
}
