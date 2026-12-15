import { ResearchCommand } from "../../application/commands/ResearchCommand.js";
import { getBuildingKind } from "../../domain/services/buildingKind.js";
import {
  RESOURCE_NAMES,
  formatCost,
  formatBuildingThroughput,
} from "./uiConstants.js";

const FLEET_UPGRADE_LABELS = {
  carrack: "Каракки",
  steamer: "Стальные пароходы",
  cargo_ship: "Дизельные сухогрузы",
  container_ship: "Контейнеровозы",
};

function escapeAttr(text) {
  return text.replace(/"/g, "&quot;");
}

function formatEffectBadge(gameState, effect) {
  if (effect.type === "UNLOCK_BUILDING") {
    const bCfg = gameState.balanceConfig.buildings[effect.target];
    if (!bCfg) return null;

    const details = [];
    if (bCfg.buildCost) {
      details.push(`Постройка: ${formatCost(bCfg.buildCost)}`);
    }
    const throughput = formatBuildingThroughput(bCfg, 1.0);
    if (throughput) {
      details.push(throughput);
    } else if (bCfg.serviceRadius) {
      details.push(`Радиус действия: ${bCfg.serviceRadius} тайлов`);
    } else if (getBuildingKind(bCfg) === "pier") {
      details.push("Строится на песчаном берегу (пляже)");
    }

    return `<span class="tech-unlock-tag" title="${escapeAttr(details.join(" • "))}">🏛 ${bCfg.name}</span>`;
  }

  if (effect.type === "UNLOCK_ROAD") {
    const rCfg = gameState.balanceConfig.roads[effect.target];
    if (!rCfg) return null;

    const speedPct = Math.round((rCfg.speedMultiplier || 1) * 100);
    const title = `Стоимость: ${formatCost(rCfg.buildCost)} • Скорость тележек: ${speedPct}%`;
    return `<span class="tech-unlock-tag road-tag" title="${escapeAttr(title)}">🛣 ${rCfg.name}</span>`;
  }

  if (effect.type === "GLOBAL_PRODUCTION_SPEED") {
    const bonusPct = Math.round((effect.value - 1) * 100);
    return `<span class="tech-unlock-tag bonus-tag">⚡ +${bonusPct}% к скорости производства</span>`;
  }

  if (effect.type === "BUILDING_SPEED_MULTIPLIER") {
    const bonusPct = Math.round((effect.value - 1) * 100);
    const names = (effect.targets || [])
      .map((id) => gameState.balanceConfig.buildings[id]?.name || id)
      .join(", ");
    return `<span class="tech-unlock-tag bonus-tag">⚡ +${bonusPct}%: ${names}</span>`;
  }

  if (effect.type === "BUILDING_RADIUS_BONUS") {
    const names = (effect.targets || [])
      .map((id) => gameState.balanceConfig.buildings[id]?.name || id)
      .join(", ");
    return `<span class="tech-unlock-tag bonus-tag">📡 +${effect.value} к радиусу: ${names}</span>`;
  }

  if (effect.type === "FLEET_UPGRADE") {
    const label = FLEET_UPGRADE_LABELS[effect.shipTier] || "Улучшение флота";
    const parts = [`рейс ${effect.shipAwayDuration}с`];
    if (effect.shipDockDuration !== undefined) {
      parts.push(`порт ${effect.shipDockDuration}с`);
    }
    parts.push(`сделки ×${effect.tradeVolumeMultiplier}`);
    return `<span class="tech-unlock-tag road-tag">⛵ ${label}: ${parts.join(", ")}</span>`;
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
      <div class="tech-unlocks-label">Открывает:</div>
      <div class="tech-unlocks-list">${badges.join("")}</div>
    </div>
  `;
}

function renderObsoleteHtml(gameState, tech) {
  const obsoleteBuildings = Object.values(
    gameState.balanceConfig.buildings || {},
  ).filter((bCfg) => bCfg?.obsoleteAfterTech === tech.id);

  if (obsoleteBuildings.length === 0) return "";

  const tags = obsoleteBuildings
    .map(
      (bCfg) =>
        `<span class="tech-unlock-tag obsolete-tag" title="Станет недоступно для новой постройки (уже построенные продолжат работу)">♻ ${bCfg.name}</span>`,
    )
    .join("");

  return `
    <div class="tech-unlocks">
      <div class="tech-unlocks-label">Заменяет (уберёт из стройки):</div>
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

  const statsText = Object.entries(req.producedStats || {})
    .map(
      ([r, q]) =>
        `${RESOURCE_NAMES[r] || r}: ${gameState.totalProduced[r] || 0}/${q}`,
    )
    .join(", ");

  let cardClass = "locked";
  let footerHtml = `<div class="tech-reason">${status.reason}</div>`;

  if (unlocked) {
    cardClass = "unlocked";
    footerHtml = `<div class="tech-status">Изучено</div>`;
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
          <span>Изучается...</span>
          <b>${pct}% (${secLeft}с)</b>
        </div>
        <div class="research-progress-bar">
          <div class="research-progress-fill" style="width: ${pct}%"></div>
        </div>
      </div>
    `;
  } else if (status.canResearch) {
    cardClass = "available";
    footerHtml = `<button class="research-start-btn" data-tech="${tech.id}">Изучить (${req.researchTime}с)</button>`;
  }

  return `
    <div class="tech-card ${cardClass}">
      <div class="tech-title">${tech.name} ${unlocked ? "✅" : ""}</div>
      <div class="tech-req">Население: от ${req.minPopulation || 0}</div>
      ${statsText ? `<div class="tech-req">Опыт: ${statsText}</div>` : ""}
      ${Object.keys(req.researchCost || {}).length ? `<div class="tech-req">Затраты: ${formatCost(req.researchCost)}</div>` : ""}
      ${renderEffectsHtml(gameState, tech)}
      ${renderObsoleteHtml(gameState, tech)}
      ${footerHtml}
    </div>
  `;
}
