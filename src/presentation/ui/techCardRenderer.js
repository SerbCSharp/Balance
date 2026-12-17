import { ResearchCommand } from "../../application/commands/ResearchCommand.js";
import { getBuildingKind } from "../../domain/services/buildingKind.js";
import { formatCost, formatBuildingThroughput } from "./uiConstants.js";
import {
  t,
  getResourceName,
  getBuildingName,
  getBuildingDesc,
  getRoadName,
  getRoadDesc,
  getTechName,
  getTechDesc,
  getShipTierName,
  getTransportTierName,
} from "../../infrastructure/i18n.js";

function escapeAttr(text) {
  return String(text).replace(/"/g, "&quot;").replace(/\n/g, "&#10;");
}

function formatEffectBadge(gameState, effect) {
  if (effect.type === "UNLOCK_BUILDING") {
    const bCfg = gameState.balanceConfig.buildings[effect.target];
    if (!bCfg) return null;

    const bName = getBuildingName(effect.target, bCfg.name);
    const lines = [];
    const desc = getBuildingDesc(effect.target);
    if (desc) lines.push(desc);
    if (bCfg.buildCost) {
      lines.push(t("techTipBuildCost", { cost: formatCost(bCfg.buildCost) }));
    }
    const throughput = formatBuildingThroughput(bCfg, 1.0);
    if (throughput) {
      lines.push(throughput);
    } else if (bCfg.serviceRadius) {
      lines.push(t("techTipRadius", { n: bCfg.serviceRadius }));
    } else if (getBuildingKind(bCfg) === "pier") {
      lines.push(t("techTipBeach"));
    }

    return `<span class="tech-unlock-tag" data-tooltip="${escapeAttr(lines.join("\n"))}">🏛 ${bName}</span>`;
  }

  if (effect.type === "UNLOCK_ROAD") {
    const rCfg = gameState.balanceConfig.roads[effect.target];
    if (!rCfg) return null;

    const rName = getRoadName(effect.target, rCfg.name);
    const speedPct = Math.round((rCfg.speedMultiplier || 1) * 100);
    const lines = [];
    const desc = getRoadDesc(effect.target);
    if (desc) lines.push(desc);
    lines.push(
      t("techTipRoad", {
        cost: formatCost(rCfg.buildCost),
        pct: speedPct,
      }),
    );
    return `<span class="tech-unlock-tag road-tag" data-tooltip="${escapeAttr(lines.join("\n"))}">🛣 ${rName}</span>`;
  }

  if (effect.type === "GLOBAL_PRODUCTION_SPEED") {
    const bonusPct = Math.round((effect.value - 1) * 100);
    return `<span class="tech-unlock-tag bonus-tag">${t("techBadgeGlobalSpeed", { pct: bonusPct })}</span>`;
  }

  if (effect.type === "BUILDING_SPEED_MULTIPLIER") {
    const bonusPct = Math.round((effect.value - 1) * 100);
    const names = (effect.targets || [])
      .map((id) =>
        getBuildingName(id, gameState.balanceConfig.buildings[id]?.name || id),
      )
      .join(", ");
    return `<span class="tech-unlock-tag bonus-tag">⚡ +${bonusPct}%: ${names}</span>`;
  }

  if (effect.type === "BUILDING_RADIUS_BONUS") {
    const names = (effect.targets || [])
      .map((id) =>
        getBuildingName(id, gameState.balanceConfig.buildings[id]?.name || id),
      )
      .join(", ");
    return `<span class="tech-unlock-tag bonus-tag">📡 +${effect.value}: ${names}</span>`;
  }

  if (effect.type === "WAREHOUSE_CAPACITY_MULTIPLIER") {
    return `<span class="tech-unlock-tag bonus-tag">${t("techBadgeWarehouseCap", { mult: effect.value })}</span>`;
  }

  if (effect.type === "MARKET_CAPACITY_MULTIPLIER") {
    return `<span class="tech-unlock-tag bonus-tag">${t("techBadgeMarketCap", { mult: effect.value })}</span>`;
  }

  if (effect.type === "TRANSPORT_UPGRADE") {
    const label = getTransportTierName(effect.tier);
    const speedPct = Math.round((effect.speedMultiplier || 1) * 100);
    const capMult = effect.capacityMultiplier || 1;
    return `<span class="tech-unlock-tag road-tag">${t("techBadgeTransport", { label, pct: speedPct, cap: capMult })}</span>`;
  }

  if (effect.type === "FLEET_UPGRADE") {
    const label = getShipTierName(effect.shipTier);
    const parts = [t("techFleetVoyage", { sec: effect.shipAwayDuration })];
    if (effect.shipDockDuration !== undefined) {
      parts.push(t("techFleetDock", { sec: effect.shipDockDuration }));
    }
    parts.push(t("techFleetVol", { mult: effect.tradeVolumeMultiplier }));
    return `<span class="tech-unlock-tag road-tag">${t("techBadgeFleet", { label, parts: parts.join(", ") })}</span>`;
  }

  return null;
}

function renderEffectsHtml(gameState, tech) {
  const badges = (tech.effects || [])
    .map((effect) => formatEffectBadge(gameState, effect))
    .filter(Boolean);

  if (badges.length === 0) return "";

  return `
    <div class="tech-unlocks">
      <div class="tech-unlocks-label">${t("techOpens")}</div>
      <div class="tech-unlocks-list">${badges.join("")}</div>
    </div>
  `;
}

function renderModernizationHtml(gameState, tech) {
  const entries = Object.entries(gameState.balanceConfig.buildings || {});
  const tags = [];

  for (const [bId, bCfg] of entries) {
    const bName = getBuildingName(bId, bCfg.name);
    if (bCfg?.modernInputs?.afterTech === tech.id) {
      const newInputs = formatCost(bCfg.modernInputs.inputs);
      tags.push(
        `<span class="tech-unlock-tag bonus-tag" data-tooltip="${escapeAttr(newInputs)}">🔄 ${bName} (${newInputs})</span>`,
      );
    }

    const hasVisualUpgrade = bCfg?.visualStages?.some(
      (s) => s.afterTech === tech.id,
    );
    if (hasVisualUpgrade) {
      tags.push(
        `<span class="tech-unlock-tag" data-tooltip="${escapeAttr(t("techTipVisual"))}">${t("techBadgeVisual", { name: bName })}</span>`,
      );
    }
  }

  if (tags.length === 0) return "";

  return `
    <div class="tech-unlocks">
      <div class="tech-unlocks-label">${t("techModernizes")}</div>
      <div class="tech-unlocks-list">${tags.join("")}</div>
    </div>
  `;
}

function renderObsoleteHtml(gameState, tech) {
  const obsoleteBuildings = Object.entries(
    gameState.balanceConfig.buildings || {},
  ).filter(([, bCfg]) => bCfg?.obsoleteAfterTech === tech.id);

  if (obsoleteBuildings.length === 0) return "";

  const tags = obsoleteBuildings
    .map(
      ([bId, bCfg]) =>
        `<span class="tech-unlock-tag obsolete-tag" data-tooltip="${escapeAttr(t("techTipObsolete"))}">♻ ${getBuildingName(bId, bCfg.name)}</span>`,
    )
    .join("");

  return `
    <div class="tech-unlocks">
      <div class="tech-unlocks-label">${t("techReplaces")}</div>
      <div class="tech-unlocks-list">${tags}</div>
    </div>
  `;
}

export function renderTechCard(gameState, tech) {
  const activeResearch = gameState.activeResearch;
  const unlocked = gameState.unlockedTechs.has(tech.id);
  const isResearching = activeResearch?.techId === tech.id;
  const status = ResearchCommand.getStatus(gameState, tech.id);
  const req = tech.requirements || {};
  const techTitle = getTechName(tech.id, tech.name);
  const techDesc = getTechDesc(tech.id);

  const statsText = Object.entries(req.producedStats || {})
    .map(
      ([r, q]) =>
        `${getResourceName(r)}: ${gameState.totalProduced[r] || 0}/${q}`,
    )
    .join(", ");

  let cardClass = "locked";
  let footerHtml = `<div class="tech-reason">${status.reason}</div>`;

  if (unlocked) {
    cardClass = "unlocked";
    footerHtml = `<div class="tech-status">${t("techUnlocked")}</div>`;
  } else if (isResearching) {
    cardClass = "researching";
    const pct = Math.min(
      100,
      Math.max(
        0,
        Math.round(
          ((activeResearch.totalTime - activeResearch.remainingTime) /
            activeResearch.totalTime) *
            100,
        ),
      ),
    );
    const secLeft = Math.ceil(activeResearch.remainingTime);
    footerHtml = `
      <div class="research-progress-wrap">
        <div class="research-progress-label">
          <span>${t("techResearching")}</span>
          <b>${pct}% (${secLeft}s)</b>
        </div>
        <div class="research-progress-bar">
          <div class="research-progress-fill" style="width: ${pct}%"></div>
        </div>
      </div>
    `;
  } else if (status.canResearch) {
    cardClass = "available";
    footerHtml = `<button class="research-start-btn" data-tech="${tech.id}">${t("techStartBtn", { sec: req.researchTime })}</button>`;
  }

  return `
    <div class="tech-card ${cardClass}">
      <div class="tech-title">${techTitle} ${unlocked ? "✅" : ""}</div>
      ${techDesc ? `<div class="tech-desc">${techDesc}</div>` : ""}
      <div class="tech-req">${t("techPopReq", { pop: req.minPopulation || 0 })}</div>
      ${statsText ? `<div class="tech-req">${t("techExpReq", { stats: statsText })}</div>` : ""}
      ${Object.keys(req.researchCost || {}).length ? `<div class="tech-req">${t("techCostReq", { cost: formatCost(req.researchCost) })}</div>` : ""}
      ${renderEffectsHtml(gameState, tech)}
      ${renderModernizationHtml(gameState, tech)}
      ${renderObsoleteHtml(gameState, tech)}
      ${footerHtml}
    </div>
  `;
}
