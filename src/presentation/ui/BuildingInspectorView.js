import { BaseView } from "./BaseView.js";
import { RESOURCE_NAMES, STATUS_LABELS, formatCost } from "./uiConstants.js";

export class BuildingInspectorView extends BaseView {
  constructor(gameState, rootContainer) {
    super("div", "building-inspector", "hidden");
    this.state = gameState;
    this.inspectedBuildingId = null;

    this.#buildScaffold();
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
    let statusInfo =
      needsRoad && !b.hasRoadAccess
        ? STATUS_LABELS.NO_ROAD
        : STATUS_LABELS[b.status] || STATUS_LABELS.IDLE;

    // Если дорога есть, но здание вне зоны досягаемости складов
    if (needsRoad && b.hasRoadAccess && b.cachedDeliveryTime === null) {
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
      rows.push(
        `<div class="insp-row"><span>Рабочие:</span> <b>${b.assignedWorkers.toFixed(1)} / ${b.workersRequired}</b></div>`,
        `<div class="insp-row"><span>Эффективность (КПД):</span> <b>${Math.round(b.efficiency * 100)}%</b></div>`,
      );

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
    } else if (b.config.isResidential) {
      rows.push(
        `<div class="insp-row"><span>Жильцы:</span> <b>${b.residents ?? 0} / ${b.config.populationCapacity}</b></div>`,
        `<div class="insp-row"><span>Потребление:</span> ${formatCost(b.config.inputs)}</div>`,
      );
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
