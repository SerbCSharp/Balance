import { BaseView } from "./BaseView.js";
import { formatCost } from "./uiConstants.js";
import { t } from "../../infrastructure/i18n.js";

export class RoadCostBadgeView extends BaseView {
  constructor(rootContainer = document.body) {
    super("div", "road-cost-badge", "hidden");
    this.mount(rootContainer);
  }

  show(screenPos, plan) {
    this.el.style.left = `${screenPos.x + 16}px`;
    this.el.style.top = `${screenPos.y + 16}px`;

    const hasEnough = plan.affordableCount === plan.validCount;
    const costText =
      plan.validCount > 0 ? formatCost(plan.totalCost) : t("roadUnavailable");

    this.el.textContent = t("roadBadge", {
      aff: plan.affordableCount,
      total: plan.items.length,
      cost: costText,
    });
    this.el.classList.toggle(
      "insufficient",
      !hasEnough || plan.validCount === 0,
    );
    this.el.classList.remove("hidden");
  }

  hide() {
    this.el.classList.add("hidden");
  }
}
