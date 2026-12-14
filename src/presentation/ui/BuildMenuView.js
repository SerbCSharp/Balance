import { BaseView } from "./BaseView.js";
import { BuildCommand } from "../../application/commands/BuildCommand.js";
import { getBuildingKind } from "../../domain/services/buildingKind.js";
import { getGroupedBuildEntries } from "./buildCategories.js";
import { RESOURCE_NAMES, formatCost, formatRateNumber } from "./uiConstants.js";

export class BuildMenuView extends BaseView {
  constructor(gameState, rootContainer, onSelectTool) {
    super("div", "build-bar");
    this.state = gameState;
    this.onSelectTool = onSelectTool;
    this.currentTool = { mode: "NONE", id: null };
    this.openCategoryId = null;
    this.availableCategories = [];

    this.#buildScaffold();
    this.#bindEvents();
    this.mount(rootContainer);
  }

  #buildScaffold() {
    this.shelfEl = document.createElement("div");
    this.shelfEl.className = "build-shelf hidden";

    this.tabsEl = document.createElement("div");
    this.tabsEl.className = "build-tabs";

    this.el.append(this.shelfEl, this.tabsEl);
  }

  toggleCategory(catId) {
    const closing = this.openCategoryId === catId;
    this.openCategoryId = closing ? null : catId;

    if (closing && this.currentTool.mode !== "NONE") {
      this.onSelectTool("NONE", null);
      return;
    }

    this.render(this.currentTool);
  }

  toggleCategoryByIndex(index) {
    const group = this.availableCategories[index];
    if (!group) return false;
    this.toggleCategory(group.cat.id);
    return true;
  }

  #bindEvents() {
    this.tabsEl.addEventListener("click", (e) => {
      const tab = e.target.closest("button[data-cat]");
      if (!tab) return;
      this.toggleCategory(tab.dataset.cat);
    });

    this.shelfEl.addEventListener("click", (e) => {
      const btn = e.target.closest("button[data-mode]");
      if (!btn) return;

      const mode = btn.dataset.mode;
      const id = btn.dataset.id || null;
      if (this.currentTool.mode === mode && this.currentTool.id === id) {
        this.onSelectTool("NONE", null);
      } else {
        this.onSelectTool(mode, id);
      }
    });
  }

  collapse() {
    if (!this.openCategoryId && this.currentTool.mode === "NONE") return;
    this.openCategoryId = null;

    if (this.currentTool.mode !== "NONE") {
      this.onSelectTool("NONE", null);
      return;
    }

    this.render(this.currentTool);
  }

  #formatEntryOutput(mode, id, cfg) {
    if (mode === "ROAD") {
      return `Скорость: ${Math.round((cfg.speedMultiplier || 1) * 100)}%`;
    }

    const kind = getBuildingKind(cfg);
    if (kind === "residential" || kind === "monument") {
      return `Вместимость: ${cfg.populationCapacity || 0} жит.`;
    }
    if (kind === "storage") {
      return `Склад: +${this.state.storage.baseCapacityPerWarehouse} к лимиту`;
    }
    if (kind === "market") {
      return "Торговля товарами";
    }
    if (kind === "pier") {
      return "Морской бартер";
    }

    const outputs = Object.entries(cfg.outputs || {});
    if (outputs.length === 0) return "";

    const cycleTime = cfg.cycleTime || 10;
    const mult = this.state.getBuildingProductionMultiplier(id);
    const cyclesPerMin = (60 / cycleTime) * mult;

    const list = outputs
      .map(
        ([res, qty]) =>
          `${RESOURCE_NAMES[res] || res} (${formatRateNumber(qty * cyclesPerMin)}/мин)`,
      )
      .join(", ");

    return `Выпуск: ${list}`;
  }

  render(selectedTool) {
    const hadTool = this.currentTool.mode !== "NONE";
    this.currentTool = selectedTool;

    if (hadTool && selectedTool.mode === "NONE") {
      this.openCategoryId = null;
    }

    this.availableCategories = getGroupedBuildEntries(this.state);
    if (
      this.openCategoryId &&
      !this.availableCategories.some((g) => g.cat.id === this.openCategoryId)
    ) {
      this.openCategoryId = null;
    }

    const tabsHtml = this.availableCategories
      .map(({ cat }, idx) => {
        const isOpen = cat.id === this.openCategoryId;
        const hotkey = idx < 9 ? `<span class="cat-key">${idx + 1}</span>` : "";
        return `<button class="build-cat-tab ${isOpen ? "active" : ""}" data-cat="${cat.id}">${hotkey}${cat.label}</button>`;
      })
      .join("");
    this.patchContent(this.tabsEl, tabsHtml);

    const activeGroup = this.availableCategories.find(
      (g) => g.cat.id === this.openCategoryId,
    );

    if (!activeGroup) {
      this.shelfEl.classList.add("hidden");
      this.patchContent(this.shelfEl, "");
      return;
    }

    this.shelfEl.classList.remove("hidden");
    const itemsHtml = activeGroup.entries
      .map(({ mode, id, cfg }) => {
        const active =
          selectedTool.mode === mode && selectedTool.id === id ? "active" : "";
        const canAfford = BuildCommand.canAffordTool(this.state, { mode, id });
        const unaffordable = canAfford ? "" : "unaffordable";
        const outputText = this.#formatEntryOutput(mode, id, cfg);
        const costText = formatCost(cfg.buildCost);

        return `
          <button class="build-btn ${active} ${unaffordable}" data-mode="${mode}" data-id="${id}">
            <span class="build-btn-name">${cfg.name}</span>
            ${outputText ? `<span class="build-btn-output">${outputText}</span>` : ""}
            <span class="build-btn-cost">${costText}</span>
          </button>
        `;
      })
      .join("");

    this.patchContent(this.shelfEl, itemsHtml);
  }
}