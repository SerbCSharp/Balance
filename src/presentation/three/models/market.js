import { buildMarketSquare } from "./stages/marketSquare.js";
import { buildMarketLoggia } from "./stages/marketLoggia.js";
import { buildCoveredMarketHall } from "./stages/coveredMarketHall.js";
import { buildShoppingCenter } from "./stages/shoppingCenter.js";

export function buildMarket(g) {
  const medieval = buildMarketSquare();
  const renaissance = buildMarketLoggia();
  const industrial = buildCoveredMarketHall();
  const modern = buildShoppingCenter();

  renaissance.visible = false;
  industrial.visible = false;
  modern.visible = false;

  g.add(medieval, renaissance, industrial, modern);
  g.userData.eraModels = {
    medieval,
    renaissance,
    industrial,
    modern,
  };
  return 0.78;
}
