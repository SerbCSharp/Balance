import { BaseView } from "./BaseView.js";
import { ResearchCommand } from "../../application/commands/ResearchCommand.js";
import { renderTechCard } from "./techCardRenderer.js";
import { makeModalDraggable } from "./modalDrag.js";

const ERA_TITLES = {
  1: "Эпоха I: Средневековье",
  2: "Эпоха II: Ренессанс",
};

export class TechTreeModalView extends BaseView {
  constructor(gameState, rootContainer, onNotify) {
    super("div", "tech-modal", "hidden");
    this.state = gameState;
    this.onNotify = onNotify;
    this.isOpen = false;
    this.selectedEra = 1;

    this.#buildScaffold();
    this.#bindEvents();
    this.mount(rootContainer);
  }

  #buildScaffold() {
    const header = document.createElement("div");
    header.className = "modal-header";

    this.tabsEl = document.createElement("div");
    this.tabsEl.className = "era-tabs";

    const closeBtn = document.createElement("button");
    closeBtn.id = "close-tech-modal";
    closeBtn.textContent = "✕";
    closeBtn.addEventListener("click", () => this.toggle(false));

    header.append(this.tabsEl, closeBtn);
    makeModalDraggable(this.el, header);

    this.gridEl = document.createElement("div");
    this.gridEl.className = "tech-grid";

    this.el.append(header, this.gridEl);
  }

  #bindEvents() {
    this.tabsEl.addEventListener("click", (e) => {
      const tab = e.target.closest(".era-tab-btn");
      if (!tab) return;
      this.selectedEra = Number(tab.dataset.era) || 1;
      this.gridEl._lastHtml = "";
      this.render();
    });

    this.gridEl.addEventListener("click", (e) => {
      const btn = e.target.closest(".research-start-btn");
      if (!btn) return;

      const res = ResearchCommand.start(this.state, btn.dataset.tech);
      if (!res.ok) this.onNotify(res.error, true);
      else this.onNotify("Исследование начато!", false);

      this.gridEl._lastHtml = "";
      this.render();
    });
  }

  toggle(forceState) {
    this.isOpen = forceState !== undefined ? forceState : !this.isOpen;
    this.el.classList.toggle("hidden", !this.isOpen);
    if (this.isOpen) {
      this.gridEl._lastHtml = "";
      this.render();
    }
  }

  render() {
    if (!this.isOpen) return;

    const allTechs = Object.values(this.state.techTreeConfig);
    const tabsHtml = [1, 2]
      .map((era) => {
        const eraTechs = allTechs.filter((t) => t.era === era);
        const doneCount = eraTechs.filter((t) =>
          this.state.unlockedTechs.has(t.id),
        ).length;
        const active = this.selectedEra === era ? "active" : "";
        return `<button class="era-tab-btn ${active}" data-era="${era}">${ERA_TITLES[era]} (${doneCount}/${eraTechs.length})</button>`;
      })
      .join("");
    this.patchContent(this.tabsEl, tabsHtml);

    const cardsHtml = allTechs
      .filter((t) => t.era === this.selectedEra)
      .map((tech) => renderTechCard(this.state, tech))
      .join("");

    this.patchContent(this.gridEl, cardsHtml);
  }
}
