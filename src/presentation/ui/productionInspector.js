import { formatBuildingThroughput } from "./uiConstants.js";
import { t, getResourceName } from "../../infrastructure/i18n.js";

export function renderProductionRows(gameState, b, actionButtonsHtml = "") {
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
      ${actionButtonsHtml}
    </div>`,
  );
  return rows;
}
