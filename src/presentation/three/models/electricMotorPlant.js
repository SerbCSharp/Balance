import { buildModernElectricMotorPlant } from "./stages/modernElectricMotorPlant.js";
import { buildSuperconductingMotorPlant } from "./stages/superconductingMotorPlant.js";

export function buildElectricMotorPlant(g) {
  const modern = buildModernElectricMotorPlant();
  const futuristic = buildSuperconductingMotorPlant();
  futuristic.visible = false;

  g.add(modern, futuristic);
  g.userData.eraModels = {
    medieval: modern,
    industrial: modern,
    modern,
    futuristic,
  };

  return 0.64;
}
