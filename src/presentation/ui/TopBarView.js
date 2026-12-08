import { BaseView } from "./BaseView.js";
import { EconomyService } from "../../domain/services/EconomyService.js";
import { RESOURCE_NAMES } from "./uiConstants.js";

export class TopBarView extends BaseView {
  constructor(gameState, rootContainer) {
    super("div", "top-bar");
    this.state = gameState;
    this.economy = new EconomyService();
    this.hoveredResourceId = null;
    this._latestRates = {};

    this.#initTooltip(rootContainer);
    this.#bindHoverEvents();
    this.mount(rootContainer);
  }

  #initTooltip(rootContainer) {
    this.tooltipEl = document.createElement("div");
    this.tooltipEl.id = "resource-tooltip";
    this.tooltipEl.className = "hidden";
    rootContainer.appendChild(this.tooltipEl);
  }

  #bindHoverEvents() {
    this.el.addEventListener("mouseover", (e) => {
      const pill = e.target.closest(".stat-pill[data-res]");
      if (!pill) return;

      this.hoveredResourceId = pill.dataset.res;
      this.#renderTooltip(pill);
    });

    this.el.addEventListener("mouseout", (e) => {
      const pill = e.target.closest(".stat-pill[data-res]");
      if (!pill) return;

      const related = e.relatedTarget?.closest?.(".stat-pill[data-res]");
      if (related === pill) return;

      this.hoveredResourceId = null;
      this.tooltipEl.classList.add("hidden");
    });
  }

  #formatRate(val) {
    const rounded = Math.round(val * 10) / 10;
    return Number.isInteger(rounded) ? `${rounded}` : rounded.toFixed(1);
  }

  #renderTooltip(anchorPill) {
    if (!this.hoveredResourceId) {
      this.tooltipEl.classList.add("hidden");
      return;
    }

    const resId = this.hoveredResourceId;
    const label = RESOURCE_NAMES[resId] || resId;
    const rate = this._latestRates[resId] || {
      produced: 0,
      consumed: 0,
      net: 0,
    };

    const prodText = `+${this.#formatRate(rate.produced)} / мин`;
    const consText = `−${this.#formatRate(rate.consumed)} / мин`;

    const netRounded = Math.round(rate.net * 10) / 10;
    let netSign = "";
    let netColor = "#94a3b8";
    if (netRounded > 0) {
      netSign = "+";
      netColor = "#4ade80";
    } else if (netRounded < 0) {
      netColor = "#f87171";
    }
    const netText = `${netSign}${this.#formatRate(netRounded)} / мин`;

    const html = `
      <div class="res-tip-title">${label} (в минуту)</div>
      <div class="res-tip-row"><span>Производство:</span> <b style="color:#4ade80">${prodText}</b></div>
      <div class="res-tip-row"><span>Потребление:</span> <b style="color:#fbbf24">${consText}</b></div>
      <div class="res-tip-divider"></div>
      <div class="res-tip-row"><span>Чистый прирост:</span> <b style="color:${netColor}">${netText}</b></div>
    `;

    this.patchContent(this.tooltipEl, html);

    if (anchorPill) {
      const rect = anchorPill.getBoundingClientRect();
      this.tooltipEl.style.left = `${Math.max(12, rect.left)}px`;
      this.tooltipEl.style.top = `${rect.bottom + 6}px`;
    }

    this.tooltipEl.classList.remove("hidden");
  }

  render() {
    const buildings = this.state.getBuildingsList();
    const markets = this.state.getMarkets();
    const pop = this.economy.getTotalPopulation(buildings);
    const reqWorkers = buildings.reduce(
      (s, b) => s + (b.isPaused ? 0 : b.workersRequired),
      0,
    );
    const maxCap = this.state.storage.getMaxCapacityPerResource();
    const startingResourceIds = Object.keys(
      this.state.balanceConfig.startingResources,
    );

    this._latestRates = this.economy.calculateResourceRatesPerMinute(
      buildings,
      (type) => this.state.getBuildingProductionMultiplier(type),
    );

    const marketStock = {};
    for (const m of markets) {
      for (const [good, qty] of Object.entries(m.marketStalls || {})) {
        marketStock[good] = (marketStock[good] || 0) + qty;
      }
    }

    const resHtml = Object.entries(RESOURCE_NAMES)
      .filter(
        ([id]) =>
          this.state.storage.getAmount(id) > 0 ||
          (marketStock[id] || 0) > 0 ||
          startingResourceIds.includes(id),
      )
      .map(([id, label]) => {
        const storageAmt = this.state.storage.getAmount(id);
        const onMarket = marketStock[id] || 0;
        const marketNote =
          onMarket > 0
            ? ` <span class="market-note">(+${onMarket} рынок)</span>`
            : "";

        return `<div class="stat-pill res-pill" data-res="${id}"><span>${label}:</span> <b>${storageAmt}</b>/${maxCap}${marketNote}</div>`;
      })
      .join("");

    let researchHtml = "";
    if (this.state.activeResearch) {
      const r = this.state.activeResearch;
      const name = this.state.techTreeConfig[r.techId]?.name || r.techId;
      const pct = Math.round(
        ((r.totalTime - r.remainingTime) / r.totalTime) * 100,
      );
      researchHtml = `<div class="stat-pill research-pill">Изучается: <b>${name}</b> (${pct}%)</div>`;
    }

    const html = `
      <div class="stat-pill pop-pill">Жители: <b>${pop}</b> (Занято: ${reqWorkers})</div>
      <div class="stat-pill">В пути тележек: <b>${this.state.deliveries.length}</b></div>
      ${researchHtml}
      ${resHtml}
    `;

    this.patchContent(this.el, html);

    if (this.hoveredResourceId) {
      const activePill = this.el.querySelector(
        `.stat-pill[data-res="${this.hoveredResourceId}"]`,
      );
      this.#renderTooltip(activePill);
    }
  }
}
