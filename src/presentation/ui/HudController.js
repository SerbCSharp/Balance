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
    { settings, onUpdateSettings, onReset, onBuildingChanged } = {},
    rootContainer = document.body,
  ) {
    this.state = gameState;
    this.onSelectTool = onSelectTool;
    this.settings = { offlineProgress: false, ...(settings || {}) };
    this.onUpdateSettings = onUpdateSettings;
    this.onReset = onReset;
    this.selectedTool = { mode: "NONE", id: null };
    this.settingsMenuOpen = false;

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

  #toggleSettingsMenu(forceState) {
    this.settingsMenuOpen =
      forceState !== undefined ? forceState : !this.settingsMenuOpen;
    this.settingsPopoverEl.classList.toggle("hidden", !this.settingsMenuOpen);
    this.settingsBtnEl.classList.toggle("active", this.settingsMenuOpen);
  }

  #bindGlobalHotkeys() {
    window.addEventListener("keydown", (e) => {
      if (e.target.tagName === "INPUT" || e.target.tagName === "TEXTAREA") {
        return;
      }

      if (e.code === "Escape") {
        if (this.settingsMenuOpen) {
          this.#toggleSettingsMenu(false);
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

        this.#toggleSettingsMenu(false);
        if (this.buildMenu.toggleCategoryByIndex(index)) {
          this.inspectBuilding(null);
        }
      }
    });
  }

  #createControlsAndToast(rootContainer) {
    const topRightEl = document.createElement("div");
    topRightEl.className = "top-right-controls";

    const economyBtn = document.createElement("button");
    economyBtn.id = "btn-toggle-economy";
    economyBtn.className = "action-btn";
    economyBtn.textContent = "📊 Экономика";
    economyBtn.addEventListener("click", () => {
      this.#toggleSettingsMenu(false);
      this.techModal.toggle(false);
      this.economyModal.toggle();
    });

    const techBtn = document.createElement("button");
    techBtn.id = "btn-toggle-tech";
    techBtn.className = "action-btn";
    techBtn.textContent = "📜 Технологии";
    techBtn.addEventListener("click", () => {
      this.#toggleSettingsMenu(false);
      this.economyModal.toggle(false);
      this.techModal.toggle();
    });

    const settingsWrap = document.createElement("div");
    settingsWrap.className = "settings-wrap";

    this.settingsBtnEl = document.createElement("button");
    this.settingsBtnEl.id = "btn-toggle-settings";
    this.settingsBtnEl.className = "action-btn settings-btn";
    this.settingsBtnEl.title = "Настройки";
    this.settingsBtnEl.textContent = "⚙️";
    this.settingsBtnEl.addEventListener("click", (e) => {
      e.stopPropagation();
      this.#toggleSettingsMenu();
    });

    this.settingsPopoverEl = document.createElement("div");
    this.settingsPopoverEl.id = "settings-popover";
    this.settingsPopoverEl.className = "settings-popover hidden";
    this.settingsPopoverEl.addEventListener("click", (e) =>
      e.stopPropagation(),
    );

    const offlineRow = document.createElement("label");
    offlineRow.className = "settings-option";

    const offlineTextWrap = document.createElement("div");
    offlineTextWrap.className = "settings-option-text";
    offlineTextWrap.innerHTML = `
      <b>Оффлайн-прогресс</b>
      <span>Жизнь города при закрытой игре (до 24ч)</span>
    `;

    const offlineCheckbox = document.createElement("input");
    offlineCheckbox.type = "checkbox";
    offlineCheckbox.checked = Boolean(this.settings.offlineProgress);
    offlineCheckbox.addEventListener("change", () => {
      const nextValue = offlineCheckbox.checked;
      if (this.onUpdateSettings) {
        this.settings = this.onUpdateSettings({ offlineProgress: nextValue });
      } else {
        this.settings.offlineProgress = nextValue;
      }
      this.showToast(
        nextValue ? "Оффлайн-прогресс включён" : "Оффлайн-прогресс выключен",
        false,
      );
    });

    offlineRow.append(offlineTextWrap, offlineCheckbox);

    const divider = document.createElement("div");
    divider.className = "settings-divider";

    const resetBtn = document.createElement("button");
    resetBtn.id = "btn-reset-game";
    resetBtn.className = "settings-reset-btn";
    resetBtn.textContent = "🔄 Новая игра";
    resetBtn.addEventListener("click", () => {
      this.#toggleSettingsMenu(false);
      if (this.onReset) this.onReset();
    });

    this.settingsPopoverEl.append(offlineRow, divider, resetBtn);
    settingsWrap.append(this.settingsBtnEl, this.settingsPopoverEl);

    document.addEventListener("pointerdown", (e) => {
      if (this.settingsMenuOpen && !settingsWrap.contains(e.target)) {
        this.#toggleSettingsMenu(false);
      }
    });

    topRightEl.append(economyBtn, techBtn, settingsWrap);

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
