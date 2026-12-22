import { CLUSTER_RADIUS } from "../../domain/services/clusterRules.js";
import { getBuildingKind } from "../../domain/services/buildingKind.js";
import { checkBuildingTilePlacement } from "../../domain/services/buildingPlacementRules.js";
import { MoveBuildingCommand } from "../../application/commands/MoveBuildingCommand.js";
import { findNearestWithinRadius } from "../../domain/services/spatialQuery.js";

function resolveRadiusHighlightColor(cfg) {
  const kind = getBuildingKind(cfg);
  if (cfg?.isDroneHub) return 0x06b6d4;
  if (kind === "market") return 0x38bdf8;
  if (kind === "storage") return 0xf59e0b;
  return 0x4ade80;
}

function findMatchingTiles(grid, predicate) {
  const tiles = Array.of();
  for (let y = 1; y < grid.height - 1; y++) {
    for (let x = 1; x < grid.width - 1; x++) {
      const tile = grid.tiles[y][x];
      if (predicate(tile, x, y)) {
        tiles.push({ x, y });
      }
    }
  }
  return tiles;
}

function findCoveringDroneHub(gameState, x, y, excludeBuildingId = null) {
  if (x === null || y === null) return null;
  const shutdownThreshold =
    gameState.balanceConfig.maintenance?.shutdownThreshold ?? 25;

  const hit = findNearestWithinRadius(
    gameState.getWarehouses(),
    x,
    y,
    (w) => gameState.getBuildingServiceRadius(w),
    (w) =>
      w.id !== excludeBuildingId &&
      Boolean(w.config?.isDroneHub) &&
      w.condition >= shutdownThreshold,
  );

  return hit ? hit.item : null;
}

function resolveBuildingPlacementOverlay(
  gameState,
  buildingType,
  cfg,
  hoverX,
  hoverY,
  movingBuildingId = null,
) {
  if (!cfg) return null;
  const grid = gameState.grid;
  const kind = getBuildingKind(cfg);

  const isTileAvailable = (tile) =>
    tile.buildingId === null ||
    (movingBuildingId !== null && tile.buildingId === movingBuildingId);

  if (cfg.requiresBeach) {
    return {
      type: "tiles",
      color: 0x38bdf8,
      tiles: findMatchingTiles(
        grid,
        (tile, x, y) =>
          tile.isBeach &&
          (movingBuildingId
            ? MoveBuildingCommand.canMoveTo(gameState, movingBuildingId, x, y)
                .ok
            : checkBuildingTilePlacement(grid, cfg, x, y).ok),
      ),
    };
  }

  if (cfg.requiresDeposit) {
    return {
      type: "tiles",
      color: 0xfacc15,
      tiles: findMatchingTiles(
        grid,
        (tile) =>
          tile.isLand &&
          isTileAvailable(tile) &&
          tile.deposit === cfg.requiresDeposit,
      ),
    };
  }

  if (cfg.preferDeposit) {
    return {
      type: "tiles",
      color: 0x4ade80,
      tiles: findMatchingTiles(
        grid,
        (tile) =>
          tile.isLand &&
          isTileAvailable(tile) &&
          tile.deposit === cfg.preferDeposit,
      ),
    };
  }

  if (cfg.preferForest) {
    return {
      type: "tiles",
      color: 0x4ade80,
      tiles: findMatchingTiles(
        grid,
        (tile) => tile.isLand && isTileAvailable(tile) && tile.isForest,
      ),
    };
  }

  if (kind === "market" || kind === "storage" || cfg.serviceRadius) {
    return {
      type: "circle",
      x: hoverX,
      y: hoverY,
      radius: gameState.getBuildingServiceRadius(buildingType, cfg),
      color: resolveRadiusHighlightColor(cfg),
    };
  }

  if (hoverX !== null && hoverY !== null) {
    const supplier = gameState.findNearbySupplier(
      cfg,
      hoverX,
      hoverY,
      movingBuildingId,
    );
    if (supplier) {
      return {
        type: "circle",
        x: supplier.x,
        y: supplier.y,
        radius: CLUSTER_RADIUS,
        color: 0x4ade80,
      };
    }

    if (kind !== "residential") {
      const droneHub = findCoveringDroneHub(
        gameState,
        hoverX,
        hoverY,
        movingBuildingId,
      );
      if (droneHub) {
        return {
          type: "circle",
          x: droneHub.x,
          y: droneHub.y,
          radius: gameState.getBuildingServiceRadius(droneHub),
          color: 0x06b6d4,
        };
      }
    }
  }

  return null;
}

export function resolveHighlightOverlay(
  gameState,
  { currentTool, hoverX, hoverY, inspectedBuildingId },
) {
  if (currentTool?.mode === "BUILDING") {
    const cfg = gameState.balanceConfig.buildings[currentTool.id];
    return resolveBuildingPlacementOverlay(
      gameState,
      currentTool.id,
      cfg,
      hoverX,
      hoverY,
      null,
    );
  }

  if (currentTool?.mode === "MOVE" && currentTool.movingBuildingId) {
    const moving = gameState.buildings.get(currentTool.movingBuildingId);
    if (moving) {
      return resolveBuildingPlacementOverlay(
        gameState,
        moving.type,
        moving.config,
        hoverX,
        hoverY,
        moving.id,
      );
    }
  }

  if (inspectedBuildingId) {
    const inspected = gameState.buildings.get(inspectedBuildingId);
    if (
      inspected &&
      (inspected.kind === "market" ||
        inspected.kind === "storage" ||
        inspected.config?.serviceRadius)
    ) {
      return {
        type: "circle",
        x: inspected.x,
        y: inspected.y,
        radius: gameState.getBuildingServiceRadius(inspected),
        color: resolveRadiusHighlightColor(inspected.config),
      };
    }
  }

  return null;
}
