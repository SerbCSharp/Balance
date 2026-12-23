import { CLUSTER_RADIUS } from "../../domain/services/clusterRules.js";
import {
  getBuildingKind,
  isProductionConfig,
  resolveBuildingInputs,
  resolveBuildingOutputs,
} from "../../domain/services/buildingKind.js";
import { checkBuildingTilePlacement } from "../../domain/services/buildingPlacementRules.js";
import { MoveBuildingCommand } from "../../application/commands/MoveBuildingCommand.js";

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

function findSupplierClusterTiles(gameState, cfg, excludeBuildingId = null) {
  if (!isProductionConfig(cfg)) return Array.of();

  const inputIds = Object.keys(
    resolveBuildingInputs(cfg, gameState.unlockedTechs),
  );
  if (inputIds.length === 0) return Array.of();

  const suppliers = Array.of();
  for (const other of gameState.buildings.values()) {
    if (other.id === excludeBuildingId) continue;
    if (!other.isProduction || other.isPaused) continue;

    const activeOut = resolveBuildingOutputs(
      other.config,
      gameState.unlockedTechs,
    );
    const hasMatchingOutput = inputIds.some(
      (res) => (activeOut?.[res] || other.config.outputs?.[res] || 0) > 0,
    );
    if (hasMatchingOutput) {
      suppliers.push(other);
    }
  }

  if (suppliers.length === 0) return Array.of();

  const radiusSq = CLUSTER_RADIUS * CLUSTER_RADIUS;
  return findMatchingTiles(gameState.grid, (tile, x, y) => {
    if (!tile.isLand) return false;
    const isFree =
      tile.buildingId === null ||
      (excludeBuildingId !== null && tile.buildingId === excludeBuildingId);
    if (!isFree) return false;

    return suppliers.some((sup) => {
      const dx = x - sup.x;
      const dy = y - sup.y;
      return dx * dx + dy * dy <= radiusSq;
    });
  });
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

  const clusterTiles = findSupplierClusterTiles(
    gameState,
    cfg,
    movingBuildingId,
  );
  if (clusterTiles.length > 0) {
    return {
      type: "tiles",
      color: 0x4ade80,
      tiles: clusterTiles,
    };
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
    if (!inspected) return null;

    if (
      inspected.kind === "market" ||
      inspected.kind === "storage" ||
      inspected.config?.serviceRadius
    ) {
      return {
        type: "circle",
        x: inspected.x,
        y: inspected.y,
        radius: gameState.getBuildingServiceRadius(inspected),
        color: resolveRadiusHighlightColor(inspected.config),
      };
    }

    const clusterTiles = findSupplierClusterTiles(
      gameState,
      inspected.config,
      inspected.id,
    );
    if (clusterTiles.length > 0) {
      return {
        type: "tiles",
        color: 0x4ade80,
        tiles: clusterTiles,
      };
    }
  }

  return null;
}
