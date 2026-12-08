import { BaseView } from "./BaseView.js";
import {
  RESOURCE_NAMES,
  formatCost,
  formatBuildingThroughput,
} from "./uiConstants.js";

export class BuildMenuView extends BaseView {
  constructor(gameState, rootContainer, onSelectTool) {
    super("div", "build-bar");
    this.state = gameState;
    this.onSelectTool = onSelectTool;
    this.currentTool = { mode: "NONE", id: null };
    this.hoveredBtn = null;

    this.#initTooltip(rootContainer);
    this.#bindEvents();
    this.mount(rootContainer);
  }

  #initTooltip(rootContainer) {
    this.tooltipEl = document.createElement("div");
    this.tooltipEl.id = "build-tooltip";
    this.tooltipEl.className = "hidden";
    rootContainer.appendChild(this.tooltipEl);
  }

  #bindEvents() {
    this.el.addEventListener("click", (e) => {
      const btn = e.target.closest("button[data-mode]");
      if (!btn) return;

      const mode = btn.dataset.mode;
      const id = btn.dataset.id || null;
      if (this.currentTool.mode === mode && this.currentTool.id === id) {
        this.onSelectTool("NONE", null);
      } else {
        this.onSelectTool(mode, id);
      }
    });

    this.el.addEventListener("mouseover", (e) => {
      const btn = e.target.closest("button[data-mode]");
      if (!btn) return;
      this.hoveredBtn = { mode: btn.dataset.mode, id: btn.dataset.id };
      this.#renderTooltip(btn);
    });

    this.el.addEventListener("mouseout", (e) => {
      const btn = e.target.closest("button[data-mode]");
      if (!btn) return;
      const related = e.relatedTarget?.closest?.("button[data-mode]");
      if (related === btn) return;

      this.hoveredBtn = null;
      this.tooltipEl.classList.add("hidden");
    });
  }

  #renderTooltip(btnEl) {
    if (!this.hoveredBtn || !btnEl) {
      this.tooltipEl.classList.add("hidden");
      return;
    }

    const { mode, id } = this.hoveredBtn;
    const lines = [];

    if (mode === "ROAD") {
      const cfg = this.state.balanceConfig.roads[id];
      if (!cfg) return;

      lines.push(`<div class="res-tip-title">${cfg.name}</div>`);
      lines.push(
        `<div class="res-tip-row"><span>Стоимость:</span> <b>${formatCost(cfg.buildCost)}</b></div>`,
      );
      lines.push(
        `<div class="res-tip-row"><span>Скорость тележек:</span> <b>${Math.round(cfg.speedMultiplier * 100)}%</b></div>`,
      );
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
    } else if (mode === "BUILDING") {
      const cfg = this.state.balanceConfig.buildings[id];
      if (!cfg) return;

      lines.push(`<div class="res-tip-title">${cfg.name}</div>`);
      lines.push(
        `<div class="res-tip-row"><span>Постройка:</span> <b>${formatCost(cfg.buildCost)}</b></div>`,
      );

      if (cfg.isStorage) {
        lines.push(
          `<div class="res-tip-row"><span>Радиус логистики:</span> <b>${cfg.serviceRadius} тайлов</b></div>`,
          `<div class="res-tip-row"><span>Вместимость:</span> <b>+${this.state.storage.baseCapacityPerResource}</b> к лимиту каждого товара</div>`,
        );
      } else if (cfg.isMarket) {
        lines.push(
          `<div class="res-tip-row"><span>Радиус торговли:</span> <b>${cfg.serviceRadius} тайлов</b></div>`,
          `<div class="res-tip-row"><span>Прилавки:</span> <b>${cfg.storageCapacity}</b> ед. каждого товара</div>`,
        );
      } else if (cfg.isTradingPier) {
        lines.push(
          `<div class="res-tip-row"><span>Размещение:</span> <b>Только песчаный берег</b></div>`,
          `<div class="build-tip-throughput">Морской бартер излишков на хлеб, железо и инструменты</div>`,
        );
      } else if (cfg.isResidential) {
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
          this.state.globalProductionMultiplier,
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
      lines.push(
        `<div class="build-tip-note">Клавиша [R] — повернуть перед постройкой</div>`,
      );
    }

    this.patchContent(this.tooltipEl, lines.join(""));

    const rect = btnEl.getBoundingClientRect();
    this.tooltipEl.classList.remove("hidden");

    const tipWidth = this.tooltipEl.offsetWidth || 240;
    const left = Math.min(
      window.innerWidth - tipWidth - 12,
      Math.max(12, rect.left),
    );
    this.tooltipEl.style.left = `${left}px`;
    this.tooltipEl.style.bottom = `${window.innerHeight - rect.top + 8}px`;
  }

  render(selectedTool) {
    this.currentTool = selectedTool;
    const buttons = [];

    for (const roadId of this.state.unlockedRoads) {
      const cfg = this.state.balanceConfig.roads[roadId];
      const active = selectedTool.mode === "ROAD" && selectedTool.id === roadId;
      buttons.push(
        `<button class="build-btn ${active ? "active" : ""}" data-mode="ROAD" data-id="${roadId}">
          ${cfg.name} (${formatCost(cfg.buildCost)})
        </button>`,
      );
    }

    for (const bId of this.state.unlockedBuildings) {
      const cfg = this.state.balanceConfig.buildings[bId];
      if (!cfg) continue;
      const active =
        selectedTool.mode === "BUILDING" && selectedTool.id === bId;
      buttons.push(
        `<button class="build-btn ${active ? "active" : ""}" data-mode="BUILDING" data-id="${bId}">
          ${cfg.name} (${formatCost(cfg.buildCost)})
        </button>`,
      );
    }

    this.patchContent(this.el, buttons.join(""));
  }
}
