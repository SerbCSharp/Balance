import { BaseView } from "./BaseView.js";
import { EconomyService } from "../../domain/services/EconomyService.js";
import { RESOURCE_NAMES } from "./uiConstants.js";

export class TopBarView extends BaseView {
  constructor(gameState, rootContainer) {
    super("div", "top-bar");
    this.state = gameState;
    this.economy = new EconomyService();
    this.mount(rootContainer);
  }

  render() {
    const buildings = this.state.getBuildingsList();
    const markets = this.state.getMarkets();
    const pop = this.economy.getTotalPopulation(buildings);
    const reqWorkers = buildings.reduce((s, b) => s + b.workersRequired, 0);
    const maxCap = this.state.storage.getMaxCapacityPerResource();
    const startingResourceIds = Object.keys(
      this.state.balanceConfig.startingResources,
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

        return `<div class="stat-pill"><span>${label}:</span> <b>${storageAmt}</b>/${maxCap}${marketNote}</div>`;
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
  }
}
