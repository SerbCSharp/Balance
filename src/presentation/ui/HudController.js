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
    this.selectedTool = { mode: "NONE", id: null, movingBuildingId: null };
    this.modalZIndex = 40;

    this.topBar = new TopBarView(gameState, rootContainer);
    this.inspector = new BuildingInspectorView(gameState, rootContainer, {
      onBuildingChanged,
      onRequestMove: (buildingId) => {
        const b = this.state.buildings.get(buildingId);
        if (!b || b.kind === "monument") return;
        this.selectTool("MOVE", b.type, b.id);
      },
      onRequestDemolish: (buildingId) => {
        const b = this.state.buildings.get(buildingId);
        if (!b) return;
        this.onSelectTool({ mode: "DEMOLISH_ONE", buildingId: b.id });
      },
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

    this.#bindModalFocus();
    this.#createTopRightControls(rootContainer);
    this.hotkeys = new HotkeysController(gameState, this);
  }

  get inspectedBuildingId() {
    return this.inspector.inspectedBuildingId;
  }

  #bindModalFocus() {
    const modals = [this.economyModal, this.techModal, this.controlsModal];
    for (const modal of modals) {
      modal.el.addEventListener(
        "pointerdown",
        () => this.bringModalToFront(modal),
        { capture: true },
      );
    }
  }

  bringModalToFront(modal) {
    this.modalZIndex += 1;
    modal.el.style.zIndex = String(this.modalZIndex);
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
    targetModal.toggle(toggle ? undefined : true);
    if (targetModal.isOpen) {
      this.bringModalToFront(targetModal);
    }
  }

  handleEscape() {
    if (this.settingsMenu.isOpen) {
      this.settingsMenu.toggle(false);
      return;
    }

    const openModals = [this.economyModal, this.techModal, this.controlsModal]
      .filter((m) => m.isOpen)
      .sort(
        (a, b) =>
          (Number(b.el.style.zIndex) || 40) - (Number(a.el.style.zIndex) || 40),
      );

    if (openModals.length > 0) {
      openModals[0].toggle(false);
      return;
    }

    if (this.selectedTool.mode === "MOVE") {
      const movingId = this.selectedTool.movingBuildingId;
      this.selectTool("NONE", null);
      if (movingId) this.inspectBuilding(movingId);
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

  selectTool(mode, id = null, movingBuildingId = null) {
    this.selectedTool = { mode, id, movingBuildingId };
    this.inspector.setMovingBuildingId(
      mode === "MOVE" ? movingBuildingId : null,
    );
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

    if (
      this.selectedTool.mode === "MOVE" &&
      this.selectedTool.movingBuildingId
    ) {
      if (!this.state.buildings.has(this.selectedTool.movingBuildingId)) {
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
