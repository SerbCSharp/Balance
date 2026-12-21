import { findNearestToFootprint } from "./spatialQuery.js";

export class DeliveryRouteResolver {
  static rebuildCache(gameState, pathfinder, buildings, warehouses) {
    const shutdownThreshold =
      gameState.balanceConfig.maintenance?.shutdownThreshold ?? 25;
    const droneHubs = warehouses.filter(
      (w) => w.config.isDroneHub && w.condition >= shutdownThreshold,
    );
    const speedMult = gameState.cartSpeedMultiplier || 1.0;
    const droneSpeed =
      (gameState.balanceConfig.baseCartSpeed || 1.4) * 2.1 * speedMult;

    const globalField =
      warehouses.length > 0
        ? pathfinder.buildWarehouseField(warehouses)
        : null;

    for (const b of buildings) {
      const footprint = b.config?.footprint || 1;
      const footprintTiles = gameState.grid.getFootprintTiles(
        b.x,
        b.y,
        footprint,
      );

      b.hasRoadAccess = gameState.grid.hasRoadAccess(b.x, b.y, footprint);
      b.isDroneDelivery = false;

      if (
        b.kind === "storage" ||
        b.kind === "residential" ||
        warehouses.length === 0
      ) {
        b.cachedDeliveryTime = null;
        b.cachedDeliveryPath = null;
        continue;
      }

      const droneRoute = this.#findBestDroneRoute(
        gameState,
        b,
        footprintTiles,
        droneHubs,
        droneSpeed,
      );
      const roadRoute = b.hasRoadAccess
        ? this.#findBestRoadRoute(
            gameState,
            pathfinder,
            footprintTiles,
            warehouses,
            globalField,
          )
        : null;

      const droneTime = droneRoute ? droneRoute.time : Infinity;
      const roadTime = roadRoute ? roadRoute.time : Infinity;

      if (droneTime <= roadTime && droneRoute) {
        b.hasRoadAccess = true;
        b.isDroneDelivery = true;
        b.cachedDeliveryTime = droneRoute.time;
        b.cachedDeliveryPath = droneRoute.path;
      } else if (roadRoute) {
        b.isDroneDelivery = false;
        b.cachedDeliveryTime = roadRoute.time;
        b.cachedDeliveryPath = roadRoute.path;
      } else {
        b.cachedDeliveryTime = null;
        b.cachedDeliveryPath = null;
      }
    }
  }

  static #findBestDroneRoute(
    gameState,
    building,
    footprintTiles,
    droneHubs,
    droneSpeed,
  ) {
    const hit = findNearestToFootprint(
      droneHubs,
      footprintTiles,
      (hub) => gameState.getBuildingServiceRadius(hub),
      (hub) => hub.id !== building.id,
    );

    if (!hit) return null;

    return {
      time: Math.max(0.4, hit.dist / droneSpeed),
      path: Array.of(
        { x: hit.anchor.x, y: hit.anchor.y },
        { x: hit.item.x, y: hit.item.y },
      ),
    };
  }

  static #findBestRoadRoute(
    gameState,
    pathfinder,
    footprintTiles,
    warehouses,
    globalField,
  ) {
    const warehousesInRange = warehouses.filter((w) => {
      const radius = gameState.getBuildingServiceRadius(w);
      return footprintTiles.some(
        (pt) => Math.hypot(pt.x - w.x, pt.y - w.y) <= radius,
      );
    });

    if (warehousesInRange.length === 0) return null;

    const allowedSet = new Set(warehousesInRange);
    let bestRoute = null;

    for (const pt of footprintTiles) {
      let candidate = pathfinder.resolveRouteFromField(
        globalField,
        pt.x,
        pt.y,
        allowedSet,
      );
      if (!candidate && warehousesInRange.length < warehouses.length) {
        candidate = pathfinder.findFastestDeliveryRoute(
          pt.x,
          pt.y,
          warehousesInRange,
        );
      }
      if (candidate && (!bestRoute || candidate.time < bestRoute.time)) {
        bestRoute = candidate;
      }
    }

    return bestRoute;
  }
}
