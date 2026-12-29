import { renderMonumentRows } from "./monumentInspector.js";
import { renderProductionRows } from "./productionInspector.js";
import {
  renderTradingPierHeader,
  renderTradingPierOffers,
} from "./pierInspector.js";
import { resolveBuildingPopulationCapacity } from "../../domain/services/buildingKind.js";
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

function renderDemolishButton() {
  return `<button id="btn-demolish-building" class="insp-demolish-btn" title="${t("inspDemolishHint")}">${t("inspBtnDemolish")}</button>`;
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
    `<div class="insp-actions-row">${renderMoveButton()}${renderDemolishButton()}</div>`,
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
    rows.push(
      ...renderProductionRows(
        gameState,
        b,
        `${renderMoveButton()}${renderDemolishButton()}`,
      ),
    );
    return rows.join("");
  }

  if (b.kind === "monument") {
    rows.push(...renderMonumentRows(b));
    rows.push(`<div class="insp-actions-row">${renderDemolishButton()}</div>`);
    return rows.join("");
  }

  if (b.kind === "residential") {
    const effCap = b.getEffectivePopulationCapacity(gameState.unlockedTechs);
    const baseCap = resolveBuildingPopulationCapacity(
      b.config,
      gameState.unlockedTechs,
    );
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
        `<div class="insp-row"><span>${t("inspConsumption")}</span> ${formatCost(b.getActiveInputs(gameState.unlockedTechs))}</div>`,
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

  rows.push(
    `<div class="insp-actions-row">${renderMoveButton()}${renderDemolishButton()}</div>`,
  );
  return rows.join("");
}
