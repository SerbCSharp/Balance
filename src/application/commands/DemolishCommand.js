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
      gameState.markNetworkDirty();
      return { ok: true, removedType: "road" };
    }

    // 2. Снос здания (возврат 50% стоимости постройки + содержимое внутренних буферов)
    if (tile.buildingId) {
      const buildingId = tile.buildingId;
      const building = gameState.buildings.get(buildingId);

      gameState.grid.removeBuilding(x, y);
      gameState.buildings.delete(buildingId);
      gameState.markNetworkDirty();

      if (building) {
        // Возврат 50% стоимости строительства
        for (const [res, qty] of Object.entries(
          building.config.buildCost || {},
        )) {
          const refundQty = Math.floor(qty * 0.5);
          if (refundQty > 0) gameState.storage.add(res, refundQty);
        }

        // Возврат ресурсов из входного/выходного буферов и прилавков рынка
        const buffers = [
          building.inputBuffer,
          building.outputBuffer,
          building.marketStalls,
        ];
        for (const buf of buffers) {
          for (const [res, qty] of Object.entries(buf || {})) {
            if (qty > 0) gameState.storage.add(res, qty);
          }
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
