import { buildWarehouse } from "../models/warehouse.js";
import { buildMarket } from "../models/market.js";
import { buildPeasantHouse } from "../models/peasantHouse.js";
import { buildBurgherHouse } from "../models/burgherHouse.js";
import { buildTenementHouse } from "../models/tenementHouse.js";

export const BASE_MODEL_BUILDERS = {
  warehouse: buildWarehouse,
  market: buildMarket,
  peasant_house: buildPeasantHouse,
  burgher_house: buildBurgherHouse,
  tenement_house: buildTenementHouse,
};
