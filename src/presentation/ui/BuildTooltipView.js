import { BaseView } from "./BaseView.js";
import { getBuildingKind } from "../../domain/services/buildingKind.js";
import { MAX_ACTIVE_ERA } from "../../domain/config/techTree.js";
import {
  RESOURCE_NAMES,
  formatCost,
  formatBuildingThroughput,
} from "./uiConstants.js";

export class BuildTooltipView extends BaseView {
  constructor(gameState, rootContainer) {
    super("div", "build-tooltip", "hidden");
    this.state = gameState;
    this.mount(rootContainer);
  }

  show(btnEl, mode, id) {
    if (!btnEl || !mode || !id) {
      this.hide();
      return;
    }

    const html =
      mode === "ROAD" ? this.#buildRoadHtml(id) : this.#buildBuildingHtml(id);
    if (!html) {
      this.hide();
      return;
    }

    this.patchContent(this.el, html);

    const rect = btnEl.getBoundingClientRect();
    this.el.classList.remove("hidden");

    const tipWidth = this.el.offsetWidth || 240;
    const left = Math.min(
      window.innerWidth - tipWidth - 12,
      Math.max(12, rect.left),
    );
    this.el.style.left = `${left}px`;
    this.el.style.bottom = `${window.innerHeight - rect.top + 8}px`;
  }

  hide() {
    this.el.classList.add("hidden");
  }

  #buildRoadHtml(id) {
    const cfg = this.state.balanceConfig.roads[id];
    if (!cfg) return "";

    const lines = [
      `<div class="res-tip-title">${cfg.name}</div>`,
      `<div class="res-tip-row"><span>Стоимость:</span> <b>${formatCost(cfg.buildCost)}</b></div>`,
      `<div class="res-tip-row"><span>Скорость тележек:</span> <b>${Math.round(cfg.speedMultiplier * 100)}%</b></div>`,
    ];

    if (cfg.repairResource) {
      lines.push(
        `<div class="res-tip-row"><span>Ремонт:</span> <span>${RESOURCE_NAMES[cfg.repairResource] || cfg.repairResource}</span></div>`,
      );
    }
    if (id === "cobblestone_road") {
      lines.push(
        `<div class="build-tip-note">Можно класть поверх грунтовой дороги</div>`,
      );
    }

    return lines.join("");
  }

  #buildBuildingHtml(id) {
    const cfg = this.state.balanceConfig.buildings[id];
    if (!cfg) return "";

    const kind = getBuildingKind(cfg);
    const lines = [
      `<div class="res-tip-title">${cfg.name}</div>`,
      `<div class="res-tip-row"><span>Постройка:</span> <b>${formatCost(cfg.buildCost)}</b></div>`,
    ];

    if (kind === "storage") {
      lines.push(
        `<div class="res-tip-row"><span>Радиус логистики:</span> <b>${cfg.serviceRadius} тайлов</b></div>`,
        `<div class="res-tip-row"><span>Вместимость:</span> <b>+${this.state.storage.baseCapacityPerResource}</b> к лимиту каждого товара</div>`,
      );
    } else if (kind === "market") {
      lines.push(
        `<div class="res-tip-row"><span>Радиус торговли:</span> <b>${cfg.serviceRadius} тайлов</b></div>`,
        `<div class="res-tip-row"><span>Прилавки:</span> <b>${cfg.storageCapacity}</b> ед. каждого товара</div>`,
      );
    } else if (kind === "pier") {
      lines.push(
        `<div class="res-tip-row"><span>Размещение:</span> <b>Только песчаный берег</b></div>`,
        `<div class="build-tip-throughput">Морской бартер излишков на хлеб, хлопок, железо и инструменты</div>`,
      );
    } else if (kind === "residential") {
      const consText = formatBuildingThroughput(cfg, 1.0);
      lines.push(
        `<div class="res-tip-row"><span>Вместимость:</span> <b>до ${cfg.populationCapacity} жителей</b></div>`,
      );
      if (consText) {
        lines.push(`<div class="build-tip-throughput">${consText}</div>`);
      }
    } else {
      const throughputText = formatBuildingThroughput(
        cfg,
        this.state.getBuildingProductionMultiplier(id),
      );
      lines.push(
        `<div class="res-tip-row"><span>Требуется рабочих:</span> <b>${cfg.workersRequired || 0}</b></div>`,
      );
      if (throughputText) {
        lines.push(`<div class="build-tip-throughput">${throughputText}</div>`);
      }
    }

    if (cfg.repairResource) {
      lines.push(
        `<div class="res-tip-row"><span>Ремонт (ТО):</span> <span>${RESOURCE_NAMES[cfg.repairResource] || cfg.repairResource}</span></div>`,
      );
    }

    if (cfg.obsoleteAfterTech) {
      const obsoleteTech =
        this.state.techTreeConfig?.[cfg.obsoleteAfterTech] || null;
      if (obsoleteTech && obsoleteTech.era <= MAX_ACTIVE_ERA) {
        lines.push(
          `<div class="build-tip-note" style="color:#fca5a5">Устареет после изучения: ${obsoleteTech.name}</div>`,
        );
      }
    }

    if (!cfg.requiresBeach) {
      lines.push(
        `<div class="build-tip-note">Клавиша [R] — повернуть перед постройкой</div>`,
      );
    }

    return lines.join("");
  }
}
