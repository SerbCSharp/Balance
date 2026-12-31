import { buildMedievalBrickKiln } from "./stages/medievalBrickKiln.js";
import { buildTwinHearthBrickworks } from "./stages/twinHearthBrickworks.js";
import { buildTunnelBrickKiln } from "./stages/tunnelBrickKiln.js";

export function buildBrickKiln(g) {
  const med = buildMedievalBrickKiln();
  const industrial = buildTwinHearthBrickworks();
  const modern = buildTunnelBrickKiln();
  industrial.visible = false;
  modern.visible = false;

  g.add(med, industrial, modern);
  g.userData.eraModels = {
    medieval: med,
    industrial,
    modern,
  };
  g.userData.eraChimneys = {
    medieval: Array.of({ x: -0.14, y: 0.52, z: -0.15, color: "dark" }),
    industrial: Array.of({ x: -0.14, y: 1.12, z: -0.21, color: "dark" }),
    modern: Array.of({ x: 0.28, y: 1.02, z: -0.22, color: "light" }),
  };
  g.userData.eraSparks = {
    medieval: Array.of(),
    industrial: Array.of(
      { x: -0.258, y: 0.15, z: 0.06, spread: 0.04, height: 0.28 },
      { x: -0.022, y: 0.15, z: 0.06, spread: 0.04, height: 0.28 },
    ),
    modern: Array.of(),
  };
  g.userData.chimneys = g.userData.eraChimneys.medieval;
  g.userData.sparks = g.userData.eraSparks.medieval;
  return 1.14;
}
