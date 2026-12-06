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
    const pop = this.economy.getTotalPopulation(buildings);
    const reqWorkers = buildings.reduce((s, b) => s + b.workersRequired, 0);
    const maxCap = this.state.storage.getMaxCapacityPerResource();

    const resHtml = Object.entries(RESOURCE_NAMES)
      .filter(
        ([id]) =>
          this.state.storage.getAmount(id) > 0 ||
          ["wood", "planks", "stone", "iron_tools", "bread"].includes(id),
      )
      .map(
        ([id, label]) =>
          `<div class="stat-pill"><span>${label}:</span> <b>${this.state.storage.getAmount(id)}</b>/${maxCap}</div>`,
      )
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
