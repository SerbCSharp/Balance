import {
  TECH_CATALOG,
  getTechSpec,
  getGlobalCartSpeedMultiplier,
} from "../config/TechCatalog.js";
import { getResourceName } from "../config/ResourceNames.js";

export class ResearchRules {
  static canStartTech(gameState, techId) {
    const tech = getTechSpec(techId);
    if (!tech) return { ok: false, reason: "Неизвестная технология" };
    if (gameState.unlockedTechs.has(techId)) {
      return { ok: false, reason: "Уже изучено" };
    }
    if (tech.requiresTech && !gameState.unlockedTechs.has(tech.requiresTech)) {
      const req = getTechSpec(tech.requiresTech);
      return { ok: false, reason: `Требуется: ${req?.name}` };
    }

    const universities = gameState.grid
      .getAll()
      .filter((b) => b.type === "UNIVERSITY");
    if (universities.length === 0) {
      return { ok: false, reason: "Постройте Университет" };
    }

    const stock = gameState.getAvailableStock();
    for (const [res, rate] of Object.entries(tech.researchCostPerTick || {})) {
      if ((stock[res] || 0) < rate) {
        return {
          ok: false,
          reason: `Не хватает: ${getResourceName(res)}`,
        };
      }
    }

    return { ok: true, reason: "Доступно для изучения" };
  }

  static tickResearch(gameState, buildings) {
    const universities = buildings.filter((b) => b.type === "UNIVERSITY");
    const readyUniversities = [];
    let activeScientists = 0;

    for (const uni of universities) {
      const spec = uni.getSpec();
      if (uni.assignedWorkers < spec.workersNeeded) {
        uni.status = "NO_EDUCATED_WORKERS";
      } else if (!gameState.activeResearch) {
        uni.status = "IDLE_RESEARCH";
      } else {
        readyUniversities.push(uni);
        activeScientists += uni.assignedWorkers;
      }
    }

    if (!gameState.activeResearch || activeScientists === 0) {
      return;
    }

    const tech = getTechSpec(gameState.activeResearch.techId);
    const speed = activeScientists / 2;

    const stock = gameState.getAvailableStock();
    const tickCost = {};
    for (const [res, rate] of Object.entries(tech.researchCostPerTick || {})) {
      const needed = +(rate * speed).toFixed(2);
      if ((stock[res] || 0) < needed) {
        for (const uni of readyUniversities) {
          uni.status = "NO_INPUT";
        }
        return;
      }
      tickCost[res] = needed;
    }

    gameState.consumeResources(tickCost);

    for (const uni of readyUniversities) {
      uni.status = "OK";
    }

    gameState.activeResearch.progressTicks = +(
      gameState.activeResearch.progressTicks + speed
    ).toFixed(2);

    if (gameState.activeResearch.progressTicks >= tech.ticksNeeded) {
      gameState.unlockedTechs.add(tech.id);
      gameState.activeResearch = null;

      const speedMult = getGlobalCartSpeedMultiplier(gameState.unlockedTechs);
      for (const c of gameState.carriers) {
        c.speed = +(c.baseSpeed * speedMult).toFixed(2);
      }
    }
  }

  static presentTechList(gameState) {
    return TECH_CATALOG.map((tech) => {
      const unlocked = gameState.unlockedTechs.has(tech.id);
      const isResearching = gameState.activeResearch?.techId === tech.id;
      const check = this.canStartTech(gameState, tech.id);

      const costText = Object.entries(tech.researchCostPerTick || {})
        .map(([res, amt]) => `${amt} т ${getResourceName(res)}/тик`)
        .join(" + ");

      return {
        ...tech,
        costText,
        unlocked,
        isResearching,
        progress: isResearching
          ? Math.min(
              100,
              Math.round(
                (gameState.activeResearch.progressTicks / tech.ticksNeeded) *
                  100,
              ),
            )
          : unlocked
            ? 100
            : 0,
        canStart: !unlocked && !isResearching && check.ok,
        statusHint: unlocked
          ? "Изучено"
          : isResearching
            ? "Изучается..."
            : check.reason,
      };
    });
  }
}
