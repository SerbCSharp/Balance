import { buildMedievalGrainFarm } from "./stages/medievalGrainFarm.js";
import { buildRenaissanceGrainFarm } from "./stages/renaissanceGrainFarm.js";
import { buildMechanizedGrainFarm } from "./stages/mechanizedGrainFarm.js";

export function buildGrainFarm(g) {
  const medieval = buildMedievalGrainFarm();
  const industrial = buildRenaissanceGrainFarm();
  const modern = buildMechanizedGrainFarm();
  industrial.visible = false;
  modern.visible = false;

  g.add(medieval, industrial, modern);
  g.userData.eraModels = {
    medieval,
    industrial,
    modern,
  };
  return 0.65;
}
