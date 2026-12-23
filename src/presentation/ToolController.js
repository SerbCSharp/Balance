import { BuildCommand } from "../application/commands/BuildCommand.js";
import { DemolishCommand } from "../application/commands/DemolishCommand.js";
import { MoveBuildingCommand } from "../application/commands/MoveBuildingCommand.js";
import { RoadPlannerService } from "../domain/services/RoadPlannerService.js";
import { t, getDepositName } from "../infrastructure/i18n.js";

export class ToolController {
  constructor(gameState, { onStateChanged } = {}) {
    this.state = gameState;
    this.onStateChanged = onStateChanged;

    this.hud = null;
    this.renderer = null;

    this.currentTool = { mode: "NONE", id: null, movingBuildingId: null };
    this.buildRotation = 0;
    this.roadDrag = null;
    this.abortController = new AbortController();

    this.#bindHotkeys();
  }

  destroy() {
    this.abortController.abort();
  }

  attach(hud, renderer) {
    this.hud = hud;
    this.renderer = renderer;
  }

  selectTool(tool) {
    this.currentTool = {
      mode: tool.mode,
      id: tool.id,
      movingBuildingId: tool.movingBuildingId || null,
    };
    this.roadDrag = null;

    if (tool.mode === "MOVE" && tool.movingBuildingId) {
      const b = this.state.buildings.get(tool.movingBuildingId);
      this.buildRotation = b?.rotation ?? 0;
    } else if (tool.mode !== "BUILDING") {
      this.buildRotation = 0;
    }

    this.renderer?.setCameraRotateEnabled(tool.mode !== "ROAD");
  }

  toggleDemolishMode() {
    if (this.currentTool.mode === "DEMOLISH") {
      this.hud?.selectTool("NONE", null);
    } else {
      this.hud?.selectTool("DEMOLISH", null);
      this.hud?.showToast(t("toastDemolishMode"), false);
    }
  }

  demolishBuildingById(buildingId) {
    const b = this.state.buildings.get(buildingId);
    if (!b) return;
    this.#executeDemolishAt(b.x, b.y);
  }

  startMovingBuilding(buildingId) {
    const b = this.state.buildings.get(buildingId);
    if (!b || b.kind === "monument") return;
    this.hud?.selectTool("MOVE", b.type, buildingId);
  }

  getInputHandlers() {
    return {
      onLeftClickTile: (x, y) => this.#handleLeftClick(x, y),
      onRightClickTile: (x, y) => this.#handleRightClick(x, y),
      onDragStart: (x, y) => this.#handleDragStart(x, y),
      onDragMove: (x, y) => this.#handleDragMove(x, y),
      onDragEnd: () => this.#handleDragEnd(),
    };
  }

  syncView() {
    if (!this.hud || !this.renderer) return;

    let roadLineItems = null;
    if (this.roadDrag && this.currentTool.mode === "ROAD") {
      const plan = RoadPlannerService.buildDragPlan(
        this.state,
        this.currentTool.id,
        this.roadDrag,
      );
      roadLineItems = plan.items;
      this.hud.showRoadCostBadge(this.renderer.input.pointerScreenPos, plan);
      this.hud.updateTileHint(null, null);
    } else {
      this.hud.hideRoadCostBadge();
      this.hud.updateTileHint(
        this.renderer.input.hoveredTile,
        this.renderer.input.pointerScreenPos,
      );
    }

    const canAfford =
      this.currentTool.mode === "MOVE" || this.currentTool.mode === "DEMOLISH"
        ? true
        : BuildCommand.canAffordTool(this.state, this.currentTool);

    this.renderer.updateOverlays({
      currentTool: this.currentTool,
      canAfford,
      rotation: this.buildRotation,
      roadLineItems,
      inspectedBuildingId:
        this.currentTool.movingBuildingId || this.hud.inspectedBuildingId,
    });
  }

  #resolveError(result) {
    if (result?.error) return result.error;
    if (!result?.errorKey) return null;

    const params = result.errorParams ? { ...result.errorParams } : {};
    if (result.depositId) {
      params.name = getDepositName(result.depositId, true).toLowerCase();
    }
    return t(result.errorKey, params);
  }

  #bindHotkeys() {
    window.addEventListener(
      "keydown",
      (e) => {
        if (e.target.tagName === "INPUT" || e.target.tagName === "TEXTAREA") {
          return;
        }
        if (
          e.code === "KeyR" &&
          (this.currentTool.mode === "BUILDING" ||
            this.currentTool.mode === "MOVE")
        ) {
          const cfg = this.state.balanceConfig.buildings[this.currentTool.id];
          if (cfg?.requiresBeach) return;
          this.buildRotation = (this.buildRotation + 1) % 4;
          return;
        }
        if (e.code === "KeyM" && this.hud?.inspectedBuildingId) {
          this.startMovingBuilding(this.hud.inspectedBuildingId);
          return;
        }
        if (e.code === "KeyD") {
          this.toggleDemolishMode();
        }
      },
      { signal: this.abortController.signal },
    );
  }

  #handleDragStart(x, y) {
    if (this.currentTool.mode !== "ROAD") return false;
    this.roadDrag = {
      startX: x,
      startY: y,
      endX: x,
      endY: y,
      primaryAxis: null,
    };
    return true;
  }

  #handleDragMove(x, y) {
    if (!this.roadDrag) return;
    if (
      !this.roadDrag.primaryAxis &&
      (x !== this.roadDrag.startX || y !== this.roadDrag.startY)
    ) {
      const dx = Math.abs(x - this.roadDrag.startX);
      const dy = Math.abs(y - this.roadDrag.startY);
      this.roadDrag.primaryAxis = dx >= dy ? "x" : "y";
    }
    this.roadDrag.endX = x;
    this.roadDrag.endY = y;
  }

  #handleDragEnd() {
    if (!this.roadDrag) return;
    const plan = RoadPlannerService.buildDragPlan(
      this.state,
      this.currentTool.id,
      this.roadDrag,
    );
    this.roadDrag = null;
    this.hud?.hideRoadCostBadge();

    const tilesToBuild = plan.items
      .filter((it) => it.valid)
      .map((it) => ({ x: it.x, y: it.y }));

    if (tilesToBuild.length === 0) {
      if (plan.items.length > 0) {
        this.hud?.showToast(t("errNoRoadLine"), true);
      }
      return;
    }

    const result = BuildCommand.buildRoadLine(
      this.state,
      this.currentTool.id,
      tilesToBuild,
    );
    if (result.ok) {
      this.onStateChanged?.();
    } else {
      const errMsg = this.#resolveError(result);
      if (errMsg) this.hud?.showToast(errMsg, true);
    }
  }

  #executeDemolishAt(x, y) {
    const tile = this.state.grid.getTile(x, y);
    const wasInspected =
      tile && tile.buildingId === this.hud?.inspectedBuildingId;

    const result = DemolishCommand.execute(this.state, x, y);
    if (result.ok) {
      if (wasInspected) this.hud?.inspectBuilding(null);
      this.onStateChanged?.();
      const refundPct = Math.round(
        this.state.balanceConfig.demolishRefundRatio * 100,
      );
      this.hud?.showToast(t("toastDemolished", { pct: refundPct }), false);
    } else {
      const errMsg = this.#resolveError(result);
      if (errMsg) this.hud?.showToast(errMsg, true);
    }
  }

  #handleLeftClick(x, y) {
    if (this.currentTool.mode === "NONE") {
      const tile = this.state.grid.getTile(x, y);
      this.hud?.inspectBuilding(tile?.buildingId || null);
      return;
    }

    if (this.currentTool.mode === "DEMOLISH") {
      this.#executeDemolishAt(x, y);
      return;
    }

    if (this.currentTool.mode === "MOVE") {
      const movingId = this.currentTool.movingBuildingId;
      const result = MoveBuildingCommand.execute(
        this.state,
        movingId,
        x,
        y,
        this.buildRotation,
      );
      if (result.ok) {
        this.hud?.selectTool("NONE", null);
        this.hud?.inspectBuilding(movingId);
        this.hud?.showToast(t("toastMoved"), false);
        this.onStateChanged?.();
      } else {
        const errMsg = this.#resolveError(result);
        if (errMsg) this.hud?.showToast(errMsg, true);
      }
      return;
    }

    if (this.currentTool.mode === "BUILDING") {
      const result = BuildCommand.buildBuilding(
        this.state,
        this.currentTool.id,
        x,
        y,
        this.buildRotation,
      );
      if (result.ok) {
        this.onStateChanged?.();
      } else {
        const errMsg = this.#resolveError(result);
        if (errMsg) this.hud?.showToast(errMsg, true);
      }
    }
  }

  #handleRightClick() {
    if (this.roadDrag) {
      this.roadDrag = null;
      if (this.renderer) {
        this.renderer.input.isDragging = false;
      }
      this.hud?.hideRoadCostBadge();
      return;
    }

    if (this.currentTool.mode === "MOVE") {
      const movingId = this.currentTool.movingBuildingId;
      this.hud?.selectTool("NONE", null);
      if (movingId) {
        this.hud?.inspectBuilding(movingId);
      }
      return;
    }

    if (this.currentTool.mode !== "NONE") {
      this.hud?.selectTool("NONE", null);
      return;
    }

    if (this.hud?.inspectedBuildingId) {
      this.hud.inspectBuilding(null);
    }
  }
}
