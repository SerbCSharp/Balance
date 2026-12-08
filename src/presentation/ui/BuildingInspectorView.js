import { BaseView } from "./BaseView.js";
import {
  RESOURCE_NAMES,
  STATUS_LABELS,
  formatCost,
  formatBuildingThroughput,
} from "./uiConstants.js";

export class BuildingInspectorView extends BaseView {
  constructor(gameState, rootContainer, { onBuildingChanged } = {}) {
    super("div", "building-inspector", "hidden");
    this.state = gameState;
    this.onBuildingChanged = onBuildingChanged;
    this.inspectedBuildingId = null;

    this.#buildScaffold();
    this.#bindEvents();
    this.mount(rootContainer);
  }

  #buildScaffold() {
    const header = document.createElement("div");
    header.className = "insp-header";

    this.titleEl = document.createElement("span");

    const closeBtn = document.createElement("button");
    closeBtn.id = "close-inspector";
    closeBtn.textContent = "✕";
    closeBtn.addEventListener("click", () => this.open(null));

    header.append(this.titleEl, closeBtn);

    this.bodyEl = document.createElement("div");
    this.bodyEl.className = "insp-body";

    this.el.append(header, this.bodyEl);
  }

  #bindEvents() {
    this.bodyEl.addEventListener("click", (e) => {
      const pauseBtn = e.target.closest("#btn-toggle-building-pause");
      if (!pauseBtn || !this.inspectedBuildingId) return;

      const b = this.state.buildings.get(this.inspectedBuildingId);
      if (!b || !b.isProduction) return;

      b.togglePause();
      this.render();
      if (this.onBuildingChanged) {
        this.onBuildingChanged(b);
      }
    });
  }

  open(buildingId) {
    this.inspectedBuildingId = buildingId;
    if (!buildingId) {
      this.el.classList.add("hidden");
      return;
    }
    this.el.classList.remove("hidden");
    this.render();
  }

  render() {
    if (!this.inspectedBuildingId) return;

    const b = this.state.buildings.get(this.inspectedBuildingId);
    if (!b) {
      this.open(null);
      return;
    }

    this.titleEl.textContent = b.config.name;

    const needsRoad = b.isProduction || b.config.isMarket;
    let statusInfo = b.isPaused
      ? STATUS_LABELS.PAUSED
      : needsRoad && !b.hasRoadAccess
        ? STATUS_LABELS.NO_ROAD
        : STATUS_LABELS[b.status] || STATUS_LABELS.IDLE;

    if (
      !b.isPaused &&
      needsRoad &&
      b.hasRoadAccess &&
      b.cachedDeliveryTime === null
    ) {
      statusInfo = {
        text: "Вне радиуса склада (постройте амбар ближе)",
        color: "#f87171",
      };
    }

    const { criticalThreshold, shutdownThreshold } =
      this.state.balanceConfig.maintenance;
    const condPct = Math.round(b.condition);
    let condWarn = "";
    if (b.condition < shutdownThreshold) {
      condWarn = ` <span style="color:#ef4444">(Остановка)</span>`;
    } else if (b.condition < criticalThreshold) {
      condWarn = ` <span style="color:#fbbf24">(⚠️ Критический износ)</span>`;
    }

    const rows = [
      `<div class="insp-row"><span>Статус:</span> <b style="color:${statusInfo.color}">${statusInfo.text}</b></div>`,
      `<div class="insp-row"><span>Прочность:</span> <b>${condPct}%</b>${condWarn} (ремонт: ${RESOURCE_NAMES[b.config.repairResource] || "—"})</div>`,
    ];

    if (b.isProduction) {
      const effectiveMultiplier =
        !b.isPaused && b.efficiency > 0
          ? b.efficiency * this.state.globalProductionMultiplier
          : this.state.globalProductionMultiplier;

      const rateLabel =
        !b.isPaused && b.efficiency > 0
          ? "Текущий темп"
          : "Темп (при 100% КПД)";

      const throughputText = formatBuildingThroughput(
        b.config,
        effectiveMultiplier,
      );

      rows.push(
        `<div class="insp-row"><span>Рабочие:</span> <b>${b.assignedWorkers.toFixed(1)} / ${b.workersRequired}</b></div>`,
        `<div class="insp-row"><span>Эффективность (КПД):</span> <b>${Math.round(b.efficiency * 100)}%</b></div>`,
      );

      if (throughputText) {
        rows.push(
          `<div class="insp-section"><b>${rateLabel}:</b><br><span style="color:#93c5fd">${throughputText}</span></div>`,
        );
      }

      if (b.config.inputs && Object.keys(b.config.inputs).length > 0) {
        const inText = Object.entries(b.config.inputs)
          .map(
            ([res, req]) =>
              `${RESOURCE_NAMES[res] || res}: <b>${b.inputBuffer[res] || 0}</b>/${b.getMaxInputBuffer(res)} (нужно ${req})`,
          )
          .join("<br>");
        rows.push(
          `<div class="insp-section"><b>Входной буфер:</b><br>${inText}</div>`,
        );
      }

      if (b.config.outputs && Object.keys(b.config.outputs).length > 0) {
        const outText = Object.entries(b.config.outputs)
          .map(
            ([res]) =>
              `${RESOURCE_NAMES[res] || res}: <b>${b.outputBuffer[res] || 0}</b>/${b.getMaxOutputBuffer(res)}`,
          )
          .join("<br>");
        rows.push(
          `<div class="insp-section"><b>Выходной буфер:</b><br>${outText}</div>`,
        );
      }

      const pauseBtnClass = b.isPaused ? "insp-pause-btn resumed" : "insp-pause-btn";
      const pauseBtnText = b.isPaused
        ? "▶ Возобновить работу"
        : "⏸ Приостановить работу";

      rows.push(
        `<button id="btn-toggle-building-pause" class="${pauseBtnClass}">${pauseBtnText}</button>`,
      );
    } else if (b.config.isResidential) {
      const consumptionRate = formatBuildingThroughput(b.config, 1.0);
      rows.push(
        `<div class="insp-row"><span>Жильцы:</span> <b>${b.residents ?? 0} / ${b.config.populationCapacity}</b></div>`,
        `<div class="insp-row"><span>Потребление:</span> ${formatCost(b.config.inputs)}</div>`,
      );
      if (consumptionRate) {
        rows.push(
          `<div class="insp-row"><span>Норма:</span> <span style="color:#cbd5e1">${consumptionRate}</span></div>`,
        );
      }
    } else if (b.config.isMarket) {
      const stallsText = this.state.balanceConfig.consumerGoods
        .map(
          (g) =>
            `${RESOURCE_NAMES[g] || g}: <b>${b.marketStalls[g] || 0}</b>/${b.config.storageCapacity}`,
        )
        .join("<br>");
      rows.push(
        `<div class="insp-row"><span>Радиус торговли:</span> <b>${b.config.serviceRadius} тайлов</b></div>`,
        `<div class="insp-section"><b>Прилавки рынка:</b><br>${stallsText}</div>`,
      );
    } else if (b.config.isStorage) {
      rows.push(
        `<div class="insp-row"><span>Радиус логистики:</span> <b>${b.config.serviceRadius} тайлов</b></div>`,
        `<div class="insp-row"><span>Вместимость:</span> <b>+${this.state.storage.baseCapacityPerWarehouse}</b> к лимиту каждого товара</div>`,
      );
    }

    this.patchContent(this.bodyEl, rows.join(""));
  }
}
