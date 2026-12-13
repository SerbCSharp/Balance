import { buildWindmill } from "../models/windmill.js";
import { buildBlastFurnace } from "../models/blastFurnace.js";
import { buildFineryForge } from "../models/fineryForge.js";
import { buildFoundry } from "../models/foundry.js";
import { buildFullingMill } from "../models/fullingMill.js";
import { buildWeaverManufactory } from "../models/weaverManufactory.js";
import { buildCottonMill } from "../models/cottonMill.js";
import { buildPaperMill } from "../models/paperMill.js";
import { buildPrintingPress } from "../models/printingPress.js";
import { buildUniversity } from "../models/university.js";
import { buildSandQuarry } from "../models/sandQuarry.js";
import { buildGlassworks } from "../models/glassworks.js";
import { buildOptician } from "../models/optician.js";
import { buildSaltpeterWorks } from "../models/saltpeterWorks.js";
import { buildSulfurMine } from "../models/sulfurMine.js";
import { buildPowderMill } from "../models/powderMill.js";

export const ERA2_MODEL_BUILDERS = {
  windmill: buildWindmill,
  blast_furnace: buildBlastFurnace,
  finery_forge: buildFineryForge,
  foundry: buildFoundry,
  fulling_mill: buildFullingMill,
  weaver_manufactory: buildWeaverManufactory,
  cotton_mill: buildCottonMill,
  paper_mill: buildPaperMill,
  printing_press: buildPrintingPress,
  university: buildUniversity,
  sand_quarry: buildSandQuarry,
  glassworks: buildGlassworks,
  optician: buildOptician,
  saltpeter_works: buildSaltpeterWorks,
  sulfur_mine: buildSulfurMine,
  powder_mill: buildPowderMill,
};
