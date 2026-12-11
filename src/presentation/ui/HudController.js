import { TopBarView } from "./TopBarView.js";
import { BuildMenuView } from "./BuildMenuView.js";
import { BuildingInspectorView } from "./BuildingInspectorView.js";
import { TechTreeModalView } from "./TechTreeModalView.js";
import { EconomyReportModalView } from "./EconomyReportModalView.js";
import { RoadCostBadgeView } from "./RoadCostBadgeView.js";
import { TileHintBadgeView } from "./TileHintBadgeView.js";
import { isBuildingObsolete } from "./buildCategories.js";

export class HudController {
  constructor(
    gameState,
    onSelectTool,
    { onReset, onBuildingChanged } = {},
    rootContainer = document.body,
  ) {
    this.state = gameState;
    this.onSelectTool = onSelectTool;
    this.onReset = onReset;
    this.selectedTool = { mode: "NONE", id: null };

    this.topBar = new TopBarView(gameState, rootContainer);
    this.inspector = new BuildingInspectorView(gameState, rootContainer, {
      onBuildingChanged,
      onNotify: (msg, err) => this.showToast(msg, err),
    });
    this.techModal = new TechTreeModalView(
      gameState,
      rootContainer,
      (msg, err) => this.showToast(msg, err),
    );
    this.economyModal = new EconomyReportModalView(
      gameState,
      rootContainer,
      (buildingId) => this.selectTool("BUILDING", buildingId),
    );
    this.buildMenu = new BuildMenuView(gameState, rootContainer, (mode, id) =>
      this.selectTool(mode, id),
    );
    this.roadCostBadge = new RoadCostBadgeView(rootContainer);
    this.tileHintBadge = new TileHintBadgeView(rootContainer);

    this.#createControlsAndToast(rootContainer);
    this.#bindGlobalHotkeys();
  }

  get inspectedBuildingId() {
    return this.inspector.inspectedBuildingId;
  }

  #bindGlobalHotkeys() {
    window.addEventListener("keydown", (e) => {
      if (e.target.tagName === "INPUT" || e.target.tagName === "TEXTAREA") {
        return;
      }

      if (e.code === "Escape") {
        if (this.techModal.isOpen) {
          this.techModal.toggle(false);
          return;
        }
        if (this.economyModal.isOpen) {
          this.economyModal.toggle(false);
          return;
        }
        if (this.inspectedBuildingId) {
          this.inspectBuilding(null);
          return;
        }
        if (
          this.selectedTool.mode !== "NONE" ||
          this.buildMenu.openCategoryId
        ) {
          this.buildMenu.collapse();
        }
        return;
      }

      if (e.code.startsWith("Digit")) {
        if (this.techModal.isOpen || this.economyModal.isOpen) {
          return;
        }
        const index = Number(e.code.slice(5)) - 1;
        if (index < 0 || index > 8) return;

        if (this.buildMenu.toggleCategoryByIndex(index)) {
          this.inspectBuilding(null);
        }
      }
    });
  }

  #createControlsAndToast(rootContainer) {
    const topRightEl = document.createElement("div");
    topRightEl.className = "top-right-controls";

    const resetBtn = document.createElement("button");
    resetBtn.id = "btn-reset-game";
    resetBtn.className = "action-btn danger-btn";
    resetBtn.textContent = "🔄 Новая игра";
    resetBtn.addEventListener("click", () => this.onReset && this.onReset());

    const economyBtn = document.createElement("button");
    economyBtn.id = "btn-toggle-economy";
    economyBtn.className = "action-btn";
    economyBtn.textContent = "📊 Экономика";
    economyBtn.addEventListener("click", () => {
      this.techModal.toggle(false);
      this.economyModal.toggle();
    });

    const techBtn = document.createElement("button");
    techBtn.id = "btn-toggle-tech";
    techBtn.className = "action-btn";
    techBtn.textContent = "📜 Технологии";
    techBtn.addEventListener("click", () => {
      this.economyModal.toggle(false);
      this.techModal.toggle();
    });

    topRightEl.append(resetBtn, economyBtn, techBtn);

    this.toastEl = document.createElement("div");
    this.toastEl.id = "toast";
    this.toastEl.className = "hidden";

    rootContainer.append(topRightEl, this.toastEl);
  }

  inspectBuilding(buildingId) {
    this.inspector.open(buildingId);
  }

  showRoadCostBadge(screenPos, plan) {
    this.roadCostBadge.show(screenPos, plan);
  }

  hideRoadCostBadge() {
    this.roadCostBadge.hide();
  }

  updateTileHint(hoverTile, screenPos) {
    this.tileHintBadge.update(
      this.state,
      hoverTile,
      screenPos,
      this.selectedTool,
    );
  }

  showToast(message, isError = true) {
    this.toastEl.textContent = message;
    this.toastEl.style.background = isError ? "#991b1b" : "#166534";
    this.toastEl.classList.remove("hidden");
    clearTimeout(this.toastTimer);
    this.toastTimer = setTimeout(
      () => this.toastEl.classList.add("hidden"),
      2500,
    );
  }

  selectTool(mode, id = null) {
    this.selectedTool = { mode, id };
    if (mode !== "NONE") {
      this.inspectBuilding(null);
    }
    this.hideRoadCostBadge();
    this.onSelectTool(this.selectedTool);
    this.buildMenu.render(this.selectedTool);
  }

  update() {
    if (this.selectedTool.mode === "BUILDING" && this.selectedTool.id) {
      const cfg = this.state.balanceConfig.buildings[this.selectedTool.id];
      if (isBuildingObsolete(this.state, cfg)) {
        this.selectTool("NONE", null);
      }
    }

    this.topBar.render();
    this.inspector.render();
    this.techModal.render();
    this.economyModal.render();
    this.buildMenu.render(this.selectedTool);
  }
}
