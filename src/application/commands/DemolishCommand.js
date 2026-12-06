export class DemolishCommand {
  static execute(gameState, x, y) {
    const tile = gameState.grid.getTile(x, y);
    if (!tile) return { ok: false, error: "Неверные координаты" };

    // 1. Снос дороги
    if (tile.roadType) {
      const roadType = gameState.grid.removeRoad(x, y);
      const refund =
        gameState.balanceConfig.roads[roadType]?.demolishRefund || {};
      for (const [res, qty] of Object.entries(refund)) {
        gameState.storage.add(res, qty);
      }
      return { ok: true, removedType: "road" };
    }

    // 2. Снос здания (возврат 50% от стоимости постройки)
    if (tile.buildingId) {
      const buildingId = tile.buildingId;
      const building = gameState.buildings.get(buildingId);

      gameState.grid.removeBuilding(x, y);
      gameState.buildings.delete(buildingId);

      if (building) {
        for (const [res, qty] of Object.entries(
          building.config.buildCost || {},
        )) {
          const refundQty = Math.floor(qty * 0.5);
          if (refundQty > 0) gameState.storage.add(res, refundQty);
        }
        if (building.config.isStorage) {
          gameState.syncWarehouseCount();
        }
      }
      return { ok: true, removedType: "building" };
    }

    return { ok: false, error: "На клетке нечего сносить" };
  }
}
