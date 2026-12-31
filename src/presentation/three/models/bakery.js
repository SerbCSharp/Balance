import { buildMedievalBakery } from "./stages/medievalBakery.js";
import { buildGuildBakery } from "./stages/guildBakery.js";
import { buildIndustrialBakery } from "./stages/industrialBakery.js";

export function buildBakery(g) {
  const medieval = buildMedievalBakery();
  const ind = buildGuildBakery();
  const modern = buildIndustrialBakery();
  ind.group.visible = false;
  modern.visible = false;

  g.add(medieval, ind.group, modern);
  g.userData.rotor = ind.rotor;
  g.userData.rotorAxis = "y";
  g.userData.eraModels = {
    medieval,
    industrial: ind.group,
    modern,
  };
  g.userData.eraChimneys = {
    medieval: Array.of({ x: 0.26, y: 0.89, z: -0.14, color: "light" }),
    industrial: Array.of({ x: 0.25, y: 1.03, z: -0.24, color: "light" }),
    modern: Array.of(),
  };
  g.userData.eraSparks = {
    medieval: Array.of(),
    industrial: Array.of(),
    modern: Array.of(),
  };
  g.userData.chimneys = g.userData.eraChimneys.medieval;
  g.userData.sparks = g.userData.eraSparks.medieval;
  return 0.96;
}
