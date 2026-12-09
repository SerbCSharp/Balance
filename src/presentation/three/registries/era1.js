import { buildLumberjack } from "../models/lumberjack.js";
import { buildSawPit } from "../models/sawPit.js";
import { buildQuarry } from "../models/quarry.js";
import { buildGrainFarm } from "../models/grainFarm.js";
import { buildWaterMill } from "../models/waterMill.js";
import { buildBakery } from "../models/bakery.js";
import { buildClayPit } from "../models/clayPit.js";
import { buildBrickKiln } from "../models/brickKiln.js";
import { buildCharcoalBurners } from "../models/charcoalBurners.js";
import { buildIronMine } from "../models/ironMine.js";
import { buildBloomery } from "../models/bloomery.js";
import { buildBlacksmith } from "../models/blacksmith.js";
import { buildSheepFarm } from "../models/sheepFarm.js";
import { buildParchmentMaker } from "../models/parchmentMaker.js";
import { buildMonasteryScriptorium } from "../models/monasteryScriptorium.js";
import { buildTradingPier } from "../models/tradingPier.js";

export const ERA1_MODEL_BUILDERS = {
  lumberjack: buildLumberjack,
  saw_pit: buildSawPit,
  quarry: buildQuarry,
  grain_farm: buildGrainFarm,
  water_mill: buildWaterMill,
  bakery: buildBakery,
  clay_pit: buildClayPit,
  brick_kiln: buildBrickKiln,
  charcoal_burners: buildCharcoalBurners,
  iron_mine: buildIronMine,
  bloomery: buildBloomery,
  blacksmith: buildBlacksmith,
  sheep_farm: buildSheepFarm,
  parchment_maker: buildParchmentMaker,
  monastery_scriptorium: buildMonasteryScriptorium,
  trading_pier: buildTradingPier,
};
