import { buildMedievalClayPit } from "./stages/medievalClayPit.js";
import { buildMechanizedClayPit } from "./stages/mechanizedClayPit.js";

export function buildClayPit(g) {
  const med = buildMedievalClayPit();
  const modern = buildMechanizedClayPit();
  modern.visible = false;

  g.add(med.group, modern);
  g.userData.rotor = med.rotor;
  g.userData.rotorAxis = "y";
  g.userData.eraModels = {
    medieval: med.group,
    industrial: med.group,
    modern,
  };

  return 0.72;
}
