import { t } from "../../infrastructure/i18n.js";

export class DemolishCommand {
  static execute(gameState, x, y) {
    const tile = gameState.grid.getTile(x, y);
    if (!tile) return { ok: false, error: t("errBadCoords") };

    // 1. Снос дороги
    if (tile.roadType) {
      const roadType = gameState.grid.removeRoad(x, y);
      const refund =
        gameState.balanceConfig.roads[roadType]?.demolishRefund || {};
      for (const [res, qty] of Object.entries(refund)) {
        gameState.storage.add(res, qty);
      }
      gameState.markNetworkDirty();
      return { ok: true, removedType: "road" };
    }

    // 2. Снос здания (возврат доли стоимости постройки + содержимое внутренних буферов)
    if (tile.buildingId) {
      const buildingId = tile.buildingId;
      const building = gameState.buildings.get(buildingId);
      const anchorX = building ? building.x : x;
      const anchorY = building ? building.y : y;
      const footprint = building?.config?.footprint || 1;

      gameState.grid.removeBuilding(anchorX, anchorY, footprint);
      gameState.buildings.delete(buildingId);
      gameState.markNetworkDirty();

      if (building) {
        const refundRatio = gameState.balanceConfig.demolishRefundRatio;
        for (const [res, qty] of Object.entries(
          building.config.buildCost || {},
        )) {
          const refundQty = Math.floor(qty * refundRatio);
          if (refundQty > 0) gameState.storage.add(res, refundQty);
        }

        const buffers = Array.of(
          building.inputBuffer,
          building.outputBuffer,
          building.marketStalls,
          building.stageDelivered,
        );
        for (const buf of buffers) {
          for (const [res, qty] of Object.entries(buf || {})) {
            if (qty > 0) gameState.storage.add(res, qty);
          }
        }

        if (building.kind === "storage") {
          gameState.syncWarehouseCount();
        }
      }
      return { ok: true, removedType: "building" };
    }

    return { ok: false, error: t("errNothingDemolish") };
  }
}
