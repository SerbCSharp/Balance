import { buildDataCenter } from "../models/dataCenter.js";
import { buildUraniumMine } from "../models/uraniumMine.js";
import { buildEnrichmentPlant } from "../models/enrichmentPlant.js";
import { buildNuclearPowerPlant } from "../models/nuclearPowerPlant.js";
import { buildCompositesPlant } from "../models/compositesPlant.js";
import { buildRoboticsFactory } from "../models/roboticsFactory.js";
import { buildLithiumMine } from "../models/lithiumMine.js";
import { buildSolarPlant } from "../models/solarPlant.js";
import { buildDroneHub } from "../models/droneHub.js";
import { buildArcology } from "../models/arcology.js";

export const ERA5_MODEL_BUILDERS = {
  data_center: buildDataCenter,
  uranium_mine: buildUraniumMine,
  enrichment_plant: buildEnrichmentPlant,
  nuclear_power_plant: buildNuclearPowerPlant,
  composites_plant: buildCompositesPlant,
  robotics_factory: buildRoboticsFactory,
  lithium_mine: buildLithiumMine,
  solar_plant: buildSolarPlant,
  drone_hub: buildDroneHub,
  eco_arcology: buildArcology,
};
