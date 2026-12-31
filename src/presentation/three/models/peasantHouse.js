import { buildPeasantHomestead } from "./stages/peasantHomestead.js";
import { buildYeomanHomestead } from "./stages/yeomanHomestead.js";

export function buildPeasantHouse(g, seed = 0) {
  const medieval = buildPeasantHomestead(seed);
  const ren = buildYeomanHomestead(seed);
  ren.group.visible = false;

  g.add(medieval, ren.group);
  g.userData.eraModels = {
    medieval,
    industrial: ren.group,
  };
  g.userData.eraChimneys = {
    medieval: Array.of(),
    industrial: ren.chimneys,
  };
  g.userData.chimneys = g.userData.eraChimneys.medieval;
  return 0.84;
}
