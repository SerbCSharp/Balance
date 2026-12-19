import { TopBarView } from "./TopBarView.js";
import { BuildMenuView } from "./BuildMenuView.js";
import { BuildingInspectorView } from "./BuildingInspectorView.js";
import { TechTreeModalView } from "./TechTreeModalView.js";
import { EconomyReportModalView } from "./EconomyReportModalView.js";
import { ControlsModalView } from "./ControlsModalView.js";
import { SettingsMenuView } from "./SettingsMenuView.js";
import { HotkeysController } from "./HotkeysController.js";
import { RoadCostBadgeView } from "./RoadCostBadgeView.js";
import { TileHintBadgeView } from "./TileHintBadgeView.js";
import { isBuildingObsolete } from "./buildCategories.js";
import { t } from "../../infrastructure/i18n.js";

export class HudController {
  constructor(
    gameState,
    onSelectTool,
    {
      settings,
      onUpdateSettings,
      onReset,
      onExportFile,
      onImportFile,
      onBuildingChanged,
      onLocateBuilding,
    } = {},
    rootContainer = document.body,
  ) {
    this.state = gameState;
    this.onSelectTool = onSelectTool;
    this.onLocateBuilding = onLocateBuilding;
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
      (buildingId) => this.focusAndInspectBuilding(buildingId),
    );
    this.controlsModal = new ControlsModalView(rootContainer);
    this.buildMenu = new BuildMenuView(gameState, rootContainer, (mode, id) =>
      this.selectTool(mode, id),
    );
    this.roadCostBadge = new RoadCostBadgeView(rootContainer);
    this.tileHintBadge = new TileHintBadgeView(rootContainer);

    this.settingsMenu = new SettingsMenuView({
      settings,
      onUpdateSettings,
      onLanguageChanged: () => this.refreshAllLabels(),
      onExportFile,
      onImportFile,
      onReset,
      onOpenControls: () => this.openModal(this.controlsModal),
      onNotify: (msg, err) => this.showToast(msg, err),
    });

    this.#createTopRightControls(rootContainer);
    this.hotkeys = new HotkeysController(gameState, this);
  }

  get inspectedBuildingId() {
    return this.inspector.inspectedBuildingId;
  }

  focusAndInspectBuilding(buildingId) {
    const b = this.state.buildings.get(buildingId);
    if (!b) return;
    if (this.selectedTool.mode !== "NONE") {
      this.selectTool("NONE", null);
    }
    this.inspectBuilding(b.id);
    this.onLocateBuilding?.(b);
  }

  refreshAllLabels() {
    this.economyBtn.textContent = t("btnEconomy");
    this.techBtn.textContent = t("btnTech");
    this.settingsMenu.render();
    this.controlsModal.render();
    this.techModal.render(true);
    this.economyModal.render();
    this.update();
  }

  openModal(targetModal, toggle = false) {
    this.settingsMenu.toggle(false);
    const modals = [this.economyModal, this.techModal, this.controlsModal];
    for (const modal of modals) {
      if (modal === targetModal) {
        modal.toggle(toggle ? undefined : true);
      } else {
        modal.toggle(false);
      }
    }
  }

  handleEscape() {
    if (this.settingsMenu.isOpen) {
      this.settingsMenu.toggle(false);
      return;
    }
    if (this.controlsModal.isOpen) {
      this.controlsModal.toggle(false);
      return;
    }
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
    if (this.selectedTool.mode !== "NONE" || this.buildMenu.openCategoryId) {
      this.buildMenu.collapse();
    }
  }

  #createTopRightControls(rootContainer) {
    const topRightEl = document.createElement("div");
    topRightEl.className = "top-right-controls";

    this.economyBtn = document.createElement("button");
    this.economyBtn.id = "btn-toggle-economy";
    this.economyBtn.className = "action-btn";
    this.economyBtn.textContent = t("btnEconomy");
    this.economyBtn.addEventListener("click", () =>
      this.openModal(this.economyModal, true),
    );

    this.techBtn = document.createElement("button");
    this.techBtn.id = "btn-toggle-tech";
    this.techBtn.className = "action-btn";
    this.techBtn.textContent = t("btnTech");
    this.techBtn.addEventListener("click", () =>
      this.openModal(this.techModal, true),
    );

    topRightEl.append(this.economyBtn, this.techBtn, this.settingsMenu.el);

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
