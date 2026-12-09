import { BaseView } from "./BaseView.js";
import { BuildTooltipView } from "./BuildTooltipView.js";
import { getGroupedBuildEntries } from "./buildCategories.js";

export class BuildMenuView extends BaseView {
  constructor(gameState, rootContainer, onSelectTool) {
    super("div", "build-bar");
    this.state = gameState;
    this.onSelectTool = onSelectTool;
    this.currentTool = { mode: "NONE", id: null };
    this.openCategoryId = null;
    this.availableCategories = [];

    this.tooltip = new BuildTooltipView(gameState, rootContainer);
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

  #toggleCategory(catId) {
    const closing = this.openCategoryId === catId;
    this.openCategoryId = closing ? null : catId;
    this.tooltip.hide();

    if (closing && this.currentTool.mode !== "NONE") {
      this.onSelectTool("NONE", null);
      return;
    }

    this.render(this.currentTool);
  }

  #bindEvents() {
    this.tabsEl.addEventListener("click", (e) => {
      const tab = e.target.closest("button[data-cat]");
      if (!tab) return;
      this.#toggleCategory(tab.dataset.cat);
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

    this.shelfEl.addEventListener("mouseover", (e) => {
      const btn = e.target.closest("button[data-mode]");
      if (!btn) return;
      this.tooltip.show(btn, btn.dataset.mode, btn.dataset.id);
    });

    this.shelfEl.addEventListener("mouseout", (e) => {
      const btn = e.target.closest("button[data-mode]");
      if (!btn) return;
      const related = e.relatedTarget?.closest?.("button[data-mode]");
      if (related === btn) return;
      this.tooltip.hide();
    });

    window.addEventListener("keydown", (e) => {
      if (e.target.tagName === "INPUT" || e.target.tagName === "TEXTAREA") {
        return;
      }

      if (e.code === "Escape" && this.openCategoryId) {
        this.collapse();
        return;
      }

      if (e.code.startsWith("Digit")) {
        const index = Number(e.code.slice(5)) - 1;
        const group = this.availableCategories[index];
        if (!group) return;
        this.#toggleCategory(group.cat.id);
      }
    });
  }

  collapse() {
    if (!this.openCategoryId) return;
    this.openCategoryId = null;
    this.tooltip.hide();

    if (this.currentTool.mode !== "NONE") {
      this.onSelectTool("NONE", null);
      return;
    }

    this.render(this.currentTool);
  }

  render(selectedTool) {
    const hadTool = this.currentTool.mode !== "NONE";
    this.currentTool = selectedTool;

    if (hadTool && selectedTool.mode === "NONE") {
      this.openCategoryId = null;
      this.tooltip.hide();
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
        return `<button class="build-btn ${active}" data-mode="${mode}" data-id="${id}">${cfg.name}</button>`;
      })
      .join("");

    this.patchContent(this.shelfEl, itemsHtml);
  }
}
