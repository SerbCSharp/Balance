import { BaseView } from "./BaseView.js";
import { EconomyService } from "../../domain/services/EconomyService.js";
import { t } from "../../infrastructure/i18n.js";

function escapeAttr(text) {
  return String(text).replace(/"/g, "&quot;").replace(/\n/g, "&#10;");
}

export class TopBarView extends BaseView {
  constructor(gameState, rootContainer) {
    super("div", "top-bar");
    this.state = gameState;
    this.mount(rootContainer);
  }

  render() {
    const buildings = this.state.getBuildingsList();
    const pop = EconomyService.getTotalPopulation(buildings);
    const totalCap = buildings
      .filter((b) => b.kind === "residential" || b.kind === "monument")
      .reduce(
        (s, b) =>
          s + b.getEffectivePopulationCapacity(this.state.unlockedTechs),
        0,
      );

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
    const workerDelta = pop - reqWorkers;
    const popBalanceText =
      workerDelta >= 0
        ? t("popTipFree", { n: workerDelta })
        : t("popTipShortage", { n: Math.abs(workerDelta) });

    const popTitle = escapeAttr(
      t("popTip", {
        pop,
        cap: totalCap,
        emp: employedWorkers,
        req: reqWorkers,
        balance: popBalanceText,
      }),
    );

    const prosperity = EconomyService.getProsperityBonuses(
      buildings,
      this.state.balanceConfig.prosperity,
    );
    let prosperityPill = "";
    if (pop > 0) {
      const resPct = ((prosperity.researchMultiplier - 1) * 100).toFixed(1);
      const prodPct = ((prosperity.productionMultiplier - 1) * 100).toFixed(1);
      const prospTitle = escapeAttr(
        t("prosperityTip", {
          pct: prosperity.percent,
          res: resPct,
          prod: prodPct,
        }),
      );
      const borderCol =
        prosperity.percent >= 75
          ? "#4ade80"
          : prosperity.percent >= 35
            ? "#38bdf8"
            : "#64748b";
      prosperityPill = `<div class="stat-pill" data-tooltip="${prospTitle}" style="border-color:${borderCol}">✨ ${t("prosperity")}: <b>${prosperity.percent}%</b></div>`;
    }

    const power = EconomyService.getPowerStats(
      buildings,
      this.state.unlockedTechs,
      this.state.cartCapacityMultiplier,
    );

    let powerPill = "";
    if (power.produced > 0 || power.required > 0) {
      const powerDelta = power.produced - power.required;
      const powerBalanceText =
        powerDelta >= 0
          ? t("powerTipReserve", { n: powerDelta })
          : t("powerTipDeficit", { n: Math.abs(powerDelta) });

      const powerTitle = escapeAttr(
        t("powerTip", {
          prod: power.produced,
          req: power.required,
          pct: Math.round(power.ratio * 100),
          balance: powerBalanceText,
        }),
      );

      powerPill = `<div class="stat-pill" data-tooltip="${powerTitle}" style="border-color:${power.ratio < 1 ? "#ef4444" : "#facc15"}">⚡ ${t("power")}: <b>${power.produced}</b> / ${power.required} MW</div>`;
    }

    const workersStyle = isShortage ? ' style="color:#fbbf24"' : "";
    const html = `
      <div class="stat-pill pop-pill" data-tooltip="${popTitle}">${t("population")}: <b>${pop}</b> (<span${workersStyle}>${t("employed")}: <b>${employedWorkers}</b> / ${reqWorkers}</span>)</div>
      ${prosperityPill}
      ${powerPill}
    `;

    this.patchContent(this.el, html);
  }
}
