import {
  getBuildingKind,
  getModernInputStages,
  resolveBuildingInputs,
} from "../../domain/services/buildingKind.js";
import { formatCost, formatBuildingThroughput } from "./uiConstants.js";
import {
  t,
  getBuildingName,
  getBuildingDesc,
  getRoadName,
  getRoadDesc,
  getShipTierName,
  getTransportTierName,
} from "../../infrastructure/i18n.js";

export function escapeAttr(text) {
  return String(text).replace(/"/g, "&quot;").replace(/\n/g, "&#10;");
}

function getTechSetBefore(gameState, tech) {
  const before = new Set();
  const targetEra = tech?.era ?? 1;
  for (const [id, cfg] of Object.entries(gameState.techTreeConfig || {})) {
    if (id !== tech.id && (cfg?.era ?? 1) < targetEra) before.add(id);
  }
  return before;
}

function collectBonuses(tech) {
  const speed = new Map();
  const radius = new Map();
  for (const eff of tech?.effects || []) {
    if (eff.type === "BUILDING_SPEED_MULTIPLIER") {
      const pct = Math.round((eff.value - 1) * 100);
      for (const id of eff.targets || []) {
        speed.set(id, (speed.get(id) || 0) + pct);
      }
    } else if (eff.type === "BUILDING_RADIUS_BONUS") {
      const delta = eff.value || 0;
      for (const id of eff.targets || []) {
        radius.set(id, (radius.get(id) || 0) + delta);
      }
    }
  }
  return { speed, radius };
}

export function formatEffectBadge(gameState, effect, techId) {
  const bMap = gameState.balanceConfig.buildings;
  if (effect.type === "UNLOCK_BUILDING") {
    const bCfg = bMap[effect.target];
    if (!bCfg) return null;
    const lines = [];
    const desc = getBuildingDesc(effect.target);
    if (desc) lines.push(desc);
    if (bCfg.buildCost) {
      lines.push(t("techTipBuildCost", { cost: formatCost(bCfg.buildCost) }));
    }
    const tp = formatBuildingThroughput(bCfg, 1.0);
    if (tp) lines.push(tp);
    else if (bCfg.serviceRadius) {
      lines.push(t("techTipRadius", { n: bCfg.serviceRadius }));
    } else if (getBuildingKind(bCfg) === "pier") {
      lines.push(t("techTipBeach"));
    }
    const name = getBuildingName(effect.target, bCfg.name, techId);
    return `<span class="tech-unlock-tag" data-tooltip="${escapeAttr(lines.join("\n"))}">🏛 ${name}</span>`;
  }
  if (effect.type === "UNLOCK_ROAD") {
    const rCfg = gameState.balanceConfig.roads[effect.target];
    if (!rCfg) return null;
    const lines = [];
    const desc = getRoadDesc(effect.target);
    if (desc) lines.push(desc);
    const pct = Math.round((rCfg.speedMultiplier || 1) * 100);
    lines.push(t("techTipRoad", { cost: formatCost(rCfg.buildCost), pct }));
    const name = getRoadName(effect.target, rCfg.name);
    return `<span class="tech-unlock-tag road-tag" data-tooltip="${escapeAttr(lines.join("\n"))}">🛣 ${name}</span>`;
  }
  if (effect.type === "GLOBAL_PRODUCTION_SPEED") {
    const pct = Math.round((effect.value - 1) * 100);
    return `<span class="tech-unlock-tag bonus-tag">${t("techBadgeGlobalSpeed", { pct })}</span>`;
  }
  if (effect.type === "WAREHOUSE_CAPACITY_MULTIPLIER") {
    return `<span class="tech-unlock-tag bonus-tag">${t("techBadgeWarehouseCap", { mult: effect.value })}</span>`;
  }
  if (effect.type === "MARKET_CAPACITY_MULTIPLIER") {
    return `<span class="tech-unlock-tag bonus-tag">${t("techBadgeMarketCap", { mult: effect.value })}</span>`;
  }
  if (effect.type === "TRANSPORT_UPGRADE") {
    const label = getTransportTierName(effect.tier);
    const pct = Math.round((effect.speedMultiplier || 1) * 100);
    const cap = effect.capacityMultiplier || 1;
    return `<span class="tech-unlock-tag road-tag">${t("techBadgeTransport", { label, pct, cap })}</span>`;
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

export function buildModernizationTags(gameState, tech) {
  const { speed, radius } = collectBonuses(tech);
  const before = getTechSetBefore(gameState, tech);
  const after = new Set(before);
  after.add(tech.id);
  const tags = [];

  for (const [bId, bCfg] of Object.entries(gameState.balanceConfig.buildings)) {
    const inStage = getModernInputStages(bCfg).find(
      (s) => s?.afterTech === tech.id,
    );
    const hasVis = Boolean(
      bCfg?.visualStages?.some((s) => s.afterTech === tech.id),
    );
    const spd = speed.get(bId) || 0;
    const rad = radius.get(bId) || 0;
    if (!inStage && !hasVis && !spd && !rad) continue;

    const prevName = getBuildingName(bId, bCfg.name, tech.id);
    const details = [];
    const tip = [];
    if (inStage) {
      const nextText = formatCost(inStage.inputs);
      details.push(nextText);
      tip.push(
        `${formatCost(resolveBuildingInputs(bCfg, before))} → ${nextText}`,
      );
    }
    if (spd > 0) {
      details.push(`⚡ +${spd}%`);
      const r0 = formatBuildingThroughput(bCfg, 1.0, before);
      const r1 = formatBuildingThroughput(bCfg, 1 + spd / 100, after);
      if (r0 && r1) tip.push(`${r0}\n→ ${r1}`);
    } else if (inStage) {
      const r1 = formatBuildingThroughput(bCfg, 1.0, after);
      if (r1) tip.push(r1);
    }
    if (rad > 0) {
      details.push(`📡 +${rad}`);
      tip.push(t("techTipRadius", { n: (bCfg.serviceRadius || 0) + rad }));
    }
    if (hasVis) tip.push(t("techTipVisual"));

    const isFunc = Boolean(inStage || spd || rad);
    const cls = isFunc ? "tech-unlock-tag bonus-tag" : "tech-unlock-tag";
    const label = isFunc
      ? `🔄 ${prevName} (${details.join(" • ")})`
      : t("techBadgeVisual", { name: prevName });
    tags.push(
      `<span class="${cls}" data-tooltip="${escapeAttr(tip.join("\n"))}">${label}</span>`,
    );
  }
  return tags;
}
