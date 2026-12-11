import { buildCoalMine } from "../models/coalMine.js";
import { buildCokingPlant } from "../models/cokingPlant.js";
import { buildCokeBlastFurnace } from "../models/cokeBlastFurnace.js";
import { buildSteamEngineWorks } from "../models/steamEngineWorks.js";
import { buildSteamSawmill } from "../models/steamSawmill.js";
import { buildSteelworks } from "../models/steelworks.js";
import { buildChemicalPlant } from "../models/chemicalPlant.js";
import { buildFertilizerFactory } from "../models/fertilizerFactory.js";

export const ERA3_MODEL_BUILDERS = {
  coal_mine: buildCoalMine,
  coking_plant: buildCokingPlant,
  coke_blast_furnace: buildCokeBlastFurnace,
  steam_engine_works: buildSteamEngineWorks,
  steam_sawmill: buildSteamSawmill,
  steelworks: buildSteelworks,
  chemical_plant: buildChemicalPlant,
  fertilizer_factory: buildFertilizerFactory,
};
