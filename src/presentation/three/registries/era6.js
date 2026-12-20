import { buildElectrolyzerPlant } from "../models/electrolyzerPlant.js";
import { buildCarbonCapturePlant } from "../models/carbonCapturePlant.js";
import { buildBioResidence } from "../models/bioResidence.js";
import { buildFusionFuelPlant } from "../models/fusionFuelPlant.js";
import { buildFusionReactor } from "../models/fusionReactor.js";
import { buildQuantumFab } from "../models/quantumFab.js";
import { buildOrbitalElevator } from "../models/orbitalElevator.js";

export const ERA6_MODEL_BUILDERS = {
  electrolyzer_plant: buildElectrolyzerPlant,
  carbon_capture_plant: buildCarbonCapturePlant,
  bio_residence: buildBioResidence,
  fusion_fuel_plant: buildFusionFuelPlant,
  fusion_reactor: buildFusionReactor,
  quantum_fab: buildQuantumFab,
  orbital_elevator: buildOrbitalElevator,
};
