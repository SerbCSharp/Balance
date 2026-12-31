import { buildSheepFold } from "./stages/sheepFold.js";
import { buildMerinoSheepfold } from "./stages/merinoSheepfold.js";
import { buildWoolenFarmstead } from "./stages/woolenFarmstead.js";
import { buildLivestockComplex } from "./stages/livestockComplex.js";

export function buildSheepFarm(g) {
  const med = buildSheepFold();
  const ren = buildMerinoSheepfold();
  const industrial = buildWoolenFarmstead();
  const modern = buildLivestockComplex();

  ren.visible = false;
  industrial.visible = false;
  modern.visible = false;

  g.add(med.group, ren, industrial, modern);
  g.userData.rotor = med.rotor;
  g.userData.rotorAxis = "z";
  g.userData.eraModels = {
    medieval: med.group,
    renaissance: ren,
    industrial,
    modern,
  };
  return 0.68;
}
