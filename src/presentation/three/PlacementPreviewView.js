import * as THREE from "three";
import { BuildingMeshFactory } from "./BuildingMeshFactory.js";
import { ServiceRadiusOverlay } from "./ServiceRadiusOverlay.js";
import { RoadLinePreview, applyGhostMaterial } from "./RoadLinePreview.js";
import { resolveBuildingModelStage } from "./BuildingsView.js";
import {
  checkBuildingTilePlacement,
  resolveBuildingRotation,
} from "../../domain/services/buildingPlacementRules.js";
import { checkRoadPlacement } from "../../domain/services/roadPlacementRules.js";
import { MoveBuildingCommand } from "../../application/commands/MoveBuildingCommand.js";

export class PlacementPreviewView {
  constructor(scene, worldGrid, roadBuilder, balanceConfig = null) {
    this.scene = scene;
    this.grid = worldGrid;
    this.roadBuilder = roadBuilder;
    this.balanceConfig = balanceConfig;

    this.radiusOverlay = new ServiceRadiusOverlay(scene, worldGrid);
    this.roadLinePreview = new RoadLinePreview(scene, worldGrid, roadBuilder);

    this.#buildHoverCursor();
  }

  #buildHoverCursor() {
    const hoverGeo = new THREE.PlaneGeometry(0.96, 0.96);
    hoverGeo.rotateX(-Math.PI / 2);
    this.hoverMat = new THREE.MeshBasicMaterial({
      color: 0xfef08a,
      transparent: true,
      opacity: 0.35,
      depthWrite: false,
      polygonOffset: true,
      polygonOffsetFactor: -3,
      polygonOffsetUnits: -3,
    });
    this.hoverMesh = new THREE.Mesh(hoverGeo, this.hoverMat);
    this.hoverMesh.position.y = 0.268;
    this.hoverMesh.visible = false;
    this.scene.add(this.hoverMesh);

    this.ghostGroup = new THREE.Group();
    this.ghostGroup.visible = false;
    this.scene.add(this.ghostGroup);
    this._ghostCacheKey = "";
  }

  #clearGhost() {
    while (this.ghostGroup.children.length > 0) {
      const child = this.ghostGroup.children[0];
      this.ghostGroup.remove(child);
      child.traverse((c) => {
        if (c.geometry && !c.geometry.userData?.shared) c.geometry.dispose();
        if (c.material) c.material.dispose();
      });
    }
    this._ghostCacheKey = "";
  }

  dispose() {
    this.#clearGhost();
    this.roadLinePreview.dispose();
    this.radiusOverlay.dispose();
    this.scene.remove(this.hoverMesh, this.ghostGroup);
    this.hoverMesh.geometry.dispose();
    this.hoverMat.dispose();
  }

  updateRoadLinePreview(items) {
    const active = this.roadLinePreview.update(items);
    if (active) {
      this.hoverMesh.visible = false;
      this.ghostGroup.visible = false;
      this.#clearGhost();
    }
  }

  updateServiceRadius(centerX, centerY, radius, colorHex = 0x38bdf8) {
    this.radiusOverlay.update(centerX, centerY, radius, colorHex);
  }

  updateHighlightedTiles(tiles, colorHex = 0x38bdf8) {
    this.radiusOverlay.updateTiles(tiles, colorHex);
  }

  updateSelectedBuilding(x, y, dt = 0.016, footprint = 1) {
    this.radiusOverlay.updateSelectedTile(x, y, dt, footprint);
  }

  updateHover(
    x,
    y,
    selectedTool = { mode: "NONE", id: null },
    canAfford = true,
    rotation = 0,
    {
      shipTier = "cog",
      unlockedTechs = null,
      unlockedRoads = null,
      gameState = null,
    } = {},
  ) {
    if (x === null || y === null || !this.grid.isInside(x, y)) {
      this.hoverMesh.visible = false;
      this.ghostGroup.visible = false;
      this.#clearGhost();
      return;
    }

    const tile = this.grid.getTile(x, y);
    const groundY = tile.isBeach ? 0.22 : 0.25;

    if (selectedTool?.mode === "DEMOLISH") {
      this.ghostGroup.visible = false;
      this.#clearGhost();
      if (!tile.isLand) {
        this.hoverMesh.visible = false;
        return;
      }

      if (tile.buildingId) {
        const b = gameState?.buildings?.get(tile.buildingId);
        const cx = b ? b.x : x;
        const cy = b ? b.y : y;
        const fp = b?.config?.footprint || 1;
        const bTile = this.grid.getTile(cx, cy);
        const bGroundY = bTile?.isBeach ? 0.22 : 0.25;
        this.hoverMesh.visible = true;
        this.hoverMesh.scale.set(fp, 1, fp);
        this.hoverMesh.position.set(cx + 0.5, bGroundY + 0.025, cy + 0.5);
        this.hoverMat.color.setHex(0xef4444);
        this.hoverMat.opacity = 0.52;
        return;
      }

      if (tile.roadType) {
        this.hoverMesh.visible = true;
        this.hoverMesh.scale.set(1, 1, 1);
        this.hoverMesh.position.set(x + 0.5, groundY + 0.025, y + 0.5);
        this.hoverMat.color.setHex(0xef4444);
        this.hoverMat.opacity = 0.52;
        return;
      }

      this.hoverMesh.visible = true;
      this.hoverMesh.scale.set(1, 1, 1);
      this.hoverMesh.position.set(x + 0.5, groundY + 0.018, y + 0.5);
      this.hoverMat.color.setHex(0xf87171);
      this.hoverMat.opacity = 0.2;
      return;
    }

    if (!selectedTool || selectedTool.mode === "NONE" || !selectedTool.id) {
      this.ghostGroup.visible = false;
      this.#clearGhost();
      if (!tile.isLand) {
        this.hoverMesh.visible = false;
        return;
      }
      this.hoverMesh.visible = true;
      this.hoverMesh.scale.set(1, 1, 1);
      this.hoverMesh.position.set(x + 0.5, groundY + 0.018, y + 0.5);
      this.hoverMat.color.setHex(0xffffff);
      this.hoverMat.opacity = 0.22;
      return;
    }

    let isTileValid = false;
    let effectiveRotation = rotation;
    let footprint = 1;

    if (selectedTool.mode === "BUILDING") {
      const bCfg = this.balanceConfig?.buildings?.[selectedTool.id] || null;
      footprint = bCfg?.footprint || 1;
      isTileValid = checkBuildingTilePlacement(this.grid, bCfg, x, y).ok;
      effectiveRotation = resolveBuildingRotation(
        this.grid,
        bCfg,
        x,
        y,
        rotation,
      );
    } else if (selectedTool.mode === "MOVE") {
      const movingId = selectedTool.movingBuildingId;
      const moving = gameState?.buildings?.get(movingId) || null;
      const bCfg =
        moving?.config ||
        this.balanceConfig?.buildings?.[selectedTool.id] ||
        null;
      footprint = bCfg?.footprint || 1;
      isTileValid =
        moving && gameState
          ? MoveBuildingCommand.canMoveTo(gameState, moving.id, x, y).ok
          : checkBuildingTilePlacement(this.grid, bCfg, x, y).ok;
      effectiveRotation = resolveBuildingRotation(
        this.grid,
        bCfg,
        x,
        y,
        rotation,
      );
    } else if (selectedTool.mode === "ROAD") {
      isTileValid = checkRoadPlacement(
        this.grid,
        this.balanceConfig?.roads || {},
        unlockedRoads || new Set(),
        selectedTool.id,
        x,
        y,
      ).ok;
    }

    const isValid = isTileValid && canAfford;

    this.hoverMesh.visible = true;
    this.hoverMesh.scale.set(footprint, 1, footprint);
    this.hoverMesh.position.set(x + 0.5, groundY + 0.018, y + 0.5);
    this.hoverMat.color.setHex(isValid ? 0x4ade80 : 0xef4444);
    this.hoverMat.opacity = 0.38;

    this.#syncGhostMesh(x, y, selectedTool, isValid, shipTier, unlockedTechs);
    this.ghostGroup.position.set(x + 0.5, groundY, y + 0.5);
    this.ghostGroup.rotation.y =
      selectedTool.mode === "BUILDING" || selectedTool.mode === "MOVE"
        ? -(effectiveRotation % 4) * (Math.PI / 2)
        : 0;
    this.ghostGroup.visible = true;
  }

  #syncGhostMesh(x, y, selectedTool, isValid, shipTier, unlockedTechs) {
    const isBuildingLike =
      selectedTool.mode === "BUILDING" || selectedTool.mode === "MOVE";
    const bCfg = isBuildingLike
      ? this.balanceConfig?.buildings?.[selectedTool.id]
      : null;
    const modelStage = resolveBuildingModelStage(bCfg, unlockedTechs);

    let cacheKey = `${selectedTool.mode}:${selectedTool.id}:${isValid ? 1 : 0}:${modelStage}:${shipTier}`;
    const neighbors = this.#getRoadNeighbors(x, y);

    if (selectedTool.mode === "ROAD") {
      const { hasN, hasS, hasW, hasE } = neighbors;
      cacheKey += `:${hasN ? 1 : 0}${hasS ? 1 : 0}${hasW ? 1 : 0}${hasE ? 1 : 0}`;
    }

    if (this._ghostCacheKey === cacheKey) return;
    this.#clearGhost();
    this._ghostCacheKey = cacheKey;

    let previewObj = null;

    if (isBuildingLike) {
      previewObj = BuildingMeshFactory.create(
        selectedTool.id,
        0,
        modelStage,
      ).group;

      if (previewObj.userData.monumentStages) {
        for (const stageMesh of previewObj.userData.monumentStages) {
          stageMesh.visible = true;
        }
        if (previewObj.userData.monumentCranes) {
          previewObj.userData.monumentCranes.visible = false;
        }
      }

      if (previewObj.userData.eraModels) {
        const models = previewObj.userData.eraModels;
        const activeModel = models[modelStage] || models.medieval;
        for (const model of Object.values(models)) {
          model.visible = model === activeModel;
        }
      }

      if (previewObj.userData.shipGroup) {
        previewObj.userData.shipGroup.visible = true;
      }

      if (previewObj.userData.shipModels) {
        const activeShip =
          previewObj.userData.shipModels[shipTier] ||
          previewObj.userData.shipModels.cog;
        for (const model of Object.values(previewObj.userData.shipModels)) {
          model.visible = model === activeShip;
        }
      }

      previewObj.userData = {};
    } else if (selectedTool.mode === "ROAD") {
      const roadMesh = this.roadBuilder.createSegment(
        selectedTool.id,
        neighbors,
      );
      roadMesh.position.set(0, 0.024, 0);
      previewObj = roadMesh;
    }

    if (!previewObj) return;

    applyGhostMaterial(previewObj, isValid);
    this.ghostGroup.add(previewObj);
  }

  #getRoadNeighbors(x, y) {
    return {
      hasN: Boolean(this.grid.getTile(x, y - 1)?.roadType),
      hasS: Boolean(this.grid.getTile(x, y + 1)?.roadType),
      hasW: Boolean(this.grid.getTile(x - 1, y)?.roadType),
      hasE: Boolean(this.grid.getTile(x + 1, y)?.roadType),
    };
  }
}
