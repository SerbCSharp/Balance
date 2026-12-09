import { BaseView } from "./BaseView.js";
import { EconomyService } from "../../domain/services/EconomyService.js";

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
    const reqWorkers = buildings.reduce(
      (s, b) => s + (b.isPaused ? 0 : b.workersRequired),
      0,
    );

    const html = `
      <div class="stat-pill pop-pill">Жители: <b>${pop}</b> (Занято: ${reqWorkers})</div>
    `;

    this.patchContent(this.el, html);
  }
}
