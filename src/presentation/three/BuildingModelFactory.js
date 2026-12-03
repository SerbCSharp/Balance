import { RoadModel } from "./models/RoadModel.js";
import { WarehouseModel } from "./models/WarehouseModel.js";
import { MarketModel } from "./models/MarketModel.js";
import { HouseModel } from "./models/HouseModel.js";
import { FarmModel } from "./models/FarmModel.js";
import { MillModel } from "./models/MillModel.js";
import { BakeryModel } from "./models/BakeryModel.js";
import { UniversityModel } from "./models/UniversityModel.js";
import { ClayPitModel } from "./models/ClayPitModel.js";
import { BrickworksModel } from "./models/BrickworksModel.js";
import { IronMineModel } from "./models/IronMineModel.js";
import { CoalMineModel } from "./models/CoalMineModel.js";
import { SmithyModel } from "./models/SmithyModel.js";
import { TextileFarmModel } from "./models/TextileFarmModel.js";
import { WeavingMillModel } from "./models/WeavingMillModel.js";

const MODELS = {
  ROAD: RoadModel,
  WAREHOUSE: WarehouseModel,
  MARKET: MarketModel,
  HOUSE: HouseModel,
  FARM: FarmModel,
  MILL: MillModel,
  BAKERY: BakeryModel,
  UNIVERSITY: UniversityModel,
  CLAY_PIT: ClayPitModel,
  BRICKWORKS: BrickworksModel,
  IRON_MINE: IronMineModel,
  COAL_MINE: CoalMineModel,
  SMITHY: SmithyModel,
  TEXTILE_FARM: TextileFarmModel,
  WEAVING_MILL: WeavingMillModel,
};

export class BuildingModelFactory {
  static create(type, tier = 1) {
    return MODELS[type].create(tier);
  }
}

