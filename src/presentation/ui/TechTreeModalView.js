import { BaseView } from "./BaseView.js";
import { ResearchCommand } from "../../application/commands/ResearchCommand.js";
import { MAX_ACTIVE_ERA } from "../../domain/config/techTree.js";
import { renderTechCard } from "./techCardRenderer.js";
import { makeModalDraggable } from "./modalDrag.js";

const ERA_TITLES = {
  1: "Эпоха I: Средневековье",
  2: "Эпоха II: Ренессанс",
  3: "Эпоха III: Промышленная революция",
  4: "Эпоха IV: Электричество и Нефть",
  5: "Эпоха V: Современность",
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
    this.tabsEl.addEventListener("pointerdown", (e) => {
      if (e.button !== 0) return;
      const tab = e.target.closest(".era-tab-btn");
      if (!tab) return;
      this.selectedEra = Number(tab.dataset.era) || 1;
      this.gridEl._lastHtml = "";
      this.render(true);
    });

    this.gridEl.addEventListener("pointerdown", (e) => {
      if (e.button !== 0) return;
      const btn = e.target.closest(".research-start-btn");
      if (!btn) return;

      const res = ResearchCommand.start(this.state, btn.dataset.tech);
      if (!res.ok) this.onNotify(res.error, true);
      else this.onNotify("Исследование начато!", false);

      this.gridEl._lastHtml = "";
      this.render(true);
    });
  }

  toggle(forceState) {
    this.isOpen = forceState !== undefined ? forceState : !this.isOpen;
    this.el.classList.toggle("hidden", !this.isOpen);
    if (this.isOpen) {
      this.gridEl._lastHtml = "";
      this.render(true);
    }
  }

  render(force = false) {
    if (!this.isOpen) return;

    const allTechs = Object.values(this.state.techTreeConfig);
    const activeEras = Array.from(
      { length: MAX_ACTIVE_ERA },
      (_, idx) => idx + 1,
    );

    const tabsHtml = activeEras
      .map((era) => {
        const eraTechs = allTechs.filter((t) => t.era === era);
        const doneCount = eraTechs.filter((t) =>
          this.state.unlockedTechs.has(t.id),
        ).length;
        const active = this.selectedEra === era ? "active" : "";
        return `<button class="era-tab-btn ${active}" data-era="${era}" title="Изучено: ${doneCount} из ${eraTechs.length}">${ERA_TITLES[era]}</button>`;
      })
      .join("");
    this.patchContent(this.tabsEl, tabsHtml);

    if (!force && this.gridEl.querySelector(".research-start-btn:hover")) {
      return;
    }

    const cardsHtml = allTechs
      .filter((t) => t.era === this.selectedEra)
      .map((tech) => renderTechCard(this.state, tech))
      .join("");

    this.patchContent(this.gridEl, cardsHtml);
  }
}
