import { renderMonumentRows } from "./monumentInspector.js";
import {
  renderTradingPierHeader,
  renderTradingPierOffers,
} from "./pierInspector.js";
import {
  getActiveLuxuryInputs,
  getMarketDemandedGoods,
} from "../../domain/services/residentialRules.js";
import {
  getStatusInfo,
  formatCost,
  formatBuildingThroughput,
} from "./uiConstants.js";
import { t, getResourceName } from "../../infrastructure/i18n.js";

function renderMoveButton() {
  return `<button id="btn-move-building" class="insp-move-btn" title="${t("inspMoveHint")}">${t("inspBtnMove")}</button>`;
}

function renderProductionRows(gameState, b) {
  const siteMult = gameState.grid.getSiteMultiplier(b.config, b.x, b.y);
  const clusterMult = gameState.getClusterMultiplier(b);
  const fertilizerMult = gameState.getFertilizerMultiplier(b);
  const capMult = gameState.cartCapacityMultiplier || 1.0;
  const bMult =
    gameState.getBuildingProductionMultiplier(b.type) *
    siteMult *
    clusterMult *
    fertilizerMult;
  const effMult =
    !b.isPaused && b.efficiency > 0 ? b.efficiency * bMult : bMult;

  const rateLabel =
    !b.isPaused && b.efficiency > 0 ? t("inspRateCurrent") : t("inspRateMax");
  const throughputText = formatBuildingThroughput(
    b.config,
    effMult,
    gameState.unlockedTechs,
  );

  const rows = [
    `<div class="insp-row"><span>${t("inspWorkers")}</span> <b>${b.assignedWorkers.toFixed(1)} / ${b.workersRequired}</b></div>`,
    `<div class="insp-row"><span>${t("inspEfficiency")}</span> <b>${Math.round(b.efficiency * 100)}%</b></div>`,
  ];

  if (b.powerOutput > 0) {
    rows.push(
      `<div class="insp-row"><span>${t("inspPowerGen")}</span> <b style="color:#facc15">⚡ ${b.powerOutput} MW</b></div>`,
    );
  }
  if (b.powerRequired > 0) {
    const pct = Math.round((b.powerSupplyRatio ?? 1) * 100);
    rows.push(
      `<div class="insp-row"><span>${t("inspPowerReq")}</span> <b style="color:${pct < 100 ? "#f87171" : "#facc15"}">⚡ ${b.powerRequired} MW (${pct}%)</b></div>`,
    );
  }
  if (b.config.researchSpeedBonus || b.config.productionSpeedBonus) {
    const resPct = Math.round((b.config.researchSpeedBonus || 0) * 100);
    const prodPct = Math.round((b.config.productionSpeedBonus || 0) * 100);
    rows.push(
      `<div class="insp-row"><span>${t("inspDataCenter")}</span> <b style="color:#38bdf8">${t("inspDataCenterVal", { res: resPct, prod: prodPct })}</b></div>`,
    );
  }
  if (b.isDroneDelivery) {
    rows.push(
      `<div class="insp-row"><span>${t("inspLogistics")}</span> <b style="color:#38bdf8">${t("inspDroneCorridor")}</b></div>`,
    );
  }
  if (b.config.serviceRadius) {
    rows.push(
      `<div class="insp-row"><span>${t("inspFertRadius")}</span> <b>${t("inspTiles", { n: gameState.getBuildingServiceRadius(b) })}</b></div>`,
    );
  }
  if (siteMult !== 1) {
    rows.push(
      `<div class="insp-row"><span>${t("inspSite")}</span> <b>×${siteMult.toFixed(2)}</b></div>`,
    );
  }
  if (clusterMult > 1) {
    rows.push(
      `<div class="insp-row"><span>${t("inspSupplier")}</span> <b style="color:#4ade80">+${Math.round((clusterMult - 1) * 100)}%</b></div>`,
    );
  }
  if (fertilizerMult > 1) {
    rows.push(
      `<div class="insp-row"><span>${t("inspFertilizer")}</span> <b style="color:#4ade80">+${Math.round((fertilizerMult - 1) * 100)}%</b></div>`,
    );
  }
  if (throughputText) {
    rows.push(
      `<div class="insp-section"><b>${rateLabel}</b><br><span style="color:#93c5fd">${throughputText}</span></div>`,
    );
  }

  const activeInputs = b.getActiveInputs(gameState.unlockedTechs);
  if (Object.keys(activeInputs).length > 0) {
    const inText = Object.entries(activeInputs)
      .map(
        ([res, req]) =>
          `${getResourceName(res)}: <b>${b.inputBuffer[res] || 0}</b>/${b.getMaxInputBuffer(res, gameState.unlockedTechs, capMult)} ${t("inspNeedPerCycle", { req })}`,
      )
      .join("<br>");
    rows.push(
      `<div class="insp-section"><b>${t("inspInputBuf")}</b><br>${inText}</div>`,
    );
  }

  const activeOutputs = b.getActiveOutputs(gameState.unlockedTechs);
  if (activeOutputs && Object.keys(activeOutputs).length > 0) {
    const outText = Object.entries(activeOutputs)
      .map(
        ([res]) =>
          `${getResourceName(res)}: <b>${b.outputBuffer[res] || 0}</b>/${b.getMaxOutputBuffer(res, capMult, gameState.unlockedTechs)}`,
      )
      .join("<br>");
    rows.push(
      `<div class="insp-section"><b>${t("inspOutputBuf")}</b><br>${outText}</div>`,
    );
  }

  const cls = b.isPaused ? "insp-pause-btn resumed" : "insp-pause-btn";
  const txt = b.isPaused ? t("inspBtnResume") : t("inspBtnPause");
  rows.push(
    `<div class="insp-actions-row">
      <button id="btn-toggle-building-pause" class="${cls}">${txt}</button>
      ${renderMoveButton()}
    </div>`,
  );
  return rows;
}

export function renderInspectorBaseRows(gameState, b) {
  const statusInfo = getStatusInfo(b.effectiveStatus);
  const { criticalThreshold, shutdownThreshold } =
    gameState.balanceConfig.maintenance;

  const condPct = Math.round(b.condition);
  const condWarn =
    b.condition < shutdownThreshold
      ? ` <span style="color:#ef4444">${t("inspStopWarn")}</span>`
      : b.condition < criticalThreshold
        ? ` <span style="color:#fbbf24">${t("inspCritWarn")}</span>`
        : "";

  const repairLabel = b.config.repairResource
    ? getResourceName(b.config.repairResource)
    : "—";

  return [
    `<div class="insp-row"><span>${t("inspStatus")}</span> <b style="color:${statusInfo.color}">${statusInfo.text}</b></div>`,
    `<div class="insp-row"><span>${t("inspCondition")}</span> <b>${condPct}%</b>${condWarn} (${t("inspRepair", { res: repairLabel })})</div>`,
  ];
}

export function renderPierTopSection(gameState, b) {
  return [
    ...renderInspectorBaseRows(gameState, b),
    renderTradingPierHeader(gameState, b),
    renderMoveButton(),
  ].join("");
}

export function renderInspectorBody(gameState, b) {
  const { shutdownThreshold } = gameState.balanceConfig.maintenance;

  if (b.kind === "pier") {
    return [
      `<div id="pier-status-box" class="insp-body">${renderPierTopSection(gameState, b)}</div>`,
      `<div id="pier-offers-box" class="insp-section">${renderTradingPierOffers(gameState, b, shutdownThreshold)}</div>`,
    ].join("");
  }

  const rows = renderInspectorBaseRows(gameState, b);

  if (b.kind === "production") {
    rows.push(...renderProductionRows(gameState, b));
    return rows.join("");
  }

  if (b.kind === "monument") {
    rows.push(...renderMonumentRows(b));
    return rows.join("");
  }

  if (b.kind === "residential") {
    const effCap = b.effectivePopulationCapacity;
    const baseCap = b.config.populationCapacity;
    const capWarn =
      effCap < baseCap
        ? ` <span style="color:#fbbf24">${t("inspWearMax", { cap: effCap })}</span>`
        : "";
    const comfortPct = Math.round((b.comfortRatio ?? 0) * 100);
    rows.push(
      `<div class="insp-row"><span>${t("inspResidents")}</span> <b>${b.residents ?? 0} / ${baseCap}</b>${capWarn}</div>`,
      `<div class="insp-row"><span>${t("inspComfort")}</span> <b style="color:${comfortPct >= 75 ? "#4ade80" : comfortPct > 0 ? "#38bdf8" : "#94a3b8"}">${comfortPct}%</b></div>`,
    );
    if (b.config.selfSustaining) {
      if (b.powerRequired > 0) {
        const pct = Math.round((b.powerSupplyRatio ?? 1) * 100);
        rows.push(
          `<div class="insp-row"><span>${t("inspPowerReq")}</span> <b style="color:${pct < 100 ? "#f87171" : "#facc15"}">⚡ ${b.powerRequired} MW (${pct}%)</b></div>`,
        );
      }
    } else {
      const rate = formatBuildingThroughput(
        b.config,
        1.0,
        gameState.unlockedTechs,
      );
      rows.push(
        `<div class="insp-row"><span>${t("inspConsumption")}</span> ${formatCost(b.config.inputs)}</div>`,
      );
      const activeLuxury = getActiveLuxuryInputs(
        b.config,
        gameState.balanceConfig.luxuryGoods,
        gameState.unlockedTechs,
      );
      if (Object.keys(activeLuxury).length > 0) {
        rows.push(
          `<div class="insp-row"><span>${t("inspComfortGoods")}</span> ${formatCost(activeLuxury)}</div>`,
        );
      }
      if (rate) {
        rows.push(
          `<div class="insp-row"><span>${t("inspNorm")}</span> <span style="color:#cbd5e1">${rate}</span></div>`,
        );
      }
    }
  } else if (b.kind === "market") {
    const marketCap = Math.round(
      b.config.storageCapacity * (gameState.marketCapacityMultiplier || 1),
    );
    const demandedGoods = getMarketDemandedGoods(
      b,
      gameState.getBuildingsList(),
      gameState.balanceConfig.consumerGoods,
      gameState.balanceConfig.luxuryGoods,
      gameState.unlockedTechs,
      gameState.buildingRadiusBonuses,
    );
    const stalls = demandedGoods
      .map(
        (g) =>
          `${getResourceName(g)}: <b>${b.marketStalls[g] || 0}</b>/${marketCap}`,
      )
      .join("<br>");
    rows.push(
      `<div class="insp-row"><span>${t("inspTradeRadius")}</span> <b>${t("inspTiles", { n: gameState.getBuildingServiceRadius(b) })}</b></div>`,
      `<div class="insp-section"><b>${t("inspMarketStalls")}</b><br>${stalls}</div>`,
    );
  } else if (b.kind === "storage") {
    const mode = b.config.isDroneHub ? t("inspModeDrone") : t("inspModeRoad");
    const weight = b.config.storageSlotWeight || 1;
    const capPerWarehouse = Math.floor(
      gameState.storage.baseCapacityPerWarehouse *
        (gameState.warehouseCapacityMultiplier || 1) *
        weight,
    );
    rows.push(
      `<div class="insp-row"><span>${t("inspDeliveryMode")}</span> <b>${mode}</b></div>`,
      `<div class="insp-row"><span>${t("inspLogRadius")}</span> <b>${t("inspTiles", { n: gameState.getBuildingServiceRadius(b) })}</b></div>`,
      `<div class="insp-row"><span>${t("inspStorageCap")}</span> <b>+${capPerWarehouse}</b> ${t("inspStorageCapVal")}</div>`,
    );
  }
  rows.push(renderMoveButton());
  return rows.join("");
}
