import { BaseView } from "./BaseView.js";
import { EconomyService } from "../../domain/services/EconomyService.js";
import { t } from "../../infrastructure/i18n.js";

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
      (s, b) => s + (b.isPaused ? 0 : b.workersRequired),
      0,
    );
    const employedWorkers = Math.round(
      buildings.reduce(
        (s, b) => s + (b.isPaused ? 0 : b.assignedWorkers || 0),
        0,
      ),
    );
    const isShortage = employedWorkers < reqWorkers;
    const power = EconomyService.getPowerStats(
      buildings,
      this.state.unlockedTechs,
      this.state.cartCapacityMultiplier,
    );

    const powerPill =
      power.produced > 0 || power.required > 0
        ? `<div class="stat-pill" style="border-color:${power.ratio < 1 ? "#ef4444" : "#facc15"}">⚡ ${t("power")}: <b>${power.produced}</b> / ${power.required} MW</div>`
        : "";

    const workersStyle = isShortage ? ' style="color:#fbbf24"' : "";
    const html = `
      <div class="stat-pill pop-pill">${t("population")}: <b>${pop}</b> (<span${workersStyle}>${t("employed")}: <b>${employedWorkers}</b> / ${reqWorkers}</span>)</div>
      ${powerPill}
    `;

    this.patchContent(this.el, html);
  }
}
