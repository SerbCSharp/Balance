import * as THREE from "three";
import { buildWarehouse } from "./models/warehouse.js";
import { buildMarket } from "./models/market.js";
import { buildPeasantHouse } from "./models/peasantHouse.js";
import { buildLumberjack } from "./models/lumberjack.js";
import { buildSawPit } from "./models/sawPit.js";
import { buildQuarry } from "./models/quarry.js";
import { buildGrainFarm } from "./models/grainFarm.js";
import { buildWaterMill } from "./models/waterMill.js";
import { buildBakery } from "./models/bakery.js";
import { buildClayPit } from "./models/clayPit.js";
import { buildBrickKiln } from "./models/brickKiln.js";
import { buildCharcoalBurners } from "./models/charcoalBurners.js";
import { buildIronMine } from "./models/ironMine.js";
import { buildBloomery } from "./models/bloomery.js";
import { buildBlacksmith } from "./models/blacksmith.js";
import { buildSheepFarm } from "./models/sheepFarm.js";
import { buildParchmentMaker } from "./models/parchmentMaker.js";
import { buildMonasteryScriptorium } from "./models/monasteryScriptorium.js";
import { buildTradingPier } from "./models/tradingPier.js";
import {
  buildBurgherHouse,
  buildBlastFurnace,
  buildFineryForge,
  buildFoundry,
  buildFullingMill,
  buildWeaverManufactory,
  buildCottonMill,
  buildPaperMill,
  buildPrintingPress,
  buildUniversity,
  buildSandQuarry,
  buildGlassworks,
  buildOptician,
  buildSaltpeterWorks,
  buildSulfurMine,
  buildPowderMill,
} from "./models/era2Models.js";

const MODEL_BUILDERS = {
  warehouse: buildWarehouse,
  market: buildMarket,
  peasant_house: buildPeasantHouse,
  burgher_house: buildBurgherHouse,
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

export class BuildingMeshFactory {
  static create(type, seed = 0) {
    const group = new THREE.Group();
    const builder = MODEL_BUILDERS[type] || buildPeasantHouse;
    const topHeight = builder(group, seed);

    group.traverse((child) => {
      if (child.isMesh) {
        child.castShadow = true;
        child.receiveShadow = true;
      }
    });

    return { group, topHeight };
  }
}
