import { getAvailableTradeOffers } from "../../domain/services/tradeOfferRules.js";
import {
  RESOURCE_NAMES,
  STATUS_LABELS,
  formatCost,
  formatBuildingThroughput,
} from "./uiConstants.js";

const SHIP_TIER_NAMES = {
  cog: "Когг",
  carrack: "Каракка",
  steamer: "Стальной пароход",
  cargo_ship: "Дизельный сухогруз",
  container_ship: "Контейнеровоз",
};

function resolveStatusInfo(building) {
  const needsRoad =
    building.isProduction ||
    building.kind === "market" ||
    building.kind === "pier";

  if (building.isPaused) return STATUS_LABELS.PAUSED;
  if (needsRoad && !building.hasRoadAccess) return STATUS_LABELS.NO_ROAD;
  if (
    needsRoad &&
    building.hasRoadAccess &&
    building.cachedDeliveryTime === null
  ) {
    return {
      text: "Вне радиуса склада (постройте амбар ближе)",
      color: "#f87171",
    };
  }
  return STATUS_LABELS[building.status] || STATUS_LABELS.IDLE;
}

function renderProductionRows(gameState, b) {
  const rows = [];
  const siteMult = gameState.grid.getSiteMultiplier(b.config, b.x, b.y);
  const clusterMult = gameState.getClusterMultiplier(b);
  const fertilizerMult = gameState.getFertilizerMultiplier(b);
  const buildingMultiplier =
    gameState.getBuildingProductionMultiplier(b.type) *
    siteMult *
    clusterMult *
    fertilizerMult;
  const effectiveMultiplier =
    !b.isPaused && b.efficiency > 0
      ? b.efficiency * buildingMultiplier
      : buildingMultiplier;

  const rateLabel =
    !b.isPaused && b.efficiency > 0 ? "Текущий темп" : "Темп (при 100% КПД)";
  const throughputText = formatBuildingThroughput(
    b.config,
    effectiveMultiplier,
    gameState.unlockedTechs,
  );

  rows.push(
    `<div class="insp-row"><span>Рабочие:</span> <b>${b.assignedWorkers.toFixed(1)} / ${b.workersRequired}</b></div>`,
    `<div class="insp-row"><span>Эффективность (КПД):</span> <b>${Math.round(b.efficiency * 100)}%</b></div>`,
  );

  if (b.powerOutput > 0) {
    rows.push(
      `<div class="insp-row"><span>Выработка энергии:</span> <b style="color:#facc15">⚡ ${b.powerOutput} МВт</b></div>`,
    );
  }
  if (b.powerRequired > 0) {
    const supplyPct = Math.round((b.powerSupplyRatio ?? 1) * 100);
    rows.push(
      `<div class="insp-row"><span>Электроэнергия:</span> <b style="color:${supplyPct < 100 ? "#f87171" : "#facc15"}">⚡ ${b.powerRequired} МВт (${supplyPct}%)</b></div>`,
    );
  }
  if (b.config.researchSpeedBonus || b.config.productionSpeedBonus) {
    const resPct = Math.round((b.config.researchSpeedBonus || 0) * 100);
    const prodPct = Math.round((b.config.productionSpeedBonus || 0) * 100);
    rows.push(
      `<div class="insp-row"><span>Кластер АСУ:</span> <b style="color:#38bdf8">+${resPct}% наука / +${prodPct}% выпуск</b></div>`,
    );
  }
  if (b.isDroneDelivery) {
    rows.push(
      `<div class="insp-row"><span>Логистика:</span> <b style="color:#38bdf8">🚁 Воздушный коридор дронов</b></div>`,
    );
  }
  if (b.config.serviceRadius) {
    rows.push(
      `<div class="insp-row"><span>Радиус удобрения полей:</span> <b>${b.config.serviceRadius} тайлов</b></div>`,
    );
  }
  if (siteMult !== 1) {
    rows.push(
      `<div class="insp-row"><span>Место:</span> <b>×${siteMult.toFixed(2)}</b></div>`,
    );
  }
  if (clusterMult > 1) {
    rows.push(
      `<div class="insp-row"><span>Рядом поставщик:</span> <b style="color:#4ade80">+${Math.round((clusterMult - 1) * 100)}%</b></div>`,
    );
  }
  if (fertilizerMult > 1) {
    rows.push(
      `<div class="insp-row"><span>Удобрения (туковый завод):</span> <b style="color:#4ade80">+${Math.round((fertilizerMult - 1) * 100)}%</b></div>`,
    );
  }
  if (throughputText) {
    rows.push(
      `<div class="insp-section"><b>${rateLabel}:</b><br><span style="color:#93c5fd">${throughputText}</span></div>`,
    );
  }

  const activeInputs = b.getActiveInputs(gameState.unlockedTechs);
  if (Object.keys(activeInputs).length > 0) {
    const inText = Object.entries(activeInputs)
      .map(
        ([res, req]) =>
          `${RESOURCE_NAMES[res] || res}: <b>${b.inputBuffer[res] || 0}</b>/${b.getMaxInputBuffer(res, gameState.unlockedTechs)} (нужно ${req})`,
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

  const pauseBtnClass = b.isPaused
    ? "insp-pause-btn resumed"
    : "insp-pause-btn";
  const pauseBtnText = b.isPaused
    ? "▶ Возобновить работу"
    : "⏸ Приостановить работу";

  rows.push(
    `<button id="btn-toggle-building-pause" class="${pauseBtnClass}">${pauseBtnText}</button>`,
  );
  return rows;
}

function renderTradingPierRows(gameState, b, shutdownThreshold) {
  const shipType = SHIP_TIER_NAMES[gameState.shipTier] || "Когг";
  const volumeMult = gameState.tradeVolumeMultiplier || 1;
  const dockDuration =
    gameState.shipDockDurationOverride ?? b.config.shipDockDuration ?? 60;
  const awayDuration =
    gameState.shipAwayDurationOverride ?? b.config.shipAwayDuration ?? 75;

  const secLeft = Math.max(0, Math.ceil(b.shipTimer ?? 0));
  const shipText = b.shipPresent
    ? `<b style="color:#4ade80">⛵ В порту (отплытие через ${secLeft}с)</b>`
    : `<b style="color:#fbbf24">🌊 В плавании (прибудет через ${secLeft}с)</b>`;

  const canTradeNow =
    b.shipPresent &&
    b.hasRoadAccess &&
    b.cachedDeliveryTime !== null &&
    b.condition >= shutdownThreshold;

  const offersHtml = getAvailableTradeOffers(
    b,
    gameState.unlockedTechs,
    gameState.tradeVolumeMultiplier,
  )
    .map((offer) => {
      const canAfford = gameState.storage.has(offer.give);
      const disabledAttr = !canTradeNow || !canAfford ? "disabled" : "";
      const isAuto = b.autoTradeOffers?.has(offer.id);

      return `
        <div class="trade-offer-row">
          <button class="trade-offer-btn" data-offer="${offer.id}" ${disabledAttr}>
            <span><b>${formatCost(offer.give)}</b></span>
            <span style="color:#4ade80">→ <b>${formatCost(offer.receive)}</b></span>
          </button>
          <button class="trade-auto-btn ${isAuto ? "active" : ""}" data-offer="${offer.id}" title="Автоматически совершать сделку при заходе корабля в порт">
            🔄 Авто
          </button>
        </div>
      `;
    })
    .join("");

  return [
    `<div class="insp-row"><span>Судно:</span> <b>${shipType}</b> (партии ×${volumeMult}, порт ${dockDuration}с / рейс ${awayDuration}с)</div>`,
    `<div class="insp-row"><span>Статус рейса:</span> ${shipText}</div>`,
    `<div class="insp-section"><b>Морской бартер со складом:</b><div class="trade-offers-list">${offersHtml}</div></div>`,
  ];
}

export function renderInspectorBody(gameState, b) {
  const statusInfo = resolveStatusInfo(b);
  const { criticalThreshold, shutdownThreshold } =
    gameState.balanceConfig.maintenance;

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

  if (b.kind === "production") {
    rows.push(...renderProductionRows(gameState, b));
  } else if (b.kind === "pier") {
    rows.push(...renderTradingPierRows(gameState, b, shutdownThreshold));
  } else if (b.kind === "residential") {
    const consumptionRate = formatBuildingThroughput(
      b.config,
      1.0,
      gameState.unlockedTechs,
    );
    const effectiveCap = b.effectivePopulationCapacity;
    const baseCap = b.config.populationCapacity;
    const capPenalty =
      effectiveCap < baseCap
        ? ` <span style="color:#fbbf24">(износ: макс. ${effectiveCap})</span>`
        : "";
    rows.push(
      `<div class="insp-row"><span>Жильцы:</span> <b>${b.residents ?? 0} / ${baseCap}</b>${capPenalty}</div>`,
      `<div class="insp-row"><span>Потребление:</span> ${formatCost(b.config.inputs)}</div>`,
    );
    if (consumptionRate) {
      rows.push(
        `<div class="insp-row"><span>Норма:</span> <span style="color:#cbd5e1">${consumptionRate}</span></div>`,
      );
    }
  } else if (b.kind === "market") {
    const stallsText = gameState.balanceConfig.consumerGoods
      .map(
        (g) =>
          `${RESOURCE_NAMES[g] || g}: <b>${b.marketStalls[g] || 0}</b>/${b.config.storageCapacity}`,
      )
      .join("<br>");
    rows.push(
      `<div class="insp-row"><span>Радиус торговли:</span> <b>${b.config.serviceRadius} тайлов</b></div>`,
      `<div class="insp-section"><b>Прилавки рынка:</b><br>${stallsText}</div>`,
    );
  } else if (b.kind === "storage") {
    const modeLabel = b.config.isDroneHub
      ? "Воздушная доставка дронами (по прямой)"
      : "Наземный транспорт по дорогам";
    rows.push(
      `<div class="insp-row"><span>Режим доставки:</span> <b>${modeLabel}</b></div>`,
      `<div class="insp-row"><span>Радиус логистики:</span> <b>${b.config.serviceRadius} тайлов</b></div>`,
      `<div class="insp-row"><span>Вместимость:</span> <b>+${gameState.storage.baseCapacityPerWarehouse}</b> к лимиту каждого товара</div>`,
    );
  }

  return rows.join("");
}
