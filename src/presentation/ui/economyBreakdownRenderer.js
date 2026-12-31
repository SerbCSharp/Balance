import { formatRateNumber, getStatusInfo } from "./uiConstants.js";
import {
  t,
  getResourceName,
  getBuildingName,
  getRoadName,
} from "../../infrastructure/i18n.js";

export function formatSignedRate(val) {
  const unit = t("minShort") || "m";
  const rounded = Math.round(val * 10) / 10;
  if (rounded > 0) return `+${formatRateNumber(rounded)}/${unit}`;
  if (rounded < 0) return `−${formatRateNumber(Math.abs(rounded))}/${unit}`;
  return `0/${unit}`;
}

export function getBalanceTone(net) {
  const rounded = Math.round(net * 10) / 10;
  if (rounded < 0) return "deficit";
  if (rounded > 0) return "surplus";
  return "flat";
}

function renderInstanceRow(gameState, item, isProduction) {
  const unit = t("minShort") || "m";
  const rounded = Math.round(item.rate * 10) / 10;
  const toneCls =
    rounded > 0 ? (isProduction ? "is-prod" : "is-cons") : "is-idle";

  let rateStr = `0/${unit}`;
  if (rounded > 0) {
    rateStr = isProduction
      ? `+${formatRateNumber(rounded)}/${unit}`
      : `−${formatRateNumber(rounded)}/${unit}`;
  }

  if (item.isRoad) {
    const roadCfg = gameState.balanceConfig.roads?.[item.roadType];
    const roadName = getRoadName(item.roadType, roadCfg?.name || item.roadType);
    return `
      <div class="econ-inst-row ${toneCls}" style="cursor:default">
        <div class="econ-inst-info">
          <span class="econ-inst-name">${roadName} <small>(${item.tileCount})</small></span>
          <span class="econ-inst-status is-muted">${t("econRepairLabel")}</span>
        </div>
        <b class="econ-inst-rate">${rateStr}</b>
      </div>
    `;
  }

  const bCfg = gameState.balanceConfig.buildings[item.buildingType];
  const bName = getBuildingName(
    item.buildingType,
    bCfg?.name || item.buildingType,
  );

  let statusBadge = "";
  if (item.isRepair) {
    statusBadge = `<span class="econ-inst-status is-muted">${t("econRepairLabel")}</span>`;
  } else if (item.full) {
    statusBadge = `<span class="econ-inst-status is-muted">${t("econConsumerFull")}</span>`;
  } else if (item.status && item.status !== "WORKING") {
    const st = getStatusInfo(item.status);
    statusBadge = `<span class="econ-inst-status" style="color:${st.color}">${st.text}</span>`;
  } else if (item.isPier) {
    statusBadge = `<span class="econ-inst-status is-info">${t("inspAutoBtn")}</span>`;
  }

  return `
    <button class="econ-inst-row ${toneCls}" data-locate-building="${item.buildingId}" title="${t("econLocateHint")}">
      <div class="econ-inst-info">
        <span class="econ-inst-name">${bName} <small>(${item.x}, ${item.y})</small></span>
        ${statusBadge}
      </div>
      <b class="econ-inst-rate">${rateStr}</b>
    </button>
  `;
}

export function renderBreakdownSection(gameState, snapshot, resId, maxCap) {
  const producers = snapshot.producerInstancesByRes?.[resId] || Array.of();
  const consumers = snapshot.consumerInstancesByRes?.[resId] || Array.of();
  const rate = snapshot.rates[resId] || { produced: 0, consumed: 0, net: 0 };
  const stock = gameState.storage.getAmount(resId);
  const resName = getResourceName(resId);
  const unit = t("minShort") || "m";
  const netTone = getBalanceTone(rate.net);

  const prodListHtml =
    producers.length > 0
      ? producers.map((p) => renderInstanceRow(gameState, p, true)).join("")
      : `<div class="econ-inst-empty">${t("econNoProducers")}</div>`;

  const consListHtml =
    consumers.length > 0
      ? consumers.map((c) => renderInstanceRow(gameState, c, false)).join("")
      : `<div class="econ-inst-empty">${t("econNoConsumers")}</div>`;

  const totalProd = Math.round(rate.produced * 10) / 10;
  const totalCons = Math.round(rate.consumed * 10) / 10;
  const totalProdStr =
    totalProd > 0 ? `+${formatRateNumber(totalProd)}/${unit}` : `0/${unit}`;
  const totalConsStr =
    totalCons > 0 ? `−${formatRateNumber(totalCons)}/${unit}` : `0/${unit}`;

  return `
    <div class="econ-detail-card">
      <div class="econ-detail-header">
        <div>
          <b>${resName}</b>
          <span class="econ-detail-sub">${t("econLocateSub")}</span>
        </div>
        <div class="econ-detail-stock">${t("econStock", { cur: stock, max: maxCap })}</div>
      </div>
      <div class="econ-detail-cols">
        <div class="econ-detail-col">
          <div class="econ-col-title">${t("econColProduction")} (${producers.length})</div>
          <div class="econ-inst-list">${prodListHtml}</div>
          <div class="econ-col-total is-prod">
            <span>${t("econColTotal")}</span>
            <b>${totalProdStr}</b>
          </div>
        </div>
        <div class="econ-detail-col">
          <div class="econ-col-title">${t("econColConsumption")} (${consumers.length})</div>
          <div class="econ-inst-list">${consListHtml}</div>
          <div class="econ-col-total is-cons">
            <span>${t("econColTotal")}</span>
            <b>${totalConsStr}</b>
          </div>
        </div>
      </div>
      <div class="econ-detail-net ${netTone}">
        <span>${t("econNetBalance")}</span>
        <b>${formatSignedRate(rate.net)}</b>
      </div>
    </div>
  `;
}

export function renderChainNode(gameState, node, maxCap) {
  const name = getResourceName(node.resourceId);
  const tone = getBalanceTone(node.rate.net);
  const rec = node.recipe;
  const canBuild =
    rec &&
    gameState.unlockedBuildings.has(rec.buildingType) &&
    !(
      rec.cfg.obsoleteAfterTech &&
      gameState.unlockedTechs.has(rec.cfg.obsoleteAfterTech)
    );

  const stalledNote =
    node.stalled > 0
      ? `<span class="econ-stalled">${t("econStalled", { n: node.stalled })}</span>`
      : "";

  const actionHtml =
    Math.round(node.rate.net * 10) / 10 < 0 && canBuild
      ? `<button class="econ-build-btn" data-building="${rec.buildingType}">+ ${getBuildingName(rec.buildingType, rec.cfg.name)}</button>`
      : "";

  const childrenHtml =
    node.children.length > 0
      ? `<div class="econ-branch">${node.children.map((c) => renderChainNode(gameState, c, maxCap)).join("")}</div>`
      : "";

  return `
    <div class="econ-node-wrap">
      <div class="econ-node ${tone}" data-res="${node.resourceId}">
        <div class="econ-node-top">
          <b>${name}</b>
          <span>${t("econStock", { cur: node.stock, max: maxCap })}</span>
        </div>
        <div class="econ-node-net">${formatSignedRate(node.rate.net)}</div>
        <div class="econ-node-meta">
          +${formatRateNumber(node.rate.produced)} / −${formatRateNumber(node.rate.consumed)}
          ${stalledNote}
        </div>
        ${actionHtml}
      </div>
      ${childrenHtml}
    </div>
  `;
}
