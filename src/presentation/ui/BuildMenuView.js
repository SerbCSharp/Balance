import { BaseView } from "./BaseView.js";
import { BuildCommand } from "../../application/commands/BuildCommand.js";
import { getBuildingKind } from "../../domain/services/buildingKind.js";
import { getGroupedBuildEntries } from "./buildCategories.js";
import { formatCost, formatRateNumber } from "./uiConstants.js";
import {
  t,
  getResourceName,
  getBuildingName,
  getRoadName,
} from "../../infrastructure/i18n.js";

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
      return t("roadSpeed", {
        pct: Math.round((cfg.speedMultiplier || 1) * 100),
      });
    }

    const kind = getBuildingKind(cfg);
    if (kind === "residential" || kind === "monument") {
      return t("buildCap", { cap: cfg.populationCapacity || 0 });
    }
    if (kind === "storage") {
      const cap = Math.floor(
        this.state.storage.baseCapacityPerWarehouse *
          (this.state.warehouseCapacityMultiplier || 1),
      );
      return t("buildWarehouse", { cap });
    }
    if (kind === "market") {
      return t("buildMarket");
    }
    if (kind === "pier") {
      return t("buildPier");
    }

    const outputs = Object.entries(cfg.outputs || {});
    if (outputs.length === 0) return "";

    const cycleTime = cfg.cycleTime || 10;
    const mult = this.state.getBuildingProductionMultiplier(id);
    const cyclesPerMin = (60 / cycleTime) * mult;
    const unit = t("minShort");

    const list = outputs
      .map(
        ([res, qty]) =>
          `${getResourceName(res)} (${formatRateNumber(qty * cyclesPerMin)}/${unit})`,
      )
      .join(", ");

    return t("buildOutput", { list });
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
        const keyLabel = idx < 9 ? `${idx + 1}` : idx === 9 ? "0" : "";
        const hotkey = keyLabel
          ? `<span class="cat-key">${keyLabel}</span>`
          : "";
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
        const entryName =
          mode === "ROAD"
            ? getRoadName(id, cfg.name)
            : getBuildingName(id, cfg.name);

        return `
          <button class="build-btn ${active} ${unaffordable}" data-mode="${mode}" data-id="${id}">
            <span class="build-btn-name">${entryName}</span>
            ${outputText ? `<span class="build-btn-output">${outputText}</span>` : ""}
            <span class="build-btn-cost">${costText}</span>
          </button>
        `;
      })
      .join("");

    this.patchContent(this.shelfEl, itemsHtml);
  }
}
