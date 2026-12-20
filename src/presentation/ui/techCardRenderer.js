import { ResearchCommand } from "../../application/commands/ResearchCommand.js";
import { formatCost } from "./uiConstants.js";
import {
  escapeAttr,
  formatEffectBadge,
  buildModernizationTags,
} from "./techBadgeHelpers.js";
import {
  t,
  getResourceName,
  getBuildingName,
  getTechName,
  getTechDesc,
} from "../../infrastructure/i18n.js";

function renderTagSection(labelKey, tags) {
  if (tags.length === 0) return "";
  return `<div class="tech-unlocks"><div class="tech-unlocks-label">${t(labelKey)}</div><div class="tech-unlocks-list">${tags.join("")}</div></div>`;
}

function renderCardFooter(tech, activeResearch, unlocked, status) {
  if (unlocked) {
    return {
      cardClass: "unlocked",
      html: `<div class="tech-status">${t("techUnlocked")}</div>`,
    };
  }
  if (activeResearch?.techId === tech.id) {
    const ratio =
      (activeResearch.totalTime - activeResearch.remainingTime) /
      activeResearch.totalTime;
    const pct = Math.min(100, Math.max(0, Math.round(ratio * 100)));
    const secLeft = Math.ceil(activeResearch.remainingTime);
    return {
      cardClass: "researching",
      html: `<div class="research-progress-wrap"><div class="research-progress-label"><span>${t("techResearching")}</span><b>${pct}% (${secLeft}s)</b></div><div class="research-progress-bar"><div class="research-progress-fill" style="width: ${pct}%"></div></div></div>`,
    };
  }
  if (status.canResearch) {
    const sec = tech.requirements?.researchTime;
    return {
      cardClass: "available",
      html: `<button class="research-start-btn" data-tech="${tech.id}">${t("techStartBtn", { sec })}</button>`,
    };
  }
  return {
    cardClass: "locked",
    html: `<div class="tech-reason">${status.reason}</div>`,
  };
}

export function renderTechCard(gameState, tech) {
  const unlocked = gameState.unlockedTechs.has(tech.id);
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

  const effectTags = (tech.effects || [])
    .map((eff) => formatEffectBadge(gameState, eff, tech.id))
    .filter(Boolean);
  const modTags = buildModernizationTags(gameState, tech);
  const obsoleteTags = Object.entries(gameState.balanceConfig.buildings || {})
    .filter(([, bCfg]) => bCfg?.obsoleteAfterTech === tech.id)
    .map(
      ([bId, bCfg]) =>
        `<span class="tech-unlock-tag obsolete-tag" data-tooltip="${escapeAttr(t("techTipObsolete"))}">♻ ${getBuildingName(bId, bCfg.name, tech.id)}</span>`,
    );

  const footer = renderCardFooter(
    tech,
    gameState.activeResearch,
    unlocked,
    status,
  );
  const descHtml = techDesc ? `<div class="tech-desc">${techDesc}</div>` : "";
  const statsHtml = statsText
    ? `<div class="tech-req">${t("techExpReq", { stats: statsText })}</div>`
    : "";
  const costHtml = Object.keys(req.researchCost || {}).length
    ? `<div class="tech-req">${t("techCostReq", { cost: formatCost(req.researchCost) })}</div>`
    : "";

  return `<div class="tech-card ${footer.cardClass}">
    <div class="tech-title">${techTitle} ${unlocked ? "✅" : ""}</div>
    ${descHtml}
    <div class="tech-req">${t("techPopReq", { pop: req.minPopulation || 0 })}</div>
    ${statsHtml}
    ${costHtml}
    ${renderTagSection("techOpens", effectTags)}
    ${renderTagSection("techModernizes", modTags)}
    ${renderTagSection("techReplaces", obsoleteTags)}
    ${footer.html}
  </div>`;
}
