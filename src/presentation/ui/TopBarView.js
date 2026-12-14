import { BaseView } from "./BaseView.js";
import { EconomyService } from "../../domain/services/EconomyService.js";

export class TopBarView extends BaseView {
  constructor(gameState, rootContainer) {
    super("div", "top-bar");
    this.state = gameState;
    this.mount(rootContainer);
  }

  render() {
    const buildings = this.state.getBuildingsList();
    const pop = EconomyService.getTotalPopulation(buildings);
    const reqWorkers = buildings.reduce(
      (s, b) =>
        s +
        (b.canOperate(this.state.unlockedTechs) ? b.workersRequired : 0),
      0,
    );
    const power = EconomyService.getPowerStats(
      buildings,
      this.state.unlockedTechs,
    );

    const powerPill =
      power.produced > 0 || power.required > 0
        ? `<div class="stat-pill" style="border-color:${power.ratio < 1 ? "#ef4444" : "#facc15"}">⚡ Энергия: <b>${power.produced}</b> / ${power.required} МВт</div>`
        : "";

    const html = `
      <div class="stat-pill pop-pill">Жители: <b>${pop}</b> (Занято: ${reqWorkers})</div>
      ${powerPill}
    `;

    this.patchContent(this.el, html);
  }
}
