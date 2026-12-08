import { BaseView } from "./BaseView.js";
import { BuildTooltipView } from "./BuildTooltipView.js";
import {
  findCategoryForTool,
  getGroupedBuildEntries,
} from "./buildCategories.js";
import { formatCost } from "./uiConstants.js";

export class BuildMenuView extends BaseView {
  constructor(gameState, rootContainer, onSelectTool) {
    super("div", "build-bar");
    this.state = gameState;
    this.onSelectTool = onSelectTool;
    this.currentTool = { mode: "NONE", id: null };
    this.activeCategoryId = "logistics";

    this.tooltip = new BuildTooltipView(gameState, rootContainer);
    this.#buildScaffold();
    this.#bindEvents();
    this.mount(rootContainer);
  }

  #buildScaffold() {
    this.tabsEl = document.createElement("div");
    this.tabsEl.className = "build-tabs";

    this.itemsEl = document.createElement("div");
    this.itemsEl.className = "build-items";

    this.el.append(this.tabsEl, this.itemsEl);
  }

  #bindEvents() {
    this.tabsEl.addEventListener("click", (e) => {
      const tab = e.target.closest("button[data-cat]");
      if (!tab) return;
      this.activeCategoryId = tab.dataset.cat;
      this.tooltip.hide();
      this.render(this.currentTool);
    });

    this.itemsEl.addEventListener("click", (e) => {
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

    this.itemsEl.addEventListener("mouseover", (e) => {
      const btn = e.target.closest("button[data-mode]");
      if (!btn) return;
      this.tooltip.show(btn, btn.dataset.mode, btn.dataset.id);
    });

    this.itemsEl.addEventListener("mouseout", (e) => {
      const btn = e.target.closest("button[data-mode]");
      if (!btn) return;
      const related = e.relatedTarget?.closest?.("button[data-mode]");
      if (related === btn) return;
      this.tooltip.hide();
    });
  }

  render(selectedTool) {
    this.currentTool = selectedTool;

    const toolCategory = findCategoryForTool(selectedTool);
    if (toolCategory) {
      this.activeCategoryId = toolCategory;
    }

    const availableCategories = getGroupedBuildEntries(this.state);
    if (
      availableCategories.length > 0 &&
      !availableCategories.some((g) => g.cat.id === this.activeCategoryId)
    ) {
      this.activeCategoryId = availableCategories[0].cat.id;
    }

    const tabsHtml = availableCategories
      .map(({ cat, entries }) => {
        const isActive = cat.id === this.activeCategoryId;
        return `<button class="build-cat-tab ${isActive ? "active" : ""}" data-cat="${cat.id}">${cat.label} <span class="cat-count">(${entries.length})</span></button>`;
      })
      .join("");
    this.patchContent(this.tabsEl, tabsHtml);

    const activeGroup = availableCategories.find(
      (g) => g.cat.id === this.activeCategoryId,
    );
    const itemsHtml = (activeGroup ? activeGroup.entries : [])
      .map(({ mode, id, cfg }) => {
        const active =
          selectedTool.mode === mode && selectedTool.id === id ? "active" : "";
        return `<button class="build-btn ${active}" data-mode="${mode}" data-id="${id}">
          ${cfg.name} (${formatCost(cfg.buildCost)})
        </button>`;
      })
      .join("");

    this.patchContent(this.itemsEl, itemsHtml);
  }
}
