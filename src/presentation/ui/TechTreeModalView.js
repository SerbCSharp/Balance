import { BaseView } from "./BaseView.js";
import { ResearchCommand } from "../../application/commands/ResearchCommand.js";
import { RESOURCE_NAMES, formatCost } from "./uiConstants.js";

export class TechTreeModalView extends BaseView {
  constructor(gameState, rootContainer, onNotify) {
    super("div", "tech-modal", "hidden");
    this.state = gameState;
    this.onNotify = onNotify;
    this.isOpen = false;

    this.#buildScaffold();

    // Делегирование клика по кнопкам изучения технологий
    this.gridEl.addEventListener("click", (e) => {
      const btn = e.target.closest(".research-start-btn");
      if (!btn) return;

      const res = ResearchCommand.start(this.state, btn.dataset.tech);
      if (!res.ok) this.onNotify(res.error, true);
      else this.onNotify("Исследование начато!", false);

      this.gridEl._lastHtml = "";
      this.render();
    });

    this.mount(rootContainer);
  }

  #buildScaffold() {
    const header = document.createElement("div");
    header.className = "modal-header";
    header.innerHTML = `<h3>Древо технологий — Эпоха I: Средневековье</h3>`;

    const closeBtn = document.createElement("button");
    closeBtn.id = "close-tech-modal";
    closeBtn.textContent = "✕";
    closeBtn.addEventListener("click", () => this.toggle(false));
    header.appendChild(closeBtn);

    this.gridEl = document.createElement("div");
    this.gridEl.className = "tech-grid";

    this.el.append(header, this.gridEl);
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

    const techs = Object.values(this.state.techTreeConfig).filter(
      (t) => t.era === 1,
    );
    const activeResearch = this.state.activeResearch;

    const cardsHtml = techs
      .map((tech) => {
        const unlocked = this.state.unlockedTechs.has(tech.id);
        const isResearching = activeResearch?.techId === tech.id;
        const status = ResearchCommand.getStatus(this.state, tech.id);
        const req = tech.requirements || {};

        const statsText = Object.entries(req.producedStats || {})
          .map(
            ([r, q]) =>
              `${RESOURCE_NAMES[r] || r}: ${this.state.totalProduced[r] || 0}/${q}`,
          )
          .join(", ");

        let footerHtml = "";
        let cardClass = "locked";

        if (unlocked) {
          cardClass = "unlocked";
          footerHtml = `<div class="tech-status">Изучено</div>`;
        } else if (isResearching) {
          cardClass = "researching";
          const pct = Math.min(
            100,
            Math.max(
              0,
              Math.round(
                ((activeResearch.totalTime - activeResearch.remainingTime) /
                  activeResearch.totalTime) *
                  100,
              ),
            ),
          );
          const secLeft = Math.ceil(activeResearch.remainingTime);
          footerHtml = `
            <div class="research-progress-wrap">
              <div class="research-progress-label">
                <span>Изучается...</span>
                <b>${pct}% (${secLeft}с)</b>
              </div>
              <div class="research-progress-bar">
                <div class="research-progress-fill" style="width: ${pct}%"></div>
              </div>
            </div>
          `;
        } else if (status.canResearch) {
          cardClass = "available";
          footerHtml = `<button class="research-start-btn" data-tech="${tech.id}">Изучить (${req.researchTime}с)</button>`;
        } else {
          footerHtml = `<div class="tech-reason">${status.reason}</div>`;
        }

        return `
          <div class="tech-card ${cardClass}">
            <div class="tech-title">${tech.name} ${unlocked ? "✅" : ""}</div>
            <div class="tech-req">Население: от ${req.minPopulation || 0}</div>
            ${statsText ? `<div class="tech-req">Опыт: ${statsText}</div>` : ""}
            ${Object.keys(req.researchCost || {}).length ? `<div class="tech-req">Затраты: ${formatCost(req.researchCost)}</div>` : ""}
            ${footerHtml}
          </div>
        `;
      })
      .join("");

    this.patchContent(this.gridEl, cardsHtml);
  }
}
