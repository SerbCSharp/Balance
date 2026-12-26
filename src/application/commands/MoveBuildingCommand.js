import {
  checkBuildingTilePlacement,
  resolveBuildingRotation,
} from "../../domain/services/buildingPlacementRules.js";

export class MoveBuildingCommand {
  static canMoveTo(gameState, buildingId, targetX, targetY) {
    const building = gameState.buildings.get(buildingId);
    if (!building || building.kind === "monument") {
      return { ok: false, errorKey: "errBuildingNotFound" };
    }

    const footprint = building.config?.footprint || 1;
    const oldX = building.x;
    const oldY = building.y;

    gameState.grid.removeBuilding(oldX, oldY, footprint);
    try {
      return checkBuildingTilePlacement(
        gameState.grid,
        building.config,
        targetX,
        targetY,
      );
    } finally {
      gameState.grid.placeBuilding(oldX, oldY, building.id, footprint);
    }
  }

  static execute(gameState, buildingId, targetX, targetY, rotation = null) {
    const building = gameState.buildings.get(buildingId);
    if (!building || building.kind === "monument") {
      return { ok: false, errorKey: "errBuildingNotFound" };
    }

    const check = this.canMoveTo(gameState, buildingId, targetX, targetY);
    if (!check.ok) return check;

    const footprint = building.config?.footprint || 1;
    const desiredRot = rotation !== null ? rotation : building.rotation;
    const finalRotation = resolveBuildingRotation(
      gameState.grid,
      building.config,
      targetX,
      targetY,
      desiredRot,
    );

    gameState.grid.removeBuilding(building.x, building.y, footprint);
    building.x = targetX;
    building.y = targetY;
    building.rotation = finalRotation;
    building.cachedDeliveryTime = null;
    building.cachedDeliveryPath = null;
    gameState.grid.placeBuilding(targetX, targetY, building.id, footprint);

    this.#cancelActiveDeliveries(gameState, building.id);
    gameState.markNetworkDirty();

    return { ok: true, building };
  }

  static #cancelActiveDeliveries(gameState, buildingId) {
    const remaining = Array.of();
    for (const d of gameState.deliveries) {
      if (d.targetBuildingId !== buildingId) {
        remaining.push(d);
        continue;
      }
      if (d.direction === "FROM_STORAGE") {
        gameState.storage.add(d.resourceId, d.amount);
      } else if (d.direction === "TO_STORAGE") {
        const b = gameState.buildings.get(buildingId);
        if (b && b.outputBuffer) {
          b.outputBuffer[d.resourceId] =
            (b.outputBuffer[d.resourceId] || 0) + d.amount;
        }
      }
    }
    gameState.deliveries = remaining;
  }
}
