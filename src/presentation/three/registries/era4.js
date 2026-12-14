import { buildCoalPowerPlant } from "../models/coalPowerPlant.js";
import { buildElectricMotorPlant } from "../models/electricMotorPlant.js";
import { buildOilWell } from "../models/oilWell.js";
import { buildOilRefinery } from "../models/oilRefinery.js";
import { buildTruckDepot } from "../models/truckDepot.js";
import { buildSiliconPlant } from "../models/siliconPlant.js";
import { buildMicrochipFab } from "../models/microchipFab.js";

export const ERA4_MODEL_BUILDERS = {
  coal_power_plant: buildCoalPowerPlant,
  electric_motor_plant: buildElectricMotorPlant,
  oil_well: buildOilWell,
  oil_refinery: buildOilRefinery,
  truck_depot: buildTruckDepot,
  silicon_plant: buildSiliconPlant,
  microchip_fab: buildMicrochipFab,
};

