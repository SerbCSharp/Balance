import { buildMedievalGlassworks } from "./stages/medievalGlassworks.js";
import { buildIndustrialGlassworks } from "./stages/industrialGlassworks.js";
import { buildModernGlassworks } from "./stages/modernGlassworks.js";

export function buildGlassworks(g) {
  const med = buildMedievalGlassworks();
  const industrial = buildIndustrialGlassworks();
  const modern = buildModernGlassworks();
  industrial.visible = false;
  modern.visible = false;

  g.add(med.group, industrial, modern);
  g.userData.rotor = med.rotor;
  g.userData.rotorAxis = "z";
  g.userData.eraModels = {
    medieval: med.group,
    industrial,
    modern,
  };
  g.userData.eraChimneys = {
    medieval: Array.of({ x: 0.25, y: 0.94, z: -0.17, color: "dark" }),
    industrial: Array.of({ x: 0.35, y: 1.02, z: -0.34, color: "dark" }),
    modern: Array.of(),
  };
  g.userData.eraSparks = {
    medieval: Array.of({
      x: 0.25,
      y: 0.16,
      z: 0.01,
      spread: 0.035,
      height: 0.24,
    }),
    industrial: Array.of(
      { x: -0.27, y: 0.22, z: 0.11, spread: 0.035, height: 0.2 },
      { x: -0.07, y: 0.22, z: 0.11, spread: 0.035, height: 0.2 },
    ),
    modern: Array.of(),
  };
  g.userData.chimneys = g.userData.eraChimneys.medieval;
  g.userData.sparks = g.userData.eraSparks.medieval;
  return 0.98;
}
